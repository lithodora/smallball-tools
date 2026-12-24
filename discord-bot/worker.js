// 🤖 SmallBall Discord bot relay (Cloudflare Worker)
// Discord sends every button tap and slash command here. We check Discord's signature, answer within 3 seconds
// ("thinking…", only the player sees it), then hand the request to the right Apps Script, which edits that reply.
//
// Settings (Worker → Settings → Variables and Secrets):
//   DISCORD_PUBLIC_KEY  app's Public Key (General Information)          plain text is fine
//   APP_ID              app's Application ID                              plain text is fine
//   GUILD_ID            the Discord server ID                             plain text is fine
//   BOT_TOKEN           Bot → Reset Token                                 SECRET
//   SHARED_SECRET       from 🏆 Tournament → 🤖 Discord bot keys          SECRET
//   TOURNEY_URL         tournament script Web app URL (…/exec)            SECRET
//   HILL_URL            Hold the Hill script Web app URL (…/exec)         SECRET
// Binding (Settings → Bindings → KV namespace): CLUBS. Remembers each player's clubs for the pick lists.
// 🏟 Community skins use the same LOGOS namespace (or a SKINS binding) and post to SKIN_CHANNEL, else LOGO_CHANNEL.
// 🖼 Shared club logos (optional): KV namespace binding LOGOS, and LOGO_CHANNEL = the channel where new logos are posted (plain text).
// 🛡️ Clan HQ: uses KV binding CLANS if there is one, else LOGOS. CLAN_CHANNEL (plain text) = where clan applications post.
// 🎥 Players' clip videos for SmallBall Tonight: R2 bucket binding CLIPVIDS (Settings → Bindings → R2 bucket, e.g. smallball-clips).
// Once: open https://<worker>/register?key=<SHARED_SECRET> to add the slash commands to the server.
// Panels: open https://<worker>/panels?key=<SHARED_SECRET>&hof=<channel ID>&vault=<channel ID> to post the 🏆 Hall of Fame
// and 🏦 Prize Vault panels (either one alone is fine). They refresh themselves on the Worker's Cron Trigger
// (Settings → Triggers → Cron: */15 * * * *), editing the same message each time. The message IDs live in the CLUBS KV.

const API = 'https://discord.com/api/v10';
const BOARD = 'https://slipnsliders.github.io/smallball-tools/hill/board.json';
const SITE = 'https://slipnsliders.github.io/smallball-tools/';
const SCHOOLS = ["Alabama", "Arkansas", "Auburn", "Florida", "Georgia", "Kentucky", "LSU", "Ole Miss", "Mississippi State", "Missouri", "Oklahoma", "South Carolina", "Tennessee", "Texas", "Texas A&M", "Vanderbilt", "Illinois", "Indiana", "Iowa", "Maryland", "Michigan", "Michigan State", "Minnesota", "Nebraska", "Northwestern", "Ohio State", "Oregon", "Penn State", "Purdue", "Rutgers", "UCLA", "USC", "Washington", "Wisconsin", "Arizona", "Arizona State", "Baylor", "BYU", "Cincinnati", "Colorado", "Houston", "Iowa State", "Kansas", "Kansas State", "Oklahoma State", "TCU", "Texas Tech", "UCF", "Utah", "West Virginia", "Boston College", "California", "Clemson", "Duke", "Florida State", "Georgia Tech", "Louisville", "Miami", "NC State", "North Carolina", "Pittsburgh", "SMU", "Stanford", "Syracuse", "Virginia", "Virginia Tech", "Wake Forest", "Notre Dame", "Boise State", "Oregon State", "Washington State", "Fresno State", "San Diego State", "UNLV", "Air Force", "Army", "Navy", "Tulane", "Memphis", "South Florida", "North Texas", "UTSA", "Liberty", "James Madison", "Appalachian State", "Coastal Carolina", "Marshall", "Toledo", "Western Michigan", "Miami (OH)", "Georgia State", "Texas State", "Hawaii", "Utah State", "Colorado State", "New Mexico", "Nevada", "Wyoming", "San Jose State", "Louisiana", "Troy", "South Alabama", "Southern Miss", "UAB", "Rice", "Temple", "East Carolina", "Charlotte", "FAU", "FIU", "Western Kentucky", "Middle Tennessee", "Jacksonville State", "Sam Houston", "New Mexico State", "Kennesaw State", "UConn", "UMass", "Buffalo", "Ohio", "Bowling Green", "Kent State", "Akron", "Ball State", "Central Michigan", "Eastern Michigan", "Northern Illinois", "Arkansas State", "Old Dominion", "Georgia Southern", "Louisiana Tech", "UTEP", "Tulsa", "Delaware", "Missouri State"];
const RAW = 'https://raw.githubusercontent.com/slipnsliders/smallball-tools/main/docs/';
const EPHEMERAL = 64;

const ITEM_CHOICES = [
  ['🥊 Knockout Punch (Brass Knuckles, at the Ace)', 'knuckles'], ['🧽 Margin Eraser', 'eraser'], ['🪜 Ladder Jump', 'jump'],
  ['🪜 Ladder Jump+', 'jumpplus'], ['🔁 Mulligan', 'mulligan'], ['💰 Bounty Hunter', 'bounty'], ['🥇 Golden Knuckles (Farm promotion)', 'golden'],
  ['🎲 Double or Nothing', 'double'], ['🎯 Called Shot', 'called'], ['🩹 Bench Insurance', 'bench'],
].map(([name, value]) => ({ name, value }));
const BAG_CHOICES = [['🛡️ Shield', 'shield'], ['🪤 Trap Card', 'trap'], ['🚶 Intentional Walk', 'walk'], ['🚶 Walk 4-Pack', 'walk4']].map(([name, value]) => ({ name, value }));
const SHOP_CHOICES = ITEM_CHOICES.filter((c) => c.value !== 'golden').map((c) => (c.value === 'knuckles' ? { name: '🥊 Brass Knuckles', value: 'knuckles' } : c)).concat([{ name: '🌧️ Rain Delay', value: 'rain' }], BAG_CHOICES);

// ⚾ Lockout League teams: [city (the key, and the broadcast-safe name), team name shown inside SmallBall, extra words to find it].
const LEAGUE_CITIES = [['Baltimore', 'Baltimore Orioles', 'Orioles'], ['Boston', 'Boston Red Sox', 'Red Sox'], ['The Bronx', 'New York Yankees', 'Yankees'], ['Tampa Bay', 'Tampa Bay Rays', 'Rays'], ['Toronto', 'Toronto Blue Jays', 'Blue Jays'], ['Chicago South Side', 'Chicago White Sox', 'White Sox'], ['Cleveland', 'Cleveland Guardians', 'Guardians'], ['Detroit', 'Detroit Tigers', 'Tigers'], ['Kansas City', 'Kansas City Royals', 'Royals'], ['Twin Cities', 'Minnesota Twins', 'Twins Minnesota'], ['Anaheim', 'Los Angeles Angels', 'Angels'], ['Arlington', 'Texas Rangers', 'Rangers Texas'], ['Houston', 'Houston Astros', 'Astros'], ['Sacramento', 'Athletics', "Athletics A's Oakland"], ['Seattle', 'Seattle Mariners', 'Mariners'], ['Atlanta', 'Atlanta Braves', 'Braves'], ['Miami', 'Miami Marlins', 'Marlins'], ['Philadelphia', 'Philadelphia Phillies', 'Phillies'], ['Queens', 'New York Mets', 'Mets'], ['Washington', 'Washington Nationals', 'Nationals'], ['Chicago North Side', 'Chicago Cubs', 'Cubs'], ['Cincinnati', 'Cincinnati Reds', 'Reds'], ['Milwaukee', 'Milwaukee Brewers', 'Brewers'], ['Pittsburgh', 'Pittsburgh Pirates', 'Pirates'], ['St. Louis', 'St. Louis Cardinals', 'Cardinals'], ['Denver', 'Colorado Rockies', 'Rockies Colorado'], ['Los Angeles', 'Los Angeles Dodgers', 'Dodgers'], ['Phoenix', 'Arizona Diamondbacks', 'Diamondbacks Arizona'], ['San Diego', 'San Diego Padres', 'Padres'], ['San Francisco', 'San Francisco Giants', 'Giants']];
const STR = 3, INT = 4;
const COMMANDS = [
  // 🏆 tournaments → TOURNEY_URL
  { name: 'signup', description: '🏆 Sign up for the tournament in this channel', options: [
    { type: STR, name: 'club_id', description: 'Which club (pick from your clubs, or type a club ID)', required: false, max_length: 12, autocomplete: true },
    { type: STR, name: 'club_name', description: 'Club name (only if we don\'t know it yet)', required: false, max_length: 60 },
    { type: INT, name: 'stars', description: 'Club stars (0-10)', required: false, min_value: 0, max_value: 10 },
    { type: STR, name: 'tournament', description: 'Which tournament (only outside its channel)', required: false, max_length: 60 }] },
  { name: 'withdraw', description: '👋 Take your club out of the tournament in this channel', options: [
    { type: STR, name: 'club_id', description: 'Which club (only if you have two in)', required: false, max_length: 12, autocomplete: true },
    { type: STR, name: 'tournament', description: 'Which tournament (only outside its channel)', required: false, max_length: 60 }] },
  { name: 'autosignup', description: '🔁 Sign a club up for every Slow Pitch automatically (or turn it off)', options: [
    { type: STR, name: 'club_id', description: 'Which club (pick from your clubs)', required: false, max_length: 12, autocomplete: true },
    { type: STR, name: 'on', description: 'On or off', required: false, choices: [{ name: 'On', value: 'on' }, { name: 'Off', value: 'off' }] }] },
  { name: 'entry', description: '🎟️ See which tournaments you\'re signed up for' },
  // 🎟️ get in: save every club once (tournaments), and step onto the Hill
  { name: 'join', description: '🎟️ Save your clubs once, and join Hold the Hill if you want', options: [
    { type: STR, name: 'clubs', description: 'All your club IDs, separated by spaces (like 8897 3247)', required: true, max_length: 120 },
    { type: STR, name: 'hill_club', description: 'Join the Hill with this club ID (7.77★ and under go to the 🌱 Farm)', required: false, max_length: 12 },
    { type: INT, name: 'stars', description: 'That club\'s stars (0-10). 7.77★ and under play the 🌱 Farm', required: false, min_value: 0, max_value: 10 }] },
  { name: 'fan', description: '🏈 Declare the school you root for (SmallBall College Football Playoff). Locked once saved', options: [
    { type: STR, name: 'school', description: 'Your school (start typing). Leave blank to see yours', required: false, max_length: 40, autocomplete: true },
    { type: STR, name: 'since', description: 'Fan since? (optional, like 1998 or birth)', required: false, max_length: 24 }] },
  { name: 'squad', description: '🏈 Join a school\'s squad with a club (SmallBall College Football Playoff), or see yours', options: [
    { type: STR, name: 'school', description: 'The school (open games only). Leave blank to see your squad', required: false, max_length: 40, autocomplete: true },
    { type: STR, name: 'club', description: 'Which of your clubs (pick, or type a club ID)', required: false, max_length: 12, autocomplete: true },
    { type: 5, name: 'leave', description: 'True = take that club off its squad', required: false }] },
  { name: 'league', description: '⚾ SmallBall MLB Lockout League: rep up to 3 big-league teams (a club on each), or see yours', options: [
    { type: STR, name: 'city', description: 'The team you root for (start typing). Blank shows yours', required: false, max_length: 40, autocomplete: true },
    { type: STR, name: 'club', description: 'Which of your clubs reps it (pick, or type a club ID)', required: false, max_length: 12, autocomplete: true },
    { type: 5, name: 'leave', description: 'True = step down (add city: if you rep more than one team)', required: false },
    { type: STR, name: 'link', description: 'Signed up on the website? Your link code (like LG-7KQ2A9) ties this Discord account on', required: false, max_length: 12 },
    { type: STR, name: 'email', description: 'Get series emails: your email address (we send a code to confirm it)', required: false, max_length: 120 }] },
  { name: 'bracket', description: '🏆 Link to the live bracket (lists them all if more than one is running)' },
  { name: 'challenges', description: '⚔️ Who\'s in a Hill or Farm challenge right now, with the clock on each' },
  { name: 'name', description: '🏷️ Your SBTC display name (defaults to your SmallBall owner name)', options: [
    { type: STR, name: 'name', description: 'The name to show in tournaments (2-24 characters), or "reset". Blank shows your current one', required: false, max_length: 24 }] },
  { name: 'myclubs', description: '📋 See your saved clubs (or remove one)', options: [
    { type: STR, name: 'remove', description: 'Remove this club from your list', required: false, autocomplete: true }] },
  // ⛰️ Hold the Hill → HILL_URL
  { name: 'charge', description: '🥊 Charge the Hill (same rules as the Master Form)', options: [
    { type: STR, name: 'opponent', description: 'Who you\'re charging (start typing)', required: true, autocomplete: true },
    { type: STR, name: 'item', description: 'Use an item on this charge', required: false, choices: ITEM_CHOICES },
    { type: INT, name: 'call', description: '🎯 Called Shot only: your margin, 1-8 runs', required: false, min_value: 1, max_value: 8 },
    { type: STR, name: 'club', description: 'Charging with: your club ID, only if you have 2+ clubs on that ladder', required: false, max_length: 12 }] },
  { name: 'item', description: '🛒 Buy an item with Club Bucks', options: [
    { type: STR, name: 'item', description: 'What to buy', required: true, choices: SHOP_CHOICES }] },
  { name: 'bet', description: '🎰 Place a sportsbook bet (play money)', options: [
    { type: STR, name: 'pick', description: 'Your bet (start typing)', required: true, autocomplete: true },
    { type: INT, name: 'stake', description: 'Club Bucks (0 = your daily free bet)', required: false, min_value: 0 }] },
  { name: 'use', description: '🎒 Use an item from your bag: Shield, Trap Card or Intentional Walk', options: [
    { type: STR, name: 'item', description: 'Which item', required: true, choices: BAG_CHOICES },
    { type: STR, name: 'who', description: '🚶 Walks only: club IDs or owner names to walk (up to 4 with the 4-Pack, commas between)', required: false, max_length: 120 },
    { type: STR, name: 'club', description: 'Your club ID, only if you have 2+ clubs on the ladders', required: false, max_length: 12 }] },
  { name: 'reach', description: '🔎 Who can I charge?' },
  { name: 'stars', description: '⭐ Re-check my clubs\' stars on the Hill and Farm now' },
  { name: 'hillname', description: '🏷️ The name the Hill and the Farm show for you. Blank shows it', options: [
    { type: STR, name: 'name', description: 'Your new Hill name (2-24 characters), or "reset" for your Discord username', required: false, max_length: 24 }] },
  { name: 'card', description: '🃏 Your club cards: look, battle cry, stickers' },
  { name: 'gang', description: '🗡️ The Ajax Assassins Rule: join the gang going after the Ace', options: [
    { type: STR, name: 'do', description: 'Join (default), leave, or see the gang', required: false, choices: [
      { name: '🗡️ Join the gang', value: 'join' }, { name: '🔫 Go: pull the trigger (#1 only)', value: 'go' }, { name: '👀 Show the gang', value: 'show' }, { name: '👋 Leave the gang', value: 'leave' }, { name: '📨 Invite someone (pick who)', value: 'invite' }] },
    { type: INT, name: 'bb', description: 'Club Bucks into the gang pot (more = more firepower)', required: false, min_value: 1, max_value: 50000 },
    { type: 6, name: 'who', description: 'Who to invite (with do: Invite)', required: false }] },
  { name: 'me', description: '💰 My Club Bucks, items, charge and recovery' },
  { name: 'clan', description: '🛡️ Join your clan\'s private channel with its invite code (or leave it)', options: [
    { type: STR, name: 'code', description: 'Your clan\'s invite code (from your clan leader), like XsT-7KQ2A', required: false, max_length: 20 },
    { type: STR, name: 'do', description: 'Join (default), leave, or see your clan', required: false, choices: [
      { name: '🛡️ Join', value: 'join' }, { name: '👋 Leave', value: 'leave' }, { name: '👀 Show my clan', value: 'show' }] }] },
  { name: 'help', description: '❓ How SmallBall Tournament Central works (only you see it)', options: [
    { type: STR, name: 'topic', description: 'What do you want to learn?', required: false, choices: [
      { name: '🎟️ Getting started', value: 'start' }, { name: '⛰️ Hold the Hill', value: 'hill' }, { name: '🎰 Betting', value: 'bet' },
      { name: '🏆 Tournaments', value: 'tourney' }, { name: '🪪 My account', value: 'account' }, { name: '⌨️ Every command', value: 'commands' }] }] },
];
const ROUTE = { help: 'local', clan: 'clan', card: 'card', signup: 'tourney', withdraw: 'tourney', autosignup: 'tourney', entry: 'tourney', join: 'tourney', myclubs: 'tourney', name: 'tourney', fan: 'tourney', squad: 'tourney', league: 'tourney', bracket: 'bracket', challenges: 'bracket', charge: 'hill', item: 'hill', bet: 'hill', reach: 'hill', stars: 'hill', hillname: 'hill', use: 'hill', me: 'hill', gang: 'hill' };

export default {
  async scheduled(ev, env, ctx) { ctx.waitUntil(refreshPanels(env, {})); ctx.waitUntil(syncCommands(env)); if (skinKV(env)) ctx.waitUntil(skinHeal(env)); },
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (req.method === 'GET' && url.pathname === '/register') return register(env, url.searchParams.get('key'));
    // /sync: bring the server's slash commands in step with this code now (same as the cron does; only ever adds this bot's own list)
    if (req.method === 'GET' && url.pathname === '/sync') { const r = await syncCommands(env, true); return new Response(r, { headers: { 'content-type': 'text/plain; charset=utf-8' } }); }
    // The scripts post bot messages (the 🏆 Sign me up button) through here: Discord turns away Google's servers.
    // The scripts' webhook posts come through here when Discord's Cloudflare turns Google's servers away (error 1015).
    if (req.method === 'POST' && url.pathname === '/hook') {
      const o = await req.json().catch(() => ({}));
      if (!o.secret || o.secret !== env.SHARED_SECRET || !/^https:\/\/(discord\.com|discordapp\.com)\/api\/webhooks\/\d+\/[\w-]+(\/messages\/\d+)?(\?[\w=&]*)?$/.test(String(o.url || ''))) return new Response('not allowed', { status: 403 });
      const r = await fetch(o.url, { method: o.method === 'PATCH' ? 'PATCH' : 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(o.body || {}) });
      return new Response(await r.text(), { status: r.status });
    }
    if (req.method === 'GET' && url.pathname === '/panels') {
      if (!env.SHARED_SECRET || url.searchParams.get('key') !== env.SHARED_SECRET) return new Response('not allowed', { status: 403 });
      const out = await refreshPanels(env, { hof: url.searchParams.get('hof'), vault: url.searchParams.get('vault') });
      return new Response(JSON.stringify(out, null, 1), { headers: { 'content-type': 'application/json' } });
    }
    if (req.method === 'POST' && url.pathname === '/send') {
      const o = await req.json().catch(() => ({}));
      if (!o.secret || o.secret !== env.SHARED_SECRET || !/^\d{15,21}$/.test(String(o.channel_id || ''))) return new Response('not allowed', { status: 403 });
      const mid = /^\d{15,21}$/.test(String(o.message_id || '')) ? '/' + o.message_id : '';   // with a message_id: change that post instead of sending a new one
      const r = await fetch(`${API}/channels/${o.channel_id}/messages${mid}`, { method: mid ? 'PATCH' : 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN }, body: JSON.stringify(o.body || {}) });
      return new Response(await r.text(), { status: r.status, headers: { 'content-type': 'application/json' } });
    }
    if (url.pathname === '/looks') return looksRoute(req, env, ctx);   // 🎨 My Look: one card look per owner, used everywhere (smallball.club/look/)
    if (url.pathname === '/art' || url.pathname.indexOf('/art/') === 0) return artRoute(req, env, ctx, url);   // 🎨 the Hill's club cards and matchup graphics
    if (url.pathname === '/logos' || url.pathname.indexOf('/logos/') === 0) return logoRoute(req, env, ctx, url);   // 🖼 shared club logos
    if (url.pathname === '/clans' || url.pathname.indexOf('/clans/') === 0) return clanRoute(req, env, ctx, url);   // 🛡️ Clan HQ
    if (url.pathname === '/skins' || url.pathname.indexOf('/skins/') === 0) return skinRoute(req, env, ctx, url);   // 🏟 community skins
    if (url.pathname.indexOf('/featured/') === 0) return featRoute(req, env, ctx, url);   // 🌐 featured tournaments and leagues
    if (url.pathname === '/mlbcard' || url.pathname.indexOf('/mlbcard/') === 0) return mlbCardRoute(req, env);   // ⚾🃏 SBMLB team cards: squad look vote, motto, Club Bucks pot (League Central + Clubhouse)
    if (url.pathname === '/league/web') return leagueWeb(req, env);   // ⚾ Lockout League sign-up on the website
    if (url.pathname === '/forum-feed') return forumFeedRoute(req);   // 🗣️ the SmallBall forums' latest topics for smallball.club/forums/
    if (url.pathname === '/live') return liveRoute(req, env);   // 🔴 SBSN live alert for the Club Kits
    if (url.pathname === '/channel') return channelRoute(req, env, ctx);   // 📺 SBSN Community Channel: what's on when On Air is off
    if (url.pathname === '/mail') return mailRoute(req, env);
    if (url.pathname.indexOf('/push/') === 0) return pushRoute(req, env, url);   // 📲 phone alerts (Web Push) for the alerts app   // 📧 SmallBall.club emails from alerts@smallball.club (the scripts, shared secret)
    if (url.pathname === '/sky' || url.pathname.indexOf('/sky/') === 0) return skyRoute(req, env, url);   // 🌤 Diamond in the Sky: men owners sent up after a Rookie ticket
    if (url.pathname === '/hill/feedback') return hillFbRoute(req, env, ctx);
    if (url.pathname === '/starvote') return starVoteRoute(req, env);
    if (url.pathname === '/pagevote') return pageVoteRoute(req, env);
    if (url.pathname === '/cards/trade') return cardsTradeRoute(req, env);   // 🔁 the card trading ledger (sbsn-live /trade): word check + the permanent card record (service binding only)
    if (url.pathname === '/cards/party') return cardsPartyRoute(req, env);   // 🎄 has Slip started the rip party?
    if (url.pathname === '/cards') return cardsRoute(req, env);   // 🃏 Collector Cards: each person's saved cards (kept holos, 🎄 Christmas packs)
    if (url.pathname === '/fantasy' || url.pathname === '/fantasy/daily') return fantasyRoute(req, env);   // 🏆 SmallBall Fantasy rosters (website pick page; GET = public rosters for the scoring robot)
    if (url.pathname === '/grownup') return grownRoute(req, env);   // 🌙 Grown-Up Time flagged betting list (Club Kit sends on/off; Slip's Bookie page reads it with the admin key)
    if (url.pathname === '/vault') return vaultRoute(req, env);   // 📖 the Prize Vault's public record: who each ticket went to
    if (url.pathname === '/cards/fix') return cardsFixRoute(req, env);   // ✏️ Collector Cards: request a change or correction to an owner card (list with the admin key)
    if (url.pathname === '/history') return historyRoute(req, env);   // 🧬 Team History: owners confirm, fix and add stories (review with the admin key)
    if (url.pathname === '/realstats/miss') return rsMissRoute(req, env);   // 🔎 Real Stats searches that found nothing (results with the admin key)   // 📋 Hold the Hill player feedback form (website; results with the admin key)
    if (url.pathname === '/kitsave') return kitSaveRoute(req, env, url);   // ☁️ Club Kit online copies, locked with the player's own code
    if (url.pathname === '/feedback') return feedbackRoute(req, env, ctx);   // 📝 the official feedback form (website + Club Kit) and Slip's log
    if (url.pathname === '/hottakes') return hotTakesRoute(req, env, ctx);   // 🔥 SmallBall Hot Takes (website form, Slip's approval page, On Air)
    if (url.pathname === '/owners/goals') return ownersGoalsRoute(req, env);   // 🩺 SmallBall Health goals (website admin page, admin key)
    if (url.pathname === '/tonight/write') return tnAiRoute(req, env);   // ✨ SmallBall Tonight lines written by Claude (private kit, admin key)
    if (url.pathname === '/voices') return voicesRoute(req, env);   // 🎙 SmallBall Tonight's saved recordings and names library (private kit, admin key)
    if (url.pathname === '/tonight/story') return tnStoryRoute(req, env);   // 📖 SmallBall Tonight's story file: running storylines night to night (private kit, admin key)
    if (url.pathname === '/sbsn/want') return sbsnWantRoute(req, env);   // 📣 people asking for SBSN on Twitch: the sbsn-live relay says when to tell Slip (service binding only)
    if (url.pathname === '/pm/note') return pmNoteRoute(req, env, ctx);   // ✉️ owner messages: the sbsn-live relay asks for a phone/email alert (service binding only)
    if (url.pathname.indexOf('/homers') === 0) return homerRoute(req, env, url);   // 🏆 Longest homers: Club Kits report the homers they watch
    if (url.pathname === '/clips') return clipRoute(req, env);   // 📼 moments marked in the Club Kit for SmallBall Tonight
    if (url.pathname.indexOf('/clips/') === 0) return vidRoute(req, env, url);   // 🎥 players' own screen-recorded clips (R2)
    if (url.pathname === '/recaps' || url.pathname.indexOf('/recaps/') === 0) return recapRoute(req, env, url);   // 🌐 SBSN recaps on the web (R2, private kit publishes)
    if (req.method !== 'POST') return new Response('SmallBall bot relay is up.', { status: 200 });
    const body = await req.text();
    if (!(await verify(env, req, body))) return new Response('bad signature', { status: 401 });
    const i = JSON.parse(body);
    if (i.type === 1) return json({ type: 1 });                      // PING
    if (i.type === 4) return json({ type: 8, data: { choices: await suggest(i, env) } });   // autocomplete
    const user = (i.member && i.member.user) || i.user || {};
    const base = { user: { id: user.id, username: user.username, global_name: user.global_name }, channel_id: i.channel_id, guild_id: i.guild_id, app_id: i.application_id, token: i.token };

    // 🏆 / 🎟️ buttons
    if (i.type === 3) {
      const id = i.data.custom_id;
      if (id.indexOf('logo_') === 0) return logoButton(i, env, id);   // 🖼 shared logo approvals
      if (id.indexOf('cc_') === 0) return cardButton(i, env, ctx, id, base);
      if (id.indexOf('mlb_') === 0) return mlbButton(i, env, id, base);   // ⚾🃏 team motto Approve / Reject   // 🃏 club cards: look, words, and the mods' Approve / Reject / Block
      if (id.indexOf('skin_') === 0) return skinButton(i, env, id);   // 🏟 community skin Feature / Remove
      if (id.indexOf('clan_') === 0) return clanButton(i, env, id);   // 🛡️ clan applications
      if (id === 'tsignup') {   // your saved clubs as buttons; first time → the box
        const clubs = await myClubs(env, base.user.id);
        if (!clubs.length) return json(signupModal());
        return json({ type: 4, data: { flags: EPHEMERAL, content: '🏆 Which club?', components: rows(clubs.slice(0, 9).map((c) => ({ type: 2, style: 1, label: cut40(c.name + ' · ' + c.id), custom_id: 'tsu:' + c.id }))
          .concat([{ type: 2, style: 2, label: 'Another club', emoji: { name: '➕' }, custom_id: 'tsignup_new' }])) } });
      }
      if (id === 'tsignup_new') return json(signupModal());
      if (id === 'help' || id.indexOf('help:') === 0) return json({ type: id === 'help' ? 4 : 7, data: helpMsg(id.slice(5)) });
      // 🪪 My SBTC Account (the Hill panel's 💰 Me opens it too)
      if (id === 'acct' || id === 'tmyclubs' || id === 'hme') { ctx.waitUntil(accountCard(env, base)); return json({ type: 5, data: { flags: EPHEMERAL } }); }
      if (id === 'acct_add') return json({ type: 9, data: { custom_id: 'acct_add_modal', title: '➕ Add clubs', components: [
        box('clubs', 'Club IDs to add (spaces between)', { required: true, max_length: 120, placeholder: 'e.g. 1064 5555' })] } });
      if (id === 'acct_rm') {
        const clubs = await myClubs(env, base.user.id);
        if (!clubs.length) return json({ type: 4, data: { flags: EPHEMERAL, content: 'No saved clubs to remove.' } });
        return json({ type: 4, data: { flags: EPHEMERAL, content: '➖ **Remove which club?**', components: rows(clubs.slice(0, 20).map((c) => ({ type: 2, style: 4, label: cut40(c.name + ' · ' + c.id), custom_id: 'acct_rm:' + c.id }))) } });
      }
      if (id.indexOf('acct_rm:') === 0) { ctx.waitUntil(forward(env, 'tourney', Object.assign(base, { action: 'myclubs', remove: id.slice(8) }))); return json({ type: 6 }); }
      if (id === 'acct_hill') return json(joinModal(true));
      // ⛰️ Hill panel + card buttons
      if (id === 'hassn') {
        ctx.waitUntil(forward(env, 'hill', Object.assign(base, { action: 'assassins', do: 'join' })));
        return json({ type: 5, data: { flags: EPHEMERAL } });
      }
      if (id === 'hcharge') {
        ctx.waitUntil(forward(env, 'hill', Object.assign(base, { action: 'charge_menu' })));
        return json({ type: 5, data: { flags: EPHEMERAL } });
      }
      if (id.indexOf('hc:') === 0 || id.indexOf('hcx:') === 0) {   // picked a target (then maybe an item)
        const part = id.split(':'), go = id.indexOf('hcx:') === 0;
        ctx.waitUntil(forward(env, 'hill', Object.assign(base, go ? { action: 'charge', opponent: part[1], item: part[2] === '-' ? '' : part[2] } : { action: 'charge_pick', target: part[1] })));
        return json({ type: 6 });
      }
      if (id === 'hbet' || id.indexOf('hbet:') === 0) {
        const D = await board(), all = D.betOpts || [];
        let opts = id === 'hbet:poth' ? all.filter((l) => /^🎯/.test(l)) : all;
        if (!opts.length) return json({ type: 4, data: { flags: EPHEMERAL, content: id === 'hbet:poth' ? 'That prop has closed. Press the `🎰 Bet` button for what\'s open now.' : '🎰 No bets open right now. Check back when the next fight starts.' } });
        opts = opts.slice(0, 25);
        return json({ type: 4, data: { flags: EPHEMERAL, content: '🎰 **Pick your bet**' + (all.length > 25 ? ' (first 25; `/bet` searches them all)' : ''),
          components: [{ type: 1, components: [{ type: 3, custom_id: 'hbs', placeholder: 'Choose a bet…', options: opts.map((l) => ({ label: cut(l), value: cut(l) })) }] },
            { type: 1, components: [{ type: 2, style: 5, label: '🎰 Every bet, one tap: Bet Board', url: 'https://smallball.club/hill/bets/' }] }] } });   // Slip, Dec 15: link the Bet Board wherever betting is
      }
      if (id === 'hbs') {   // chose a bet → the stake box (the pick rides in the box's id)
        const pick = String((i.data.values || [])[0] || '');
        return json({ type: 9, data: { custom_id: 'hbm:' + pick.slice(0, 90), title: '🎰 Your stake', components: [
          box('stake', 'Club Bucks (0 or blank = free bet)', { max_length: 7, placeholder: 'e.g. 500' })] } });
      }
      if (id === 'hshop') return json({ type: 4, data: { flags: EPHEMERAL, content: '🛒 **Club Bucks shop**',
        components: [{ type: 1, components: [{ type: 3, custom_id: 'hss', placeholder: 'Buy an item…', options: SHOP_CHOICES.map((c) => ({ label: c.name, value: c.value })) }] },
          { type: 1, components: [{ type: 2, style: 5, label: '🛒 Hill Shop', url: 'https://smallball.club/hill/shop/' }, { type: 2, style: 5, label: '🎰 Need more? Bet Board', url: 'https://smallball.club/hill/bets/' }] }] } });
      if (id === 'hss') {
        ctx.waitUntil(forward(env, 'hill', Object.assign(base, { action: 'item', item: String((i.data.values || [])[0] || '') })));
        return json({ type: 6 });
      }
      if (id === 'tjoin') return json(joinModal());
      if (id.indexOf('tsu:') === 0) {   // picked a club: the picker turns into the answer
        ctx.waitUntil(forward(env, 'tourney', Object.assign(base, { action: 'signup', club_id: id.slice(4) })));
        return json({ type: 6 });
      }
      const act = id === 'tentry' ? 'entry' : id === 'twithdraw' ? 'withdraw' : id === 'tmyclubs' ? 'myclubs' : '';
      if (!act) return json({ type: 4, data: { flags: EPHEMERAL, content: 'That button is out of date.' } });
      ctx.waitUntil(forward(env, 'tourney', Object.assign(base, { action: act })));
      return json({ type: 5, data: { flags: EPHEMERAL } });
    }
    // the boxes
    if (i.type === 5) {
      const v = {}; (i.data.components || []).forEach((row) => (row.components || []).forEach((c) => { v[c.custom_id] = c.value; }));
      if (String(i.data.custom_id).indexOf('cc_say:') === 0) { ctx.waitUntil(cardWords(i, env, base, i.data.custom_id.slice(7), v)); return json({ type: 5, data: { flags: EPHEMERAL } }); }
      if (i.data.custom_id === 'tsignup_modal') {   // first time: save the club(s), then sign up with the first
        const first = (String(v.club_id || '').match(/\d{2,9}/) || [''])[0];
        ctx.waitUntil((async () => {
          if (/\d{2,9}\D+\d{2,9}/.test(v.club_id || '')) await call(env, 'tourney', Object.assign({}, base, { action: 'join', clubs: v.club_id, no_reply: true }));
          await forward(env, 'tourney', Object.assign(base, { action: 'signup', club_id: first, stars: v.stars || '' }));
        })());
        return json({ type: 5, data: { flags: EPHEMERAL } });
      }
      if (String(i.data.custom_id).indexOf('hbm:') === 0) {
        ctx.waitUntil(forward(env, 'hill', Object.assign(base, { action: 'bet', pick: i.data.custom_id.slice(4), stake: String(v.stake || '').replace(/\D/g, '') })));
        return json({ type: 5, data: { flags: EPHEMERAL } });
      }
      if (i.data.custom_id === 'acct_add_modal') {
        ctx.waitUntil(forward(env, 'tourney', Object.assign(base, { action: 'join', clubs: v.clubs || '' })));
        return json({ type: 5, data: { flags: EPHEMERAL } });
      }
      if (i.data.custom_id === 'tjoin_modal') {
        ctx.waitUntil(joinFlow(env, base, { clubs: v.clubs || '', hill_club: v.hill_club || '', stars: v.stars || '' }));
        return json({ type: 5, data: { flags: EPHEMERAL } });
      }
    }
    // slash commands
    if (i.type === 2) {
      const name = i.data.name, where = ROUTE[name];
      if (!where) return json({ type: 4, data: { flags: EPHEMERAL, content: 'Unknown command.' } });
      if (where === 'local') return json({ type: 4, data: helpMsg(((i.data.options || [])[0] || {}).value) });
      if (where === 'card') { ctx.waitUntil(cardCommand(env, base)); return json({ type: 5, data: { flags: EPHEMERAL } }); }
      if (where === 'clan') { const o = {}; (i.data.options || []).forEach((x) => { o[x.name] = x.value; }); ctx.waitUntil(clanCommand(env, base, o)); return json({ type: 5, data: { flags: EPHEMERAL } }); }
      if (where === 'bracket') { ctx.waitUntil(name === 'challenges' ? challengesReply(base) : bracketReply(base)); return json({ type: 5 }); }   // public: anyone in the channel can tap the link
      const opts = {}; (i.data.options || []).forEach((o) => { opts[o.name] = o.value; });
      console.log('cmd', name, JSON.stringify(opts));
      if (name === 'join') { ctx.waitUntil(joinFlow(env, base, opts)); return json({ type: 5, data: { flags: EPHEMERAL } }); }
      ctx.waitUntil(forward(env, where, Object.assign(base, opts, { action: name })));
      return json({ type: 5, data: { flags: EPHEMERAL } });
    }
    return json({ type: 4, data: { flags: EPHEMERAL, content: 'Not sure what to do with that.' } });
  },
};

const json = (o) => new Response(JSON.stringify(o), { headers: { 'content-type': 'application/json' } });
const hex = (h) => new Uint8Array(h.match(/../g).map((b) => parseInt(b, 16)));

async function verify(env, req, body) {
  const sig = req.headers.get('X-Signature-Ed25519'), ts = req.headers.get('X-Signature-Timestamp');
  if (!sig || !ts || !env.DISCORD_PUBLIC_KEY) return false;
  try {
    const key = await crypto.subtle.importKey('raw', hex(env.DISCORD_PUBLIC_KEY), { name: 'Ed25519' }, false, ['verify']);
    return await crypto.subtle.verify('Ed25519', key, hex(sig), new TextEncoder().encode(ts + body));
  } catch (e) {
    const key = await crypto.subtle.importKey('raw', hex(env.DISCORD_PUBLIC_KEY), { name: 'NODE-ED25519', namedCurve: 'NODE-ED25519' }, false, ['verify']);
    return await crypto.subtle.verify('NODE-ED25519', key, hex(sig), new TextEncoder().encode(ts + body));
  }
}

// One Apps Script call. Returns its JSON (or null), and remembers the player's clubs it reports.
async function call(env, where, payload) {
  const target = where === 'hill' ? env.HILL_URL : env.TOURNEY_URL;
  try {
    const r = await fetch(target, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ secret: env.SHARED_SECRET }, payload)), redirect: 'follow' });
    const o = await r.json().catch(() => null);
    if (o && Array.isArray(o.clubs) && env.CLUBS && payload.user && payload.user.id) await env.CLUBS.put('c:' + payload.user.id, JSON.stringify(o.clubs)).catch(() => {});
    return o;
  } catch (e) { return null; }
}
async function patch(payload, content, components) {
  await fetch(`${API}/webhooks/${payload.app_id}/${payload.token}/messages/@original`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ content: String(content).slice(0, 1990), components: components || [], allowed_mentions: { parse: [] } }) });
}
// 🎟️ /join and the Join box: save the clubs (tournament script), then the Hill if asked, as one reply.
async function joinFlow(env, base, o) {
  const hasClubs = /\d{2,9}/.test(String(o.clubs || ''));
  const a = hasClubs ? await call(env, 'tourney', Object.assign({}, base, { action: 'join', clubs: o.clubs, no_reply: true })) : null;
  let text = hasClubs ? ((a && a.content) || '❌ Couldn\'t save your clubs. Try again in a minute.') : '';
  const hill = String(o.hill_club || '').replace(/\D/g, '');
  if (hill) {
    const h = await call(env, 'hill', Object.assign({}, base, { action: 'join', hill_club: hill, stars: o.stars === undefined ? '' : String(o.stars), no_reply: true }));
    text += (text ? '\n\n' : '') + '⛰️ ' + ((h && h.content) || '❌ The Hill didn\'t answer. Try `/join` again with hill_club.');
  } else if (!text) text = 'Give your club IDs, or a club for the Hill.';
  else text += '\n-# Want in on ⛰️ Hold the Hill? `/join clubs:… hill_club:<club ID> stars:<0-10>`';
  await patch(base, text);
}
// 🪪 My SBTC Account: clubs + entries (tournament script) and the Hill (Hill script), one private card.
async function accountCard(env, base) {
  const [t, h] = await Promise.all([
    call(env, 'tourney', Object.assign({}, base, { action: 'account', no_reply: true })),
    call(env, 'hill', Object.assign({}, base, { action: 'account', no_reply: true }))]);
  const name = base.user.global_name || base.user.username || 'you';
  const text = '🪪 **' + name + '** · SmallBall Tournament Central\n\n' + ((t && t.content) || '🎟️ *Couldn\'t load your clubs right now.*') + '\n' + ((h && h.content) || '⛰️ *Couldn\'t load the Hill right now.*');
  const btns = [{ type: 2, style: 3, label: 'Add club', emoji: { name: '➕' }, custom_id: 'acct_add' }, { type: 2, style: 2, label: 'Remove club', emoji: { name: '➖' }, custom_id: 'acct_rm' }];
  if (h && h.onHill === false) btns.push({ type: 2, style: 1, label: 'Join the Hill', emoji: { name: '⛰️' }, custom_id: 'acct_hill' });
  btns.push({ type: 2, style: 2, label: 'My entries', emoji: { name: '🏆' }, custom_id: 'tentry' });
  await fetch(`${API}/webhooks/${base.app_id}/${base.token}/messages/@original`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ content: text.slice(0, 1990), components: rows(btns), allowed_mentions: { parse: [] } }) });
}
// ❓ /help and the ❓ buttons: the how-to, inside Discord. Static text, so it answers instantly.
const HELP = {
  start: ['🎟️ Getting started', '**One time:** in **#🪪・my-sbtc-account** press the `🎟️ New here? Join` button. Type every club ID you might play with (the number on each SmallBall club page). Want in on ⛰️ Hold the Hill? Add which club and its stars (6★ and under start on the 🌱 Farm).\n\nThat\'s your SBTC account. From then on everything is a tap, and **only you see the replies**.\n\nAlready on the Hill from the Master Form? Press the `🪪 My Account` button. If it says you\'re not on the Hill, send the form once with **🔔 Update my Discord ID** to link this Discord.'],
  hill: ['⛰️ Hold the Hill', '**🥊 Charge:** press the `🥊 Charge` button on the Hill panel (or `/charge`). You get buttons for everyone in reach (and ♠ the Ace when the mound\'s open to you). Pick one; if you hold items it asks whether to use one. Then start the BigLeague game in SmallBall as the visitor, within the hour. The Hill finds the game by itself.\n\n**🔎 Who can I charge?** `/reach`\n**🛒 Items:** press the `🛒 Shop` button or `/item`.\n**💰 Your spot, Club Bucks, items, recovery:** press the `💰 Me` button or `/me`.\n\n-# Same rules as the Master Form (which still works).'],
  bet: ['🎰 Betting', 'Press the `🎰 Bet` button (Hill panel, or the button on a charge card) and pick a line, then type a stake.\n\n🎟️ **Stake 0 = your daily free bet**: it pays if you win and costs nothing if you lose.\n🎯 The **Prop of the Hour** (25% boosted) has its own button in the Hill feed.\nTyping? `/bet`, start typing in the pick box and choose from the list.\n\n-# Play money only: Brawl Bucks.'],
  tourney: ['🏆 Tournaments', 'In a tournament\'s channel, press the `🏆 Sign me up` button and pick your club (first time, type its club ID: it\'s saved for next time).\n\n🎟️ **My entry** shows what you\'re in. **Withdraw** takes you out until the bracket is drawn.\nTyping? `/signup`, `/entry`, `/withdraw`.\n🔁 **Slow Pitch every season, automatically?** `/autosignup` (off to start; `/autosignup on:Off` stops it).\n\n-# One club per owner unless the tournament says otherwise. Match calls @tag you, so keep your Discord linked.'],
  account: ['🪪 My account', 'Press the `🪪 My Account` button in **#🪪・my-sbtc-account** (or **💰 Me** on the Hill panel). One private card with your clubs, Hill spot, Club Bucks, items, open fight, recovery timer and tournament entries.\n\n**➕ Add club / ➖ Remove club** edit your saved clubs (they become your pick list for 🏆 sign-ups). **⛰️ Join the Hill** shows if you\'re not on it yet.\n\n🏷️ **Your name:** SBTC shows you by your SmallBall owner name. Got an old SmallBall username you\'d rather use? `/name name:<your name>` (or `/name name:reset` to go back).'],
  commands: ['⌨️ Every command', '`/join` save your clubs, join the Hill\n`/fan` declare your college football school\n`/squad` join a school\'s squad\n`/league` rep your big-league team in the SmallBall MLB Lockout League\n`/myclubs` your saved clubs (or remove one)\n`/name` your SBTC display name\n`/signup` `/entry` `/withdraw` tournaments\n`/charge` `/reach` `/bet` `/item` `/me` Hold the Hill\n`/use` 🎒 put up a Shield, set a Trap Card or call an Intentional Walk\n`/hillname` change the name the Hill shows for you\n`/card` 🃏 your club card: look, battle cry, stickers\n`/stars` re-check your clubs\' stars now\n`/challenges` who\'s in a challenge now, with the clock\n`/clan` join your clan\'s private channel with its invite code\n`/bracket` the live bracket\n`/help` this\n\nStart typing in any box and pick from the list. Replies say *thinking…* for a few seconds while things wake up.'],
};
function helpMsg(topic) {
  const t = HELP[topic] ? topic : '', h = HELP[t];
  const content = h ? '## ' + h[0] + '\n' + h[1] : '## ❓ SmallBall Tournament Central\nTournaments, ⛰️ Hold the Hill, the 🌱 Farm and the sportsbook, all from Discord. **Only you see the bot\'s replies.**\n\nNew? Start with **🎟️ Getting started**. Tap a topic:';
  const btns = Object.keys(HELP).map((k) => ({ type: 2, style: k === t ? 1 : 2, label: HELP[k][0].replace(/^\S+\s/, ''), emoji: { name: HELP[k][0].split(' ')[0] }, custom_id: 'help:' + k }));
  return { flags: EPHEMERAL, content: content.slice(0, 1990), components: rows(btns), allowed_mentions: { parse: [] } };
}
async function myClubs(env, uid) {
  if (!env.CLUBS || !uid) return [];
  try { return JSON.parse((await env.CLUBS.get('c:' + uid)) || '[]'); } catch (e) { return []; }
}
const cut40 = (s) => String(s).slice(0, 80);
const rows = (btns) => { const out = []; for (let k = 0; k < btns.length; k += 5) out.push({ type: 1, components: btns.slice(k, k + 5) }); return out; };
const box = (id, label, opt) => ({ type: 1, components: [Object.assign({ type: 4, custom_id: id, label, style: 1, required: false }, opt || {})] });
const signupModal = () => ({ type: 9, data: { custom_id: 'tsignup_modal', title: '🏆 Sign me up', components: [
  box('club_id', 'Club ID (more IDs after it get saved too)', { required: true, max_length: 120, placeholder: 'e.g. 8897   or   8897 3247 1064' }),
  box('stars', 'Its stars (optional)', { max_length: 3, placeholder: '0-10' })] } });
const joinModal = (hillOnly) => ({ type: 9, data: { custom_id: 'tjoin_modal', title: hillOnly ? '⛰️ Join the Hill' : '🎟️ Join SBTC', components: [
  box('clubs', hillOnly ? 'Your club IDs (add any new ones)' : 'All your club IDs (spaces between)', { required: !hillOnly, max_length: 120, placeholder: 'e.g. 8897 3247 1064' }),
  box('hill_club', 'Join Hold the Hill with club ID (optional)', { max_length: 12, placeholder: 'leave blank to skip the Hill' }),
  box('stars', 'That club\'s stars (6★ and under → 🌱 Farm)', { max_length: 3, placeholder: '0-10' })] } });

// The Worker always edits the private reply itself: Discord throttles replies sent from Google's servers (1015).
async function forward(env, where, payload) {
  const o = await call(env, where, Object.assign({}, payload, { no_reply: true }));
  const content = (o && o.content) || '❌ The ' + (where === 'hill' ? 'Hill' : 'tournament') + ' didn\'t answer. Try again in a minute.';
  await patch(payload, content, (o && o.components) || []);
}

// ⚾ Lockout League website sign-up: the page posts here, we add the shared secret and pass it to the tournament
// script (via: 'web'). Limited to 20 requests an hour per address so nobody can spam code emails.
async function leagueWeb(req, env) {
  const H = Object.assign({ 'content-type': 'application/json' }, LOGO_CORS);
  if (req.method === 'OPTIONS') return new Response(null, { headers: LOGO_CORS });
  if (req.method !== 'POST') return new Response(JSON.stringify({ ok: false, error: 'POST only' }), { status: 405, headers: H });
  let b = {}; try { b = await req.json(); } catch (e) { }
  if (['start', 'login', 'verify'].indexOf(String(b.do)) >= 0 && !(await clanLimit(env, req, 'league', 20))) return new Response(JSON.stringify({ ok: false, error: 'Too many tries. Wait an hour and try again.' }), { status: 429, headers: H });
  // 🥊 One-tap Hill charge from the alerts app (Slip, Dec 15): Tournament Central checks the alerts sign-in first (do:'me'),
  // then the Hill charges as that address (its own Hill clubs only, every rule checked as usual). Answers with ▶ Start the game.
  if (String(b.do) === 'hcharge') {
    if (!(await clanLimit(env, req, 'hcharge', 30))) return new Response(JSON.stringify({ ok: false, error: 'Too many charges from here. Wait an hour.' }), { status: 429, headers: H });
    const me = await call(env, 'tourney', { do: 'me', city: 'alerts:', email: String(b.email || '').slice(0, 160), k: String(b.k || '').slice(0, 160), via: 'web' });
    if (!me || !me.ok || !me.email) return new Response(JSON.stringify({ ok: false, error: (me && me.error) || 'Sign in again.' }), { headers: H });
    const h = await call(env, 'hill', { via: 'alerts', action: 'charge', email: me.email, opponent: String(b.opp || '').slice(0, 100), club: String(b.club || '').replace(/\D/g, '').slice(0, 12), item: String(b.item || '').replace(/[^a-z]/gi, '').slice(0, 20), no_reply: true });
    const content = String((h && h.content) || '❌ The Hill didn\'t answer. Try again in a minute.'), btn = ((((h && h.components) || [])[0] || {}).components || [])[0] || {};
    return new Response(JSON.stringify({ ok: /^✅/.test(content), content: content, play: btn.url || '', form: content.indexOf('📧') >= 0 }), { headers: H });
  }
  // 🛒 Hill Shop (Slip, Dec 15): the shop page on SmallBall.club reads your wallet/bag (hshop) and buys an item (hbuy) with the
  // same alerts sign-in check as hcharge; the Hill runs its normal shop step (balance, Ace price, Golden Knuckles never sold).
  if (String(b.do) === 'hshop' || String(b.do) === 'hbuy') {
    const buy = String(b.do) === 'hbuy';
    if (buy && !(await clanLimit(env, req, 'hbuy', 30))) return new Response(JSON.stringify({ ok: false, error: 'Too many buys from here. Wait an hour.' }), { status: 429, headers: H });
    const me = await call(env, 'tourney', { do: 'me', city: 'alerts:', email: String(b.email || '').slice(0, 160), k: String(b.k || '').slice(0, 160), via: 'web' });
    if (!me || !me.ok || !me.email) return new Response(JSON.stringify({ ok: false, error: (me && me.error) || 'Sign in again.' }), { headers: H });
    const h = await call(env, 'hill', buy ? { via: 'alerts', action: 'item', email: me.email, item: String(b.item || '').slice(0, 40), no_reply: true } : { via: 'alerts', action: 'shopme', email: me.email, no_reply: true });
    const content = String((h && h.content) || '❌ The Hill didn\'t answer. Try again in a minute.');
    return new Response(JSON.stringify({ ok: /^✅/.test(content), content: content, error: /^✅/.test(content) ? '' : content.replace(/^❌\s*/, ''), me: (h && h.data) || null, form: content.indexOf('📧') >= 0 }), { headers: H });
  }
  // 🎰 Bet Board (Slip, Dec 15: "a board like the new shop. One touch betting"): the board page on SmallBall.club reads your wallet,
  // biggest bet, free bet and open bets (hbetme) and places a bet (hbet) with the same alerts sign-in check as the shop. The Hill
  // runs its normal bet step; if the odds moved since the page loaded, nothing is bet and the new line comes back (me.moved).
  if (String(b.do) === 'hbetme' || String(b.do) === 'hbet') {
    const bet = String(b.do) === 'hbet';
    if (bet && !(await clanLimit(env, req, 'hbet', 60))) return new Response(JSON.stringify({ ok: false, error: 'Too many bets from here. Wait an hour.' }), { status: 429, headers: H });
    const me = await call(env, 'tourney', { do: 'me', city: 'alerts:', email: String(b.email || '').slice(0, 160), k: String(b.k || '').slice(0, 160), via: 'web' });
    if (!me || !me.ok || !me.email) return new Response(JSON.stringify({ ok: false, error: (me && me.error) || 'Sign in again.' }), { headers: H });
    const h = await call(env, 'hill', bet ? { via: 'alerts', action: 'bet', email: me.email, pick: String(b.pick || '').slice(0, 300), stake: String(b.stake == null ? '' : b.stake).replace(/[^\d]/g, '').slice(0, 7), no_reply: true } : { via: 'alerts', action: 'betme', email: me.email, no_reply: true });
    const content = String((h && h.content) || '❌ The Hill didn\'t answer. Try again in a minute.');
    return new Response(JSON.stringify({ ok: /^✅/.test(content), content: content, error: /^✅/.test(content) ? '' : content.replace(/^❌\s*/, ''), me: (h && h.data) || null, form: content.indexOf('📧') >= 0 }), { headers: H });
  }
  const pick = {}; ['do', 'email', 'city', 'club', 'code', 'k', 'emailOn', 'discordOn', 'auto', 't', 'gid'].forEach((k) => { if (b[k] != null) pick[k] = String(b[k]).slice(0, 160); });
  ['deck', 'deckHour'].forEach((k) => { if (b[k] != null) pick[k] = String(b[k]).slice(0, 10); });   // ⚾ On Deck settings (alerts page)
  if (b.prefs != null) pick.prefs = String(typeof b.prefs === 'string' ? b.prefs : JSON.stringify(b.prefs)).slice(0, 1200);   // per-club picks, as JSON text
  const o = await call(env, 'tourney', Object.assign(pick, { via: 'web' }));
  return new Response(JSON.stringify(o || { ok: false, error: 'The league didn\'t answer. Try again in a minute.' }), { headers: H });
}

// Pick lists while typing (/charge opponent, /bet pick), from the public HtH Leaderboard data.
let boardCache = { at: 0, d: null };
async function board() {
  if (boardCache.d && Date.now() - boardCache.at < 60000) return boardCache.d;
  try { const r = await fetch(BOARD + '?t=' + Math.floor(Date.now() / 60000), { cf: { cacheTtl: 30 } }); if (r.ok) boardCache = { at: Date.now(), d: await r.json() }; } catch (e) { }
  return boardCache.d || {};
}
const cut = (s) => String(s).slice(0, 100);
async function suggest(i, env) {
  const focus = (i.data.options || []).find((o) => o.focused) || {}, typed = String(focus.value || '').toLowerCase().trim();
  let list = [];
  if (i.data.name === 'squad' && focus.name === 'school') {   // schools in games that are still open
    const d = await getJson('playoff/cfb.json'), now = Date.now(), seen = {};
    ((d && d.games) || []).filter((g) => g.status === 'signups' && (!g.open || now < g.open)).forEach((g) => [g.a, g.b].forEach((s) => {
      if (seen[s.school]) return; seen[s.school] = 1;
      list.push({ name: s.school + ' · ' + g.label + ' · ' + s.clubs.length + '/4', value: s.school }); }));
    if (typed) list = list.filter((c) => c.name.toLowerCase().indexOf(typed) >= 0);
    return list.slice(0, 25).map((c) => ({ name: cut(c.name), value: cut(c.value) }));
  }
  if (i.data.name === 'league' && focus.name === 'city') {   // the 30 cities, with how many reps each has
    const d = await getJson('league/league.json'), n = {};
    ((d && d.cities) || []).forEach((c) => { n[c.city] = c.n; });
    list = LEAGUE_CITIES.filter((c) => !typed || (c[1] + ' ' + c[0] + ' ' + c[2]).toLowerCase().indexOf(typed) >= 0)
      .map((c) => ({ name: c[1] + (n[c[0]] ? ' · ' + n[c[0]] + ' rep' + (n[c[0]] === 1 ? '' : 's') : ' · open'), value: c[0] }));
    if (!typed || 'waiting list free agent any'.indexOf(typed) >= 0) list.unshift({ name: '🎲 Waiting list: put my club where it\'s needed', value: 'Waiting list' });
    return list.slice(0, 25);
  }
  if (['signup', 'withdraw', 'autosignup', 'myclubs', 'squad', 'league'].indexOf(i.data.name) >= 0) {   // your own clubs
    const user = (i.member && i.member.user) || i.user || {};
    (await myClubs(env, user.id)).forEach((c) => list.push({ name: c.name + ' · ' + c.id + (c.stars !== '' && c.stars != null ? ' · ' + c.stars + '★' : ''), value: String(c.id) }));
    if (/^\d{2,9}$/.test(typed) && !list.some((c) => c.value === typed)) list.unshift({ name: 'Club ID ' + typed, value: typed });
    if (typed) list = list.filter((c) => c.name.toLowerCase().indexOf(typed) >= 0 || c.value === typed);
    return list.slice(0, 25).map((c) => ({ name: cut(c.name), value: cut(c.value) }));
  }
  if (i.data.name === 'fan') {   // schools, best match first
    const t = typed;
    list = SCHOOLS.filter((x) => !t || x.toLowerCase().indexOf(t) >= 0).sort((a, b) => (b.toLowerCase().indexOf(t) === 0) - (a.toLowerCase().indexOf(t) === 0)).map((x) => ({ name: x, value: x }));
    if (t && !list.length) list.push({ name: focus.value + ' (as typed)', value: String(focus.value).slice(0, 40) });
    return list.slice(0, 25);
  }
  const D = await board();
  if (i.data.name === 'charge') {
    if (D.ace) list.push({ name: '♠ THE ACE: ' + D.ace.name + ' (title shot)', value: 'ace' });
    (D.ladder || []).forEach((p) => p.opt && list.push({ name: p.opt, value: p.opt }));
    if (D.farm) { if (D.farm.ace) list.push({ name: '🌱 🐕 THE FARM DOG: ' + D.farm.ace.name, value: 'farmdog' }); (D.farm.ladder || []).forEach((p) => p.opt && list.push({ name: p.opt, value: p.opt })); }
  } else if (i.data.name === 'bet') {
    (D.betOpts || []).forEach((l) => list.push({ name: l, value: l }));
  }
  if (typed) list = list.filter((c) => c.name.toLowerCase().indexOf(typed) >= 0);
  return list.slice(0, 25).map((c) => ({ name: cut(c.name), value: cut(c.value) }));
}

// Keeps the server's slash commands in step with COMMANDS: on each cron tick it compares names and descriptions,
// and re-adds the whole set only when something changed (so a new command shows up without a /register visit).
async function syncCommands(env, report) {
  try {
    const url = `${API}/applications/${env.APP_ID}/guilds/${env.GUILD_ID}/commands`, H = { Authorization: 'Bot ' + env.BOT_TOKEN };
    const r = await fetch(url, { headers: H }); if (!r.ok) return report ? '❌ Discord said ' + r.status + ' reading the commands' : '';
    // Compare everything that matters (options, choices, limits), so changing just a choice (like /gang do:Go) syncs too.
    const opt = (o) => [o.name, o.type, o.description, !!o.required, !!o.autocomplete, o.min_value == null ? '' : o.min_value, o.max_value == null ? '' : o.max_value, o.max_length == null ? '' : o.max_length,
      (o.choices || []).map((c) => c.name + '=' + c.value).join(','), (o.options || []).map(opt).join(';')].join('~');
    const sig = (L) => L.map((c) => c.name + '|' + c.description + '|' + (c.options || []).map(opt).join(';')).sort().join('\n');
    if (sig(await r.json()) === sig(COMMANDS)) return report ? '✅ Already in step: /' + COMMANDS.map((c) => c.name).join(' /') : '';
    const p = await fetch(url, { method: 'PUT', headers: Object.assign({ 'content-type': 'application/json' }, H), body: JSON.stringify(COMMANDS) });
    return report ? (p.ok ? '✅ Updated: /' + COMMANDS.map((c) => c.name).join(' /') : '❌ Discord said ' + p.status + ': ' + (await p.text()).slice(0, 300)) : '';
  } catch (e) { return report ? '❌ ' + (e && e.message || e) : ''; }
}

async function register(env, key) {
  if (!key || key !== env.SHARED_SECRET) return new Response('not allowed', { status: 403 });
  const r = await fetch(`${API}/applications/${env.APP_ID}/guilds/${env.GUILD_ID}/commands`, { method: 'PUT', headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN }, body: JSON.stringify(COMMANDS) });
  const t = await r.text();
  return new Response(r.ok ? '✅ ' + COMMANDS.length + ' slash commands added: /' + COMMANDS.map((c) => c.name).join(' /') : '❌ Discord said ' + r.status + ': ' + t.slice(0, 500), { status: r.ok ? 200 : 500, headers: { 'content-type': 'text/plain; charset=utf-8' } });
}

// ===================== 🏆 /bracket, 🏆 Hall of Fame, 🏦 Prize Vault =====================
async function getJson(path) {
  for (const u of [RAW + path + '?t=' + Math.floor(Date.now() / 60000), SITE + path]) {
    try { const r = await fetch(u, { cf: { cacheTtl: 30 } }); if (r.ok) return await r.json(); } catch (e) { }
  }
  return null;
}
const tsD = (ms) => (ms ? '<t:' + Math.floor(ms / 1000) + ':D>' : '');
const tsF = (ms) => (ms ? '<t:' + Math.floor(ms / 1000) + ':f>' : '');
const fmtName = (f) => ({ scramble: '⛳ two-man scramble', single: 'single elimination', double: 'double elimination' }[f] || f || '');
// 👤 Owner name · club ID instead of the SmallBall club name (Slip, Dec 8). A real first + last name shows the first name only.
const ownFirst = (s) => { const t = String(s || '').replace(/\s+/g, ' ').trim(); if (!t) return ''; const w = t.split(' '); return w.length >= 2 && w.length <= 4 && w.every((x) => /^\p{L}[\p{L}'’.-]*$/u.test(x)) && !/^(the|el|la|los|las|le|da|de|del|der|mr|mrs|ms|dr|big|lil|little|old|young|king|queen|sir|lord|captain|capt|coach|team|club|mister|uncle|aunt|papa|mama|doc)\.?$/i.test(w[0]) ? w[0] : t; };
const who = (c) => (!c ? 'TBA' : c.o ? '**' + ownFirst(c.o) + '**' + (c.id > 0 && c.id < 1e9 ? ' · ID [' + c.id + '](<https://play.smallball.com/#/team/' + c.id + '>)' : '') : '**' + c.n + '**');

// /bracket: the live bracket link; a list when more than one is running; the last champion when none is.
async function bracketReply(base) {
  const idx = await getJson('tournaments/index.json'), list = (idx && idx.list) || [];
  const on = list.filter((x) => x.status !== 'done').sort((a, b) => (a.start || 0) - (b.start || 0));
  const line = (x) => '🏆 **[' + x.name + '](<' + x.url + '>)** · ' + (x.status === 'live' ? '🔴 live now' : '📝 sign-ups open, close ' + tsF(x.signupClose)) +
    (x.clubs ? ' · ' + x.clubs + ' clubs' : '') + (x.status !== 'live' && x.form ? ' · [Sign up](<' + x.form + '>)' : '');
  let text;
  if (on.length === 1) text = line(on[0]);
  else if (on.length > 1) text = '**' + on.length + ' tournaments running:**\n' + on.map(line).join('\n');
  else {
    const last = list.filter((x) => x.status === 'done').sort((a, b) => (b.finished || 0) - (a.finished || 0))[0];
    text = 'No tournament is running right now.' + (last ? '\nLast one: **[' + last.name + '](<' + last.url + '>)**, won by ' + who(last.champ) + '.' : '');
  }
  if (!idx) text = '❌ Couldn\'t load the tournament list. Try the [Tournaments page](<' + SITE + 'tournaments/>).';
  await patch(base, text + '\n-# All tournaments: <' + SITE + 'tournaments/>');
}

// /challenges: every open Hill and Farm challenge, who's in it and a live Discord countdown (the clock ticks on its own).
// Clubs in a challenge can't be charged until it's settled.
async function challengesReply(base) {
  const H = await getJson('hill/board.json');
  if (!H) { await patch(base, '❌ Couldn\'t load the Hill. Try the [leaderboard](<' + SITE + 'hill/>).'); return; }
  const tsR = (ms) => '<t:' + Math.floor(ms / 1000) + ':R>';
  const block = (label, list, aceName) => {
    const L = (list || []).filter((c) => c.ch && c.df);
    if (!L.length) return '**' + label + '**: no challenges on. Everyone\'s free to charge.';
    return '**' + label + '** · ' + L.length + ' on\n' + L.map((c) => {
      const tgt = Number(c.dfr) === 0 || c.df === aceName ? '♠ ' : (c.dfr != null ? '#' + c.dfr + ' ' : '');
      const done = /reported|airing/i.test(c.status || ''), dl = Date.parse(c.deadline);
      return '⚔️ ' + (c.chr != null ? '#' + c.chr + ' ' : '') + '**' + c.ch + '** → ' + tgt + '**' + c.df + '**' +
        (done ? ' · 📡 game played, result posts when it airs' + (/^\d+$/.test(String(c.game || '')) ? ' · 📺 [watch](<https://play.smallball.com/training?watch=' + c.game + '>)' : '') : isFinite(dl) ? ' · ⏱ play by ' + tsR(dl) : '');
    }).join('\n');
  };
  const F = H.farm || {};
  const text = block('⛰️ Hold the Hill', H.charges, H.ace && H.ace.name) + '\n\n' + block('🌱 Farm Hill', F.charges, F.ace && F.ace.name) +
    '\n-# 🔒 Clubs listed here can\'t be charged until their challenge is settled · <' + SITE + 'hill/>';
  await patch(base, text);
}

function hofPanel(idx) {
  const list = (idx && idx.list) || [], done = list.filter((x) => x.status === 'done' && x.champ).sort((a, b) => (b.finished || 0) - (a.finished || 0));
  const on = list.filter((x) => x.status !== 'done');
  const titles = {}; done.forEach((x) => { const k = ownFirst(x.champ.o) || x.champ.n; titles[k] = (titles[k] || 0) + 1; });
  const most = Object.keys(titles).filter((k) => titles[k] > 1).sort((a, b) => titles[b] - titles[a]).slice(0, 5);
  const fields = done.slice(0, 18).map((x) => ({ name: '🏆 ' + x.name + ' · ' + new Date(x.finished).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/Denver' }),
    value: ('👑 ' + who(x.champ) + '\n🥈 ' + who(x.runner) + '\n' + [x.clubs ? x.clubs + ' clubs' : '', fmtName(x.fmt), '[bracket](<' + x.url + '>)'].filter(Boolean).join(' · ')).slice(0, 1024) }));
  if (most.length) fields.push({ name: '🔁 Most titles', value: most.map((k) => '**' + k + '** · ' + titles[k] + ' 🏆').join('\n') });
  if (on.length) fields.push({ name: '⛳ Playing now', value: on.map((x) => '[' + x.name + '](<' + x.url + '>) · ' + (x.status === 'live' ? '🔴 live' : '📝 sign-ups open')).join('\n').slice(0, 1024) });
  return { content: '', allowed_mentions: { parse: [] },
    embeds: [{ color: 0xC9A227, title: '🏆 SBTC Hall of Fame', url: SITE + 'tournaments/',
      description: done.length ? 'Every **SmallBall Tournament Central** champion, newest first. ' + done.length + ' title' + (done.length === 1 ? '' : 's') + ' and counting.' : 'No champions yet. The first name goes up here as soon as a final is won.',
      fields, footer: { text: 'Updates itself after every final · /bracket for the live one' }, timestamp: new Date().toISOString() }],
    components: [{ type: 1, components: [
      { type: 2, style: 5, label: 'All tournaments', emoji: { name: '📋' }, url: SITE + 'tournaments/' },
      { type: 2, style: 5, label: 'Prize Vault', emoji: { name: '🏦' }, url: SITE + 'vault/' }] }] };
}

function vaultPanel(v) {
  const t = (v && v.tickets) || [], tiers = {}, club = (v && v.club) || { id: 1552, name: 'SmallBall.club Prize Vault' };
  t.forEach((x) => { const k = x.tier || 2; (tiers[k] = tiers[k] || {})[x.label] = (tiers[k][x.label] || 0) + 1; });
  const place = { 1: '🥇 Tier 1 · 1st place', 2: '🥈 Tier 2 · 2nd place', 3: '🥉 Tier 3 · 3rd place and specials' };
  const fields = Object.keys(tiers).sort().map((k) => ({ name: place[k] || 'Tier ' + k,
    value: Object.keys(tiers[k]).sort((a, b) => tiers[k][b] - tiers[k][a]).map((l) => '• ' + l + (tiers[k][l] > 1 ? ' ×' + tiers[k][l] : '')).join('\n').slice(0, 1024) }));
  const by = {}; ((v && v.donors) || []).forEach((d) => { const k = d.name || d.team; by[k] = (by[k] || 0) + (d.n || 0); });   // one line per owner, all their clubs together
  const donors = Object.keys(by).sort((a, b) => by[b] - by[a]).slice(0, 8);
  if (donors.length) fields.push({ name: '🎁 Donors · thank you!', value: donors.map((k) => '**' + k + '** · ' + by[k] + ' 🎟️').join('\n').slice(0, 1024) });
  const given = ((v && v.given) || []).slice(0, 6);
  if (given.length) fields.push({ name: '📦 Recently paid out', value: given.map((g) => '• ' + g.label + ' → **' + (g.owner || g.team) + '**' + (g.out ? ' · ' + tsD(g.out) : '')).join('\n').slice(0, 1024) });
  return { content: '', allowed_mentions: { parse: [] },
    embeds: [{ color: 0x2E8B57, title: '🏦 The Prize Vault', url: SITE + 'vault/',
      description: '**' + t.length + ' ticket' + (t.length === 1 ? '' : 's') + '** waiting to be won. Tournament prizes come out of here, by tier: 1st place picks from Tier 1, 2nd from Tier 2, and so on.\n\n' +
        '**🎁 Donate a ticket:** open your trainer tray in SmallBall and gift any ticket to **' + club.name + '** (club `' + club.id + '`). It shows up here within the hour, with your name on it.',
      fields, footer: { text: 'Updates itself hourly' }, timestamp: new Date().toISOString() }],
    components: [{ type: 1, components: [
      { type: 2, style: 5, label: 'Prize Vault page', emoji: { name: '🏦' }, url: SITE + 'vault/' },
      { type: 2, style: 5, label: 'Hall of Fame', emoji: { name: '🏆' }, url: SITE + 'tournaments/' }] }] };
}

// Post a panel the first time (given a channel), then edit that same message on every refresh.
async function refreshPanels(env, ch) {
  const out = {};
  const jobs = [['hof', async () => hofPanel(await getJson('tournaments/index.json'))], ['vault', async () => vaultPanel(await getJson('vault/vault.json'))]];
  for (const [k, make] of jobs) {
    let saved = null; try { saved = env.CLUBS ? JSON.parse((await env.CLUBS.get('panel:' + k)) || 'null') : null; } catch (e) { }
    const newCh = /^\d{15,21}$/.test(String(ch[k] || '')) ? String(ch[k]) : null;
    if (!saved && !newCh) { out[k] = 'not set up'; continue; }
    const body = await make(), H = { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN };
    if (saved && (!newCh || newCh === saved.c)) {
      const r = await fetch(`${API}/channels/${saved.c}/messages/${saved.m}`, { method: 'PATCH', headers: H, body: JSON.stringify(body) });
      if (r.ok) { out[k] = 'updated'; continue; }
      if (r.status !== 404) { out[k] = 'Discord said ' + r.status + ': ' + (await r.text()).slice(0, 200); continue; }
    }
    const c = newCh || saved.c, r = await fetch(`${API}/channels/${c}/messages`, { method: 'POST', headers: H, body: JSON.stringify(body) });
    if (!r.ok) { out[k] = 'Discord said ' + r.status + ': ' + (await r.text()).slice(0, 200) + ' (give the bot View Channel, Send Messages and Embed Links there)'; continue; }
    const m = await r.json();
    if (env.CLUBS) await env.CLUBS.put('panel:' + k, JSON.stringify({ c, m: m.id }));
    out[k] = 'posted in ' + c;
  }
  return out;
}

// ── 🖼 Shared club logos ──────────────────────────────────────────────────────────────────────────────────────
// Club Kit users can share their club's logo. It goes live right away (every Club Kit shows it next to that club's
// name) and the bot posts it to LOGO_CHANNEL with a 🗑️ Remove button for mods. Remove puts back the club's previous
// logo, if it had one, so overwriting a rival's logo is undone in one tap.
// Needs: KV namespace binding LOGOS. LOGO_CHANNEL (a channel ID) is where the posts go; without it logos still work.
// Backup removal: https://<worker>/logos/remove?key=<SHARED_SECRET>&club=<club ID>
//   GET  /logos/index.json   { "<club id>": <version> } for every approved logo
//   GET  /logos/<club>.png   the approved logo (256×256 PNG), cached at Cloudflare's edge
//   POST /logos/submit       { club, name, image: "data:image/png;base64,…" } from the Club Kit → live + a post
const LOGO_CORS = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'content-type' };
// 🛡 Every uploaded file we serve back (logos, skins, emblems, pictures, videos) says "don't guess the type", so a browser
// only ever treats it as the picture or video it is, never as a page.
const NOSNIFF = { 'x-content-type-options': 'nosniff' };
const LOGO_MAX = 200 * 1024, LOGO_PER_HOUR = 6;
const LOGO_MOD_BITS = 0x8n | 0x20n | 0x2000n;   // Administrator, Manage Server or Manage Messages may approve

function isPng256(b) {
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 33 || sig.some((v, k) => b[k] !== v)) return false;
  const u32 = (o) => ((b[o] << 24) >>> 0) + (b[o + 1] << 16) + (b[o + 2] << 8) + b[o + 3];
  return u32(16) === 256 && u32(20) === 256;
}

async function logoRoute(req, env, ctx, url) {
  const p = url.pathname;
  const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...LOGO_CORS, 'content-type': 'application/json' } });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  if (!env.LOGOS) return out({ error: 'Shared logos are not set up yet.' }, 503);
  if (req.method === 'GET' && p === '/logos/index.json') {
    return new Response((await env.LOGOS.get('index')) || '{}', { headers: { ...LOGO_CORS, 'content-type': 'application/json', 'cache-control': 'public, max-age=300' } });
  }
  const m = /^\/logos\/(\d{1,12})\.png$/.exec(p);
  if (req.method === 'GET' && m) {
    const cache = typeof caches !== 'undefined' ? caches.default : null, hit = cache && (await cache.match(req));
    if (hit) return hit;
    const buf = await env.LOGOS.get('img:' + m[1], 'arrayBuffer');
    if (!buf) return new Response('no logo', { status: 404, headers: { ...LOGO_CORS, 'cache-control': 'public, max-age=300' } });
    const res = new Response(buf, { headers: { ...LOGO_CORS, ...NOSNIFF, 'content-type': 'image/png', 'cache-control': 'public, max-age=604800' } });
    if (cache) ctx.waitUntil(cache.put(req, res.clone()));
    return res;
  }
  if (req.method === 'POST' && p === '/logos/submit') {
    const o = await req.json().catch(() => ({}));
    const club = String(o.club || ''), name = String(o.name || '').replace(/[\r\n`*_~|<>@#[\]()]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60);
    if (!/^\d{1,12}$/.test(club)) return out({ error: 'Which club is this for?' }, 400);
    const b64 = String(o.image || '').replace(/^data:image\/png;base64,/, '');
    if (b64.length > LOGO_MAX * 1.4) return out({ error: 'That image is too big.' }, 413);
    let bytes; try { bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)); } catch (e) { return out({ error: 'That image could not be read.' }, 400); }
    if (bytes.length > LOGO_MAX) return out({ error: 'That image is too big.' }, 413);
    if (!isPng256(bytes)) return out({ error: 'Set the logo with the Club Kit first, then share it.' }, 400);
    const rk = 'rl:' + (req.headers.get('cf-connecting-ip') || 'unknown'), n = Number(await env.LOGOS.get(rk)) || 0;
    if (n >= LOGO_PER_HOUR) return out({ error: 'That\'s a lot of logos for one hour. Try again later.' }, 429);
    await env.LOGOS.put(rk, String(n + 1), { expirationTtl: 3600 });
    const at = Date.now(), idx = JSON.parse((await env.LOGOS.get('index')) || '{}'), had = idx[club];
    if (had) {   // keep the logo it replaces, so 🗑️ Remove can put it back
      const old = await env.LOGOS.get('img:' + club, 'arrayBuffer');
      if (old) await env.LOGOS.put('prev:' + club + ':' + at, old, { metadata: { v: had }, expirationTtl: 180 * 86400 });
    }
    await env.LOGOS.put('img:' + club, bytes.buffer);
    idx[club] = at; await env.LOGOS.put('index', JSON.stringify(idx));
    if (env.LOGO_CHANNEL && env.BOT_TOKEN) {
      const fd = new FormData();
      fd.append('payload_json', JSON.stringify({
        embeds: [{ title: `🖼 New logo: ${name || 'club ' + club} (${club})`, url: 'https://play.smallball.com/#/team/' + club, color: 0x22c55e,
          description: (had ? 'Replaced the logo this club had. ' : '') + 'Shared from the Club Kit and live now. If it doesn\'t belong, tap Remove' + (had ? ' to put the old one back.' : '.'),
          image: { url: 'attachment://logo.png' } }],
        components: [{ type: 1, components: [{ type: 2, style: 4, label: 'Remove', emoji: { name: '🗑️' }, custom_id: `logo_rm:${club}:${at}` }] }],
        attachments: [{ id: 0, filename: 'logo.png' }], allowed_mentions: { parse: [] } }));
      fd.append('files[0]', new Blob([bytes], { type: 'image/png' }), 'logo.png');
      ctx.waitUntil(fetch(`${API}/channels/${env.LOGO_CHANNEL}/messages`, { method: 'POST', headers: { Authorization: 'Bot ' + env.BOT_TOKEN }, body: fd }).catch(() => {}));
    }
    return out({ ok: true, at, live: true });
  }
  if (req.method === 'GET' && p === '/logos/remove') {
    if (!env.SHARED_SECRET || url.searchParams.get('key') !== env.SHARED_SECRET) return out({ error: 'not allowed' }, 403);
    const club = String(url.searchParams.get('club') || ''), idx = JSON.parse((await env.LOGOS.get('index')) || '{}');
    if (!idx[club]) return out({ ok: true, note: 'no logo for that club' });
    return out({ ok: true, result: await removeLogo(env, club, String(idx[club])) });
  }
  return out({ error: 'Not found' }, 404);
}

// Takes a club's logo down. If it replaced an older one, that older one comes back.
async function removeLogo(env, club, at) {
  const idx = JSON.parse((await env.LOGOS.get('index')) || '{}');
  if (String(idx[club]) !== String(at)) return 'gone';
  const prev = await env.LOGOS.getWithMetadata('prev:' + club + ':' + at, 'arrayBuffer');
  if (prev.value) {
    await env.LOGOS.put('img:' + club, prev.value);
    idx[club] = Number((prev.metadata || {}).v) || Date.now();
    await env.LOGOS.delete('prev:' + club + ':' + at);
  } else { delete idx[club]; await env.LOGOS.delete('img:' + club); }
  await env.LOGOS.put('index', JSON.stringify(idx));
  return prev.value ? 'restored' : 'removed';
}

// 🗑️ on a logo post. Only mods (Manage Messages or Admin); everyone else gets a private "mods only".
async function logoButton(i, env, id) {
  const say = (t) => json({ type: 4, data: { flags: EPHEMERAL, content: t } });
  let perms = 0n; try { perms = BigInt((i.member && i.member.permissions) || '0'); } catch (e) { perms = 0n; }
  if (!(perms & LOGO_MOD_BITS)) return say('Only mods can remove logos.');
  if (!env.LOGOS) return say('The LOGOS storage isn\'t connected to the bot yet.');
  const [act, club, at] = id.split(':');
  if (act !== 'logo_rm') return say('This button is from an older version. Nothing changed.');
  const u = (i.member && i.member.user) || {}, who = u.global_name || u.username || 'a mod';
  const e = ((i.message && i.message.embeds) || [])[0] || {};
  const r = await removeLogo(env, club, at);
  const line = r === 'restored' ? '🗑️ Removed by ' + who + '. The club\'s previous logo is back.' : r === 'removed' ? '🗑️ Removed by ' + who : 'Already replaced or removed.';
  return json({ type: 7, data: { embeds: [{ title: e.title, url: e.url, description: e.description, image: e.image ? { url: e.image.url } : undefined, color: 0x64748b, footer: { text: line } }], components: [] } });
}

// ── 🏟 Community skins ────────────────────────────────────────────────────────────────────────────────────────
// Anyone can share a stadium skin from the Skin Gallery page or the Skin Builder. It goes live right away. Players can
// ❤️ like a skin, and the Club Kit counts a use when someone picks one, so makers see their skins land.
//   GET  /skins/index.json   { tags: [...], skins: [{ id, park, name, by, w, h, at, likes, uses, featured, type, th, tags }] }
//   GET  /skins/<id>.jpg     the skin (or .png; same picture, whatever type was shared), cached at Cloudflare's edge
//   GET  /skins/<id>.th.jpg  its small thumbnail (rows with th: 1 have one)
//   POST /skins/submit       { park, name, by, image: "data:image/jpeg|png;base64,…", thumb?: "data:image/jpeg;base64,…",
//                              vintage?, era?, from?, tags: [...] }  → live (1–4 tags required). vintage = an old skin from back in the day
//   POST /skins/like         { id }   one like per player (by network address) per skin
//   POST /skins/use          { id } or { ids: [...] }   counted at most once a month per player per skin
//   POST /skins/tags         { id, tags: [...], key | token }   🏷 1–4 of SKIN_TAGS (mods, or the maker)
//   POST /skins/thumb        { id, thumb, key | token }   add a missing thumbnail (mods with the bot key, or the maker)
//   GET  /skins/remove?key=<SHARED_SECRET>&id=<id>     backup removal (the Gallery's ?mod mode uses this)
//   GET  /skins/rebuild?key=<SHARED_SECRET>            rebuild the list from the per-skin records (also runs hourly)
//   POST /skins/delete       { id, token }   the maker deletes their own skin. submit answers with a one-time token
//                            the sharer's browser keeps (sbx-skin-mine); only its SHA-256 is stored, under skin:own:<id>
// 🧱 Built to last (Dec 16, 2026 audit):
//   - Every skin has its own record, skin:row:<id> (the row rides in the key's metadata). That record is the truth; the
//     list skin:index is only a quick copy rebuilt from the records, so two changes at once can never lose a skin or
//     bring a deleted one back (the old way rewrote the whole list on every like and use).
//   - Likes and uses live in skin:stats for every skin (old rows keep the counts they had; the two add up).
//   - New pictures and thumbnails go to the R2 bucket (CLIPVIDS, under skins/) when it's bound; older ones stay in KV
//     (skin:img:<id>) and are read from there. KV is shared with logos and clans, so this keeps skins from filling it.
//   - Caps: SKIN_PER_HOUR and SKIN_PER_DAY per address, SKIN_ALL_DAY for the whole Gallery in one day.
const SKIN_SIZE = { 2: [800, 600], 3: [671, 561], 4: [700, 600], 5: [800, 600], 6: [800, 600], 7: [800, 600], 8: [800, 600],
  9: [800, 600], 10: [800, 450], 11: [714, 600], 12: [800, 600], 13: [800, 600] };
const SKIN_PARKS = { 2: 'League field', 3: 'Training field', 4: 'Homerun stadium', 5: 'World Park', 6: 'Monster Park', 7: 'BrickYard',
  8: "Alice's Park", 9: 'Field of Dreams', 10: 'Letterbox Park', 11: 'Jurassic Park', 12: 'Ocean Park', 13: 'Centennial Field' };
const SKIN_MAX = 1500 * 1024, SKIN_PER_HOUR = 4, SKIN_PER_DAY = 12, SKIN_ALL_DAY = 80, SKIN_THUMB_MAX = 80 * 1024;
// 🏷 Tags (Slip, Dec 16): every new share needs at least one, so players can pick skins by style (🔀 Rotate skins in the
// Club Kit, the Gallery's tag filter). Older skins get theirs from a mod or their maker (POST /skins/tags).
const SKIN_TAGS = ['modern', 'classic', 'vintage', 'retro', 'realistic', 'cartoon', 'pixel', 'night', 'holiday', 'fun', 'crazy', 'nature', 'space'];
const skinTagList = (v) => [...new Set((Array.isArray(v) ? v : String(v || '').split(',')).map((t) => String(t).trim().toLowerCase()).filter((t) => SKIN_TAGS.includes(t)))].slice(0, 4);
const skinKV = (env) => env.SKINS || env.LOGOS;
const skinR2 = (env) => env.CLIPVIDS || null;

// Width × height from a PNG or JPEG header (no decoding needed).
function imgSize(b) {
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) {
    const u32 = (o) => ((b[o] << 24) >>> 0) + (b[o + 1] << 16) + (b[o + 2] << 8) + b[o + 3];
    return { type: 'png', w: u32(16), h: u32(20) };
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    let o = 2;
    while (o + 9 < b.length) {
      if (b[o] !== 0xff) { o++; continue; }
      const m = b[o + 1], len = (b[o + 2] << 8) + b[o + 3];
      if ((m >= 0xc0 && m <= 0xc3) || (m >= 0xc5 && m <= 0xc7) || (m >= 0xc9 && m <= 0xcb) || (m >= 0xcd && m <= 0xcf))
        return { type: 'jpg', h: (b[o + 5] << 8) + b[o + 6], w: (b[o + 7] << 8) + b[o + 8] };
      o += 2 + len;
    }
  }
  return null;
}
async function skinWho(req) {   // a short, one-way tag for the player's network address (never stored as the address)
  const ip = req.headers.get('cf-connecting-ip') || 'unknown';
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('sbx-skins:' + ip));
  return [...new Uint8Array(h)].slice(0, 8).map((x) => x.toString(16).padStart(2, '0')).join('');
}
const skinClean = (s, n) => String(s || '').replace(/[\r\n`*_~|<>@#[\]()]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
async function skinHash(t) { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('sbx-skin-own:' + t)))].map((b) => b.toString(16).padStart(2, '0')).join(''); }
async function skinIndex(env) { try { return JSON.parse((await skinKV(env).get('skin:index')) || '[]'); } catch (e) { return []; } }
async function skinStats(env) { try { return JSON.parse((await skinKV(env).get('skin:stats')) || '{}') || {}; } catch (e) { return {}; } }
const skinB64 = (s, re) => { const b64 = String(s || '').replace(re, ''); return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)); };
// the parts of a row worth keeping (and small enough for a key's 1 KB of metadata)
const SKIN_ROW_KEYS = ['id', 'park', 'name', 'by', 'w', 'h', 'at', 'type', 'likes', 'uses', 'featured', 'vintage', 'era', 'from', 'th', 'r2', 'hidden', 'tags'];
function skinRowPack(r) {
  const o = {}; for (const k of SKIN_ROW_KEYS) if (r[k] !== undefined && r[k] !== '' && r[k] !== false && !(Array.isArray(r[k]) && !r[k].length)) o[k] = r[k];
  while (JSON.stringify(o).length > 1000 && o.name && o.name.length > 8) o.name = o.name.slice(0, -4);   // a key's metadata holds 1 KB
  return o;
}
async function skinRowPut(env, row) { await skinKV(env).put('skin:row:' + row.id, '1', { metadata: skinRowPack(row) }); }
async function skinRows(env) {   // every skin's own record, newest first
  const kv = skinKV(env), rows = []; let cursor;
  do { const l = await kv.list({ prefix: 'skin:row:', cursor }); for (const k of l.keys) if (k.metadata && k.metadata.id) rows.push(k.metadata); cursor = l.list_complete ? null : l.cursor; } while (cursor);
  return rows;
}
// Rebuild skin:index from the records. `put` / `drop` are this request's own change (a fresh write can take a minute to
// show up in a listing, so it's merged in by hand). The first run after Dec 16 copies the old list into records.
async function skinRebuild(env, put, drop) {
  const kv = skinKV(env);
  if (!(await kv.get('skin:migrated'))) {
    const old = await skinIndex(env);
    for (const r of old) if (r && r.id && r.id !== drop) await skinRowPut(env, r);
    await kv.put('skin:migrated', String(Date.now()));
    const have = await skinRows(env), ids = new Set(have.map((r) => r.id)), add = old.filter((r) => r && r.id && !ids.has(r.id));
    var rows = have.concat(add.map(skinRowPack));
  } else var rows = await skinRows(env);
  rows = rows.filter((r) => r.id !== drop && (!put || r.id !== put.id)); if (put) rows.push(skinRowPack(put));
  rows.sort((a, b) => (b.at || 0) - (a.at || 0));
  const txt = JSON.stringify(rows);
  if (txt !== (await kv.get('skin:index'))) await kv.put('skin:index', txt);
  return rows;
}
async function skinHeal(env) {   // hourly from the cron: puts back anything a clash of two changes dropped
  const kv = skinKV(env); if (!kv || (await kv.get('skin:healed'))) return;
  await kv.put('skin:healed', '1', { expirationTtl: 3600 });
  try { await skinRebuild(env); } catch (e) { /* next hour */ }
}
// pictures: R2 (skins/<id>, skins/<id>.th) for new ones, KV (skin:img:<id>, skin:th:<id>) for the older ones
async function skinFilePut(env, name, bytes, type) {
  const R2 = skinR2(env), ct = type === 'png' ? 'image/png' : 'image/jpeg';
  if (R2) { await R2.put('skins/' + name, bytes, { httpMetadata: { contentType: ct } }); return true; }
  await skinKV(env).put('skin:' + (name.endsWith('.th') ? 'th:' + name.slice(0, -3) : 'img:' + name), bytes.buffer || bytes, { metadata: { type } });
  return false;
}
async function skinFileGet(env, name) {
  const R2 = skinR2(env);
  if (R2) { const o = await R2.get('skins/' + name); if (o) return { body: await o.arrayBuffer(), type: (o.httpMetadata && o.httpMetadata.contentType) || 'image/jpeg' }; }
  const r = await skinKV(env).getWithMetadata('skin:' + (name.endsWith('.th') ? 'th:' + name.slice(0, -3) : 'img:' + name), { type: 'arrayBuffer', cacheTtl: 21600 });
  return r.value ? { body: r.value, type: (r.metadata && r.metadata.type) === 'png' ? 'image/png' : 'image/jpeg' } : null;
}
async function skinFileDel(env, id) {
  const R2 = skinR2(env), kv = skinKV(env);
  if (R2) { try { await R2.delete(['skins/' + id, 'skins/' + id + '.th']); } catch (e) { /* gone */ } }
  await kv.delete('skin:img:' + id); await kv.delete('skin:th:' + id);
}
// a thumbnail: a real JPEG, no more than 480 wide, small
function skinThumb(s) {
  let b; try { b = skinB64(s, /^data:image\/jpeg;base64,/); } catch (e) { return null; }
  const sz = imgSize(b);
  return sz && sz.type === 'jpg' && sz.w >= 80 && sz.w <= 480 && sz.h >= 40 && sz.h <= 360 && b.length <= SKIN_THUMB_MAX ? b : null;
}

async function skinRoute(req, env, ctx, url) {
  const p = url.pathname, kv = skinKV(env);
  const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...LOGO_CORS, 'content-type': 'application/json' } });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  if (!kv) return out({ error: 'Skin sharing is not set up yet.' }, 503);
  const boss = () => !!env.SHARED_SECRET && url.searchParams.get('key') === env.SHARED_SECRET;
  if (req.method === 'GET' && p === '/skins/index.json') {
    const [list, st] = await Promise.all([skinIndex(env), skinStats(env)]);
    const skins = list.filter((r) => !r.hidden).map((r) => { const s = st[r.id]; return s ? Object.assign({}, r, { likes: (r.likes || 0) + (s.likes || 0), uses: (r.uses || 0) + (s.uses || 0) }) : r; });
    return new Response(JSON.stringify({ updated: Date.now(), tags: SKIN_TAGS, skins }), { headers: { ...LOGO_CORS, 'content-type': 'application/json', 'cache-control': 'public, max-age=60' } });
  }
  const m = /^\/skins\/([a-z0-9-]{4,60})(\.th)?\.(jpg|png)$/.exec(p);
  if (req.method === 'GET' && m) {
    const cache = typeof caches !== 'undefined' ? caches.default : null, hit = cache && (await cache.match(req));
    if (hit) return hit;
    const f = await skinFileGet(env, m[1] + (m[2] || ''));
    if (!f) return new Response('no skin', { status: 404, headers: { ...LOGO_CORS, 'cache-control': 'public, max-age=60' } });
    const res = new Response(f.body, { headers: { ...LOGO_CORS, ...NOSNIFF, 'content-type': f.type, 'cache-control': 'public, max-age=604800' } });
    if (cache) ctx.waitUntil(cache.put(req, res.clone()));
    return res;
  }
  if (req.method === 'POST' && p === '/skins/submit') {
    const o = await req.json().catch(() => ({}));
    const park = Number(o.park), name = skinClean(o.name, 40), by = skinClean(o.by, 30);
    const vintage = !!o.vintage, era = vintage ? skinClean(o.era, 20) : '', from = vintage ? skinClean(o.from, 30) : '';
    if (!SKIN_SIZE[park]) return out({ error: 'Which park is this skin for?' }, 400);
    if (name.length < 2) return out({ error: 'Give your skin a name.' }, 400);
    if (by.length < 2) return out({ error: vintage ? 'Who made it back then? A name, club or clan (or "Unknown").' : 'Put your name (or club / clan) as the maker.' }, 400);
    const tags = skinTagList(o.tags); if (vintage && !tags.includes('vintage')) tags.unshift('vintage');
    if (!tags.length) return out({ error: 'Pick at least one tag (Modern, Classic, Fun…) so players can find your skin.' }, 400);
    const b64 = String(o.image || '').replace(/^data:image\/(jpeg|png);base64,/, '');
    if (b64.length > SKIN_MAX * 1.4) return out({ error: 'That picture is too big (1.5 MB at most). Save it as a JPG.' }, 413);
    let bytes; try { bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)); } catch (e) { return out({ error: 'That picture could not be read.' }, 400); }
    if (bytes.length > SKIN_MAX) return out({ error: 'That picture is too big (1.5 MB at most). Save it as a JPG.' }, 413);
    const sz = imgSize(bytes), [W, H] = SKIN_SIZE[park];
    if (!sz) return out({ error: 'Skins have to be a JPG or PNG picture.' }, 400);
    // 🖼 Full art (wide) skins: the game player's own shape (1160:730) at the park's height also fills the strips beside the park.
    const WW = Math.round(H * 1160 / 730), wideOk = WW > W + 8 && sz.w === WW && sz.h === H;
    if ((sz.w !== W || sz.h !== H) && !wideOk) return out({ error: `A ${SKIN_PARKS[park]} skin has to be exactly ${W}×${H}${WW > W + 8 ? ` (or ${WW}×${H} for a full art skin)` : ''}. This one is ${sz.w}×${sz.h}.` }, 400);
    const me = await skinWho(req), day = new Date().toISOString().slice(0, 10);
    const rk = 'skin:rl:' + me, dk = 'skin:rd:' + day + ':' + me, ak = 'skin:ad:' + day;
    const [n, nd, na] = (await Promise.all([kv.get(rk), kv.get(dk), kv.get(ak)])).map((v) => Number(v) || 0);
    if (n >= SKIN_PER_HOUR) return out({ error: 'That\'s a lot of skins for one hour. Try again later.' }, 429);
    if (nd >= SKIN_PER_DAY) return out({ error: `That's ${SKIN_PER_DAY} skins today, the most for one day. Come back tomorrow.` }, 429);
    if (na >= SKIN_ALL_DAY) return out({ error: 'The Gallery has taken all the skins it can for today. Try again tomorrow.' }, 429);
    await Promise.all([kv.put(rk, String(n + 1), { expirationTtl: 3600 }), kv.put(dk, String(nd + 1), { expirationTtl: 2 * 86400 }), kv.put(ak, String(na + 1), { expirationTtl: 2 * 86400 })]);
    const at = Date.now();
    const slug = (name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'skin').slice(0, 28);
    const id = 'c' + String(park).padStart(2, '0') + '-' + slug + '-' + at.toString(36).slice(-5);
    const r2 = await skinFilePut(env, id, bytes, sz.type);
    const th = o.thumb ? skinThumb(o.thumb) : null;
    if (th) await skinFilePut(env, id + '.th', th, 'jpg');
    const token = [...crypto.getRandomValues(new Uint8Array(18))].map((b) => b.toString(16).padStart(2, '0')).join('');
    await kv.put('skin:own:' + id, await skinHash(token));
    const row = { id, park, name, by, w: W, h: H, at, type: sz.type, likes: 0, uses: 0, featured: false, tags: tags.slice(0, 4) };
    if (vintage) Object.assign(row, { vintage: true, era, from });
    if (th) row.th = 1; if (r2) row.r2 = 1;
    await skinRowPut(env, row);
    await skinRebuild(env, row);
    const ch = env.SKIN_CHANNEL || env.LOGO_CHANNEL;
    if (ch && env.BOT_TOKEN) {
      const fd = new FormData(), file = 'skin.' + sz.type;
      fd.append('payload_json', JSON.stringify({
        embeds: [{ title: `${vintage ? '🕰 Vintage skin' : '🏟 New skin'}: ${name} (${SKIN_PARKS[park]})`, url: SITE + 'skins/?skin=' + id, color: vintage ? 0xb45309 : 0x22c55e,
          description: `By **${by}**${vintage ? (era ? ' · ' + era : '') + (from ? ' · shared by ' + from : '') : ''}. Shared to the Skin Gallery and live now.\n⭐ Feature puts it in the Featured row. If it doesn't belong (not original art, a real team's or sponsor's logo, not fit for the gallery), tap Remove.`,
          image: { url: 'attachment://' + file } }],
        components: [{ type: 1, components: [
          { type: 2, style: 3, label: 'Feature', emoji: { name: '⭐' }, custom_id: `skin_ft:${id}` },
          { type: 2, style: 4, label: 'Remove', emoji: { name: '🗑️' }, custom_id: `skin_rm:${id}` }] }],
        attachments: [{ id: 0, filename: file }], allowed_mentions: { parse: [] } }));
      fd.append('files[0]', new Blob([bytes], { type: sz.type === 'png' ? 'image/png' : 'image/jpeg' }), file);
      ctx.waitUntil(fetch(`${API}/channels/${ch}/messages`, { method: 'POST', headers: { Authorization: 'Bot ' + env.BOT_TOKEN }, body: fd }).catch(() => {}));
    }
    return out({ ok: true, id, live: true, token, url: SITE + 'skins/?skin=' + id });
  }
  if (req.method === 'POST' && (p === '/skins/like' || p === '/skins/use')) {
    const o = await req.json().catch(() => ({})), like = p === '/skins/like', f = like ? 'likes' : 'uses';
    const ids = [...new Set((Array.isArray(o.ids) && !like ? o.ids : [o.id]).map(String))].filter((x) => /^[a-z0-9-]{4,60}$/.test(x)).slice(0, 14);
    if (!ids.length) return out({ error: 'Which skin?' }, 400);
    const me = await skinWho(req), fresh = [];
    for (const id of ids) {
      const k = (like ? 'skin:lk:' : 'skin:us:') + id + ':' + me;
      if (await kv.get(k)) continue;
      await kv.put(k, '1', { expirationTtl: like ? 365 * 86400 : 30 * 86400 }); fresh.push(id);
    }
    if (!fresh.length) return out({ ok: true, again: true });
    // one count record for every skin (gallery and player-made); the skin list itself is never touched here
    const st = await skinStats(env);
    for (const id of fresh) { st[id] = st[id] || {}; st[id][f] = (st[id][f] || 0) + 1; }
    try { await kv.put('skin:stats', JSON.stringify(st)); } catch (e) { /* two at the same second: this count is skipped */ }
    return out({ ok: true, [f]: ids.length === 1 ? st[ids[0]][f] : undefined, counted: fresh.length });
  }
  if (req.method === 'GET' && p === '/skins/stats.json') {   // likes and uses for every skin (the gallery page adds them to its own)
    return new Response((await kv.get('skin:stats')) || '{}', { headers: { ...LOGO_CORS, 'content-type': 'application/json', 'cache-control': 'public, max-age=60' } });
  }
  if (req.method === 'POST' && p === '/skins/thumb') {   // 🖼 a missing thumbnail, from the Gallery's mod mode or the maker's browser
    const o = await req.json().catch(() => ({})), id = String(o.id || ''), tok = String(o.token || '');
    if (!/^[a-z0-9-]{4,60}$/.test(id)) return out({ error: 'Which skin?' }, 400);
    const mod = !!env.SHARED_SECRET && String(o.key || '') === env.SHARED_SECRET;
    if (!mod) { const want = /^[0-9a-f]{36}$/.test(tok) && (await kv.get('skin:own:' + id)); if (!want || want !== await skinHash(tok)) return out({ error: 'not allowed' }, 403); }
    const th = skinThumb(o.thumb); if (!th) return out({ error: 'That thumbnail isn\'t a small JPG.' }, 400);
    const row = (await skinIndex(env)).find((r) => r.id === id); if (!row) return out({ error: 'No such skin.' }, 404);
    await skinFilePut(env, id + '.th', th, 'jpg');
    const next = Object.assign({}, row, { th: 1 }); await skinRowPut(env, next); await skinRebuild(env, next);
    return out({ ok: true });
  }
  if (req.method === 'POST' && p === '/skins/tags') {   // 🏷 set a skin's tags: mods with the bot key, or the maker's browser
    const o = await req.json().catch(() => ({})), id = String(o.id || ''), tok = String(o.token || '');
    if (!/^[a-z0-9-]{4,60}$/.test(id)) return out({ error: 'Which skin?' }, 400);
    const mod = !!env.SHARED_SECRET && String(o.key || '') === env.SHARED_SECRET;
    if (!mod) { const want = /^[0-9a-f]{36}$/.test(tok) && (await kv.get('skin:own:' + id)); if (!want || want !== await skinHash(tok)) return out({ error: 'Only a mod or the browser that shared this skin can tag it.' }, 403); }
    const tags = skinTagList(o.tags); if (!tags.length) return out({ error: 'Pick at least one tag.' }, 400);
    const row = (await skinIndex(env)).find((r) => r.id === id); if (!row) return out({ error: 'No such skin.' }, 404);
    const next = Object.assign({}, row, { tags }); await skinRowPut(env, next); await skinRebuild(env, next);
    return out({ ok: true, tags });
  }
  if (req.method === 'POST' && p === '/skins/delete') {   // 🗑 Delete mine: only with the token handed back at share time
    const o = await req.json().catch(() => ({})), id = String(o.id || ''), tok = String(o.token || '');
    if (!/^[a-z0-9-]{4,60}$/.test(id) || !/^[0-9a-f]{36}$/.test(tok)) return out({ error: 'Which skin?' }, 400);
    const want = await kv.get('skin:own:' + id);
    if (!want || want !== await skinHash(tok)) return out({ error: 'Only the browser that shared this skin can delete it. Ask a mod.' }, 403);
    return out({ ok: true, result: await removeSkin(env, id) });
  }
  if (req.method === 'GET' && p === '/skins/remove') {
    if (!boss()) return out({ error: 'not allowed' }, 403);
    return out({ ok: true, result: await removeSkin(env, String(url.searchParams.get('id') || '')) });
  }
  if (req.method === 'GET' && p === '/skins/rebuild') {
    if (!boss()) return out({ error: 'not allowed' }, 403);
    const rows = await skinRebuild(env); return out({ ok: true, skins: rows.length, thumbs: rows.filter((r) => r.th).length, inR2: rows.filter((r) => r.r2).length });
  }
  return out({ error: 'Not found' }, 404);
}
async function removeSkin(env, id) {
  if (!/^[a-z0-9-]{4,60}$/.test(id)) return 'gone';
  const kv = skinKV(env), had = (await kv.get('skin:row:' + id)) !== null || (await skinIndex(env)).some((x) => x.id === id);
  if (!had) return 'gone';
  await kv.delete('skin:row:' + id); await skinRebuild(env, null, id); await skinFileDel(env, id); await kv.delete('skin:own:' + id);
  return 'removed';
}
// 🗑️ / ⭐ on a skin post. Mods only (Manage Messages, Manage Server or Admin).
async function skinButton(i, env, id) {
  const say = (t) => json({ type: 4, data: { flags: EPHEMERAL, content: t } });
  let perms = 0n; try { perms = BigInt((i.member && i.member.permissions) || '0'); } catch (e) { perms = 0n; }
  if (!(perms & LOGO_MOD_BITS)) return say('Only mods can do that.');
  if (!skinKV(env)) return say('Skin storage isn\'t connected to the bot yet.');
  const [act, sid] = id.split(':'), u = (i.member && i.member.user) || {}, name = u.global_name || u.username || 'a mod';
  const e = ((i.message && i.message.embeds) || [])[0] || {};
  const keep = (line, color, comps) => json({ type: 7, data: { embeds: [{ title: e.title, url: e.url, description: e.description, image: e.image ? { url: e.image.url } : undefined, color, footer: { text: line } }], components: comps } });
  if (act === 'skin_rm') {
    const r = await removeSkin(env, sid);
    return keep(r === 'removed' ? '🗑️ Removed by ' + name : 'Already removed.', 0x64748b, []);
  }
  if (act === 'skin_ft') {
    const s = (await skinIndex(env)).find((x) => x.id === sid);
    if (!s) return keep('Already removed.', 0x64748b, []);
    const next = Object.assign({}, s, { featured: !s.featured }); await skinRowPut(env, next); await skinRebuild(env, next);
    return keep(next.featured ? '⭐ Featured by ' + name : 'Unfeatured by ' + name, next.featured ? 0xf2c94c : 0x22c55e, [{ type: 1, components: [
      { type: 2, style: next.featured ? 2 : 3, label: next.featured ? 'Unfeature' : 'Feature', emoji: { name: '⭐' }, custom_id: `skin_ft:${sid}` },
      { type: 2, style: 4, label: 'Remove', emoji: { name: '🗑️' }, custom_id: `skin_rm:${sid}` }] }]);
  }
  return say('This button is from an older version. Nothing changed.');
}

// ── 🛡️ Clan HQ ────────────────────────────────────────────────────────────────────────────────────────────────
// The website's Clan HQ (docs/clans/) reads and writes clans here. Old clans from the 2003–06 days are pre-built as
// "heritage" spots anyone from the old crew can apply to claim. New clans apply too. A server admin approves in
// Discord (✅ Approve on the post) or on the HQ admin page; approving makes a leader key for the clan.
// Leaders sign in on /clans/edit/ with that key: edit the page, members and colors, upload an emblem, and make
// organizer keys for helpers. Keys are stored only as SHA-256 hashes.
// Storage: KV binding CLANS if there is one, otherwise the LOGOS namespace (keys start with "clan").
// CLAN_CHANNEL (a channel ID, plain text) gets the applications; without it they go to LOGO_CHANNEL, or only the admin page.
//   GET  /clans/index.json        every clan (summary)            GET /clans/<slug>.json  one clan
//   GET  /clans/<slug>.png        the clan's emblem (256×256)     POST /clans/apply        new clan or claim
//   POST /clans/check {slug,key}  sign in                         POST /clans/edit         save the page
//   POST /clans/keys              organizer keys                  POST /clans/admin        admin (SHARED_SECRET)
//   POST /clans/invite            make / change / turn off the invite code (leaders)
//   POST /clans/join · sync · leave   from the Club Kit (invite code + the owner's own clubs)   GET /clans/owners.json
//   POST /clans/me   My Clan on the website (member token from the kit)   POST /clans/feedback   Clan HQ feedback
// ✉️ Email codes (Slip, Dec 17): the pages get a 6-digit code through /league/web with city 'clan:' (Tournament Central sends
// it from alerts@smallball.club) and come back with { email, k }. We check k ourselves (clanMail) and keep only a hash of the
// address (eh, never the address itself). An email can: join a clan without the kit (/clans/join with email + k, owner number
// typed: counts as ✓ Verified, like the kit (Slip, Dec 17)), open My Clan on any device (/clans/me), and sign a leader or organizer
// in instead of the key (/clans/check · edit · keys · invite). Apply/claim forms can carry a checked email; the approved
// leader's key and roster row then know it. KV 'clanem' = { email hash: clan slug } for My Clan sign-in.
const CLAN_ADMIN_BITS = 0x8n | 0x20n;   // Administrator or Manage Server may approve clans
const CLAN_RANKS = ['Leader', 'Co-leader', 'Captain', 'Member', 'Recruit'];
const CLAN_SITE = SITE + 'clans/';
const CLAN_SEED = [
  { tag: 'XsT', name: 'XsT', status: 'open', since: '2004', c1: '#0b0b0b', c2: '#d4af37', featured: 'Clan of choice', motto: 'The clan of choice.',
    about: 'One of the original SmallBall clans, back from the forum days. What XsT stands for stays in the clubhouse.',
    leader: { name: 'Slip', owner: '3249' }, members: [{ name: 'Slip', owner: '3249', rank: 'Leader', clubs: [{ id: '1008', name: 'Teton Sliders' }] }],
    history: [{ when: 'Nov 2004', text: 'The Mayberry Bijou Sluggers of XsT win the Season 104 Official Round Robin Tournament.' },
      { when: 'Feb 2006', text: 'Double Trouble by XsT: a weekly two-man tournament series.' },
      { when: 'Apr 2006', text: 'The XsT community team wins PL1 (First League) on a tiebreaker.' },
      { when: 'Dec 2026', text: 'XsT reopens on Clan HQ.' }] },
  { tag: 'No-LiMiT-', name: 'No-LiMiT-', since: '2004', c1: '#7f1d1d', c2: '#f87171', about: 'A forum-era clan that recruited out of OSBC, the Official SmallBall Chat. 37 clubs from 27 owners carried the No-LiMiT- tag, retired 2003–2018.',
    history: [{ when: '2004', text: 'Recruiting in OSBC; one member later said the recruiter was the reason he joined.' }, { when: 'Dec 2005', text: 'Answers the call in the clan wars thread.' }] },
  { tag: 'SBD', name: 'SB Devils', since: '2003', c1: '#991b1b', c2: '#fbbf24', about: 'The biggest clan SmallBall has seen: 133 clubs have carried the (SBD) tag since 2003, from 48 owners. They built Devil\'s World, Devil\'s Yard and more classic parks. martin still has two (SBD) clubs awake.',
    history: [{ when: '2003', text: 'The first (SBD) clubs.' }, { when: '2019', text: 'The last big wave of (SBD) clubs retires.' }] },
  { tag: 'AcA', name: 'AcA', since: '2003', c1: '#1e3a8a', c2: '#93c5fd', about: 'A forum-era clan: 57 clubs have carried the (AcA) tag since 2003, from 24 owners. quill and SteveCA still have four (AcA) clubs awake.',
    history: [{ when: '2003', text: 'The first (AcA) clubs.' }, { when: 'Dec 2005', text: 'Answers the call in the clan wars thread.' }] },
  { tag: ')TUS(', name: 'The Usual Suspects', since: '2005', c1: '#14532d', c2: '#86efac', about: 'The Usual Suspects wrote their tag in reversed brackets, )TUS( or }TUS{. 29 clubs have carried it. Ryan\'s The Usual Suspects TUS is the one still awake; Bird ran the most. Members built classic stadium skins still in the Skin Gallery.',
    history: [{ when: 'Dec 2005', text: 'LXXVII 77 of )TUS( asks if there will ever be another clan wars.' }] },
  { tag: 'PvT', name: 'PvT', since: '', c1: '#3f3f46', c2: '#d4d4d8', about: 'A classic-era clan: 191 clubs have carried the PvT tag. Dormant today. PvT parks are in the Skin Gallery.', history: [] },
  { tag: 'JBO', name: 'JBO', since: '2008', c1: '#0f766e', c2: '#99f6e4', about: '49 clubs have carried the *JBO* tag since 2008, from 20 owners. nayrsenyah18 and stubs still have *JBO* clubs awake.',
    history: [{ when: '2008', text: 'The first *JBO* clubs.' }, { when: '2014', text: 'The last retired *JBO* club.' }] },
  { tag: 'RIP', name: 'RIP', since: '2003', c1: '#1f2937', c2: '#e5e7eb', about: '13 clubs have carried the (RIP) tag since 2003, from 4 owners. Ripper still has five (RIP) clubs awake.', history: [{ when: '2003', text: 'The first (RIP) clubs.' }] },
  { tag: 'TsT', name: 'TsT', since: '', c1: '#581c87', c2: '#e9d5ff', about: 'A clan tag still on two awake clubs today.', history: [] },
  { tag: 'SBS', name: 'SmallBall Syndicate', was: 'TkO', since: '2003', motto: 'Formerly TkO', c1: '#5b1a5e', c2: '#e3b341', style: 'pinstripe', about: "The SmallBall Syndicate, formerly TkO. Jwizz has played SmallBall since March 2003, and TkO was his clan: 9 clubs from 6 owners carried the TkO tag, from Larry's Larsiny Family and GiffyLube's 12 Zany Men to Jim's 10★ East Side Dog Pound, JTTHEBRICk's Spittin TkO Fire and GCool's Constructive Criticism. By 2015 every TkO club had retired except Jwizz's own two, iMMORTAL HOSTiLiANS and DrugLxrds, which still wear -TkO-.\n\nFor SmallBall's relaunch, Jwizz renamed the clan the SmallBall Syndicate, tag SBS. Same clan, new name: the old TkO clubs are part of its history, and his new clubs carry - SBS -.",
    history: [{ when: "2003", text: "Jwizz joins SmallBall (March 7). His iMMORTAL HOSTiLiANS and DrugLxrds carry the -TkO- tag." }, { when: "2000s", text: "TkO grows to 9 clubs from 6 owners: Jwizz, Larry, GiffyLube, Jim, JTTHEBRICk and GCool." }, { when: "2008", text: "Jim founds East Side Dog Pound ~TkO~, which reaches 10★, the clan's top club." }, { when: "2013–2015", text: "The other TkO clubs retire. Jwizz's two stay on SmallBall." }, { when: "Nov 2026", text: "Back after the relaunch, the Immortal Hostilians win two straight 2–1 games in the Black Friday Brawl, and Jwizz cashes a 775 Brawl Bucks bounty on Hold the Hill." }, { when: "Dec 2026", text: "TkO becomes the SmallBall Syndicate [SBS]. Dorchester Sluggers - SBS - is the first club with the new tag." }] },
  { tag: 'DaM', name: 'DaM', since: '2005', c1: '#164e63', c2: '#a5f3fc', about: 'iSo\'s clan. iSo (DaM) posted in the 2005 clan wars thread, kept the loader alive in the 2021 Discord and is back hunting genetic gems in 2026. One DaM club is still awake.', history: [] },
  { tag: 'THC', name: 'THC', since: '', c1: '#14532d', c2: '#bbf7d0', about: 'A classic-era clan. Dormant today: no THC clubs are awake.', history: [] },
  { tag: 'KSI', name: 'KSI', since: '', c1: '#312e81', c2: '#a5b4fc', about: 'A classic-era clan. Built the KSI Dome and KSI parks in the Skin Gallery.', history: [] },
  { tag: "aSi", name: "aSi", since: '', c1: "#1e3a8a", c2: "#fde68a", about: "Found by searching every club name on SmallBall: 60 clubs from 31 owners carried the aSi tag. Retired clubs date from 2005\u20132017. Dormant today.", history: [] },
  { tag: "aSBa", name: "aSBa", since: '', c1: "#7c2d12", c2: "#fed7aa", about: "Found by searching every club name on SmallBall: 44 clubs from 31 owners carried the aSBa tag. Retired clubs date from 2005\u20132011. Dormant today.", history: [] },
  { tag: "CoC", name: "CoC", since: '', c1: "#065f46", c2: "#a7f3d0", about: "Found by searching every club name on SmallBall: 32 clubs from 20 owners carried the CoC tag. Retired clubs date from 2002\u20132006. 6 still on SmallBall. Some XsT clubs also carried (CoC).", history: [] },
  { tag: "ASC", name: "ASC", since: '', c1: "#1f2937", c2: "#93c5fd", about: "Found by searching every club name on SmallBall: 16 clubs from 14 owners carried the ASC tag. Retired clubs date from 2005\u20132012. Dormant today.", history: [] },
  { tag: "SaM", name: "SaM", since: '', c1: "#4c1d95", c2: "#ddd6fe", about: "Found by searching every club name on SmallBall: 12 clubs from 11 owners carried the SaM tag. Retired clubs date from 2004\u20132006. 1 still on SmallBall.", history: [] },
  { tag: "UcA", name: "UcA", since: '', c1: "#831843", c2: "#fbcfe8", about: "Found by searching every club name on SmallBall: 20 clubs from 11 owners carried the UcA tag. Retired clubs date from 2006\u20132016. Dormant today.", history: [] },
  { tag: "PVTM", name: "PVTM", since: '', c1: "#27272a", c2: "#e4e4e7", about: "Found by searching every club name on SmallBall: 13 clubs from 9 owners carried the PVTM tag. Retired clubs date from 2003\u20132018. Dormant today. A cousin of PvT.", history: [] },
  { tag: "BYSB", name: "BYSB", since: '', c1: "#14532d", c2: "#fef08a", about: "Found by searching every club name on SmallBall: 9 clubs from 7 owners carried the BYSB tag. Retired clubs date from 2005\u20132006. Dormant today.", history: [] },
  { tag: "DnDaM", name: "DnDaM", since: '', c1: "#164e63", c2: "#67e8f9", about: "Found by searching every club name on SmallBall: 13 clubs from 6 owners carried the DnDaM tag. Retired clubs date from 2003. Dormant today. A cousin of DaM: its tag sits beside DaM in a few names.", history: [] },
  { tag: "KD", name: "KD", since: '', c1: "#7f1d1d", c2: "#fca5a5", about: "Found by searching every club name on SmallBall: 6 clubs from 6 owners carried the KD tag. Retired clubs date from 2005\u20132013. Dormant today.", history: [] },
  { tag: "AoA", name: "AoA", since: '', c1: "#3f6212", c2: "#d9f99d", about: "Found by searching every club name on SmallBall: 8 clubs from 6 owners carried the AoA tag. Retired clubs date from 2005\u20132007. Dormant today.", history: [] },
  { tag: "DtW", name: "DtW", since: '', c1: "#18181b", c2: "#f87171", about: "Found by searching every club name on SmallBall: 6 clubs from 5 owners carried the DtW tag. Retired clubs date from 2009\u20132015. Dormant today. One member called his club the \"FadedSamuraiClan\".", history: [] },
  { tag: "MOB", name: "MOB", since: '', c1: "#111827", c2: "#d1d5db", about: "Found by searching every club name on SmallBall: 7 clubs from 5 owners carried the MOB tag. Retired clubs date from 2004\u20132008. Dormant today. Likely the Chicago Mob: MarketWizard of the Chicago Mob chased First League titles in 2004.", history: [] },
  { tag: "DmI", name: "DmI", since: '', c1: "#581c87", c2: "#f0abfc", about: "Found by searching every club name on SmallBall: 5 clubs from 5 owners carried the DmI tag. Retired clubs date from 2003\u20132004. Dormant today.", history: [] },
  { tag: "WnL", name: "WnL", since: '', c1: "#0c4a6e", c2: "#bae6fd", about: "Found by searching every club name on SmallBall: 7 clubs from 5 owners carried the WnL tag. Retired clubs date from 2005\u20132018. Dormant today.", history: [] },
  { tag: "TsP", name: "TsP", since: '', c1: "#713f12", c2: "#fde047", about: "Found by searching every club name on SmallBall: 5 clubs from 5 owners carried the TsP tag. Retired clubs date from 2006\u20132010. Dormant today.", history: [] },
  { tag: "GsM", name: "GsM", since: '', c1: "#134e4a", c2: "#5eead4", about: "Found by searching every club name on SmallBall: 7 clubs from 5 owners carried the GsM tag. Retired clubs date from 2007\u20132013. Dormant today.", history: [] },
  { tag: "SHG", name: "SHG", since: '', c1: "#1e1b4b", c2: "#c7d2fe", about: "Found by searching every club name on SmallBall: 6 clubs from 5 owners carried the SHG tag. Retired clubs date from 2008. Dormant today.", history: [] },
  { tag: "JMM", name: "JMM", since: '', c1: "#7c2d12", c2: "#fdba74", about: "Found by searching every club name on SmallBall: 6 clubs from 4 owners carried the JMM tag. Retired clubs date from 2003\u20132004. Dormant today.", history: [] },
  { tag: "KCMB", name: "KCMB", since: '', c1: "#0f172a", c2: "#7dd3fc", about: "Found by searching every club name on SmallBall: 4 clubs from 4 owners carried the KCMB tag. Retired clubs date from 2003. Dormant today.", history: [] },
  { tag: "StL", name: "StL", since: '', c1: "#7f1d1d", c2: "#fde68a", about: "One of the last four clans still standing on the old Official SmallBall Clan List, with SBD, TkO and XsT. Five members on that list: Blackwell2010, cardinalsfan, cardinalsfre, redbirds33 and StLCardsNblues.", history: [{ when: "About 2012", text: "On the Official SmallBall Clan List with five members. Taking members? Please inquire." }] },
  { tag: "CtD", name: "CtD", since: '', c1: "#1e3a8a", c2: "#bfdbfe", about: "A forum-era clan, named under Clans of the Past on the old Official SmallBall Clan List. Were you in CtD? Claim the spot and tell its story.", history: [{ when: "About 2012", text: "Listed under Clans of the Past on the Official SmallBall Clan List." }] },
  { tag: "gSg", name: "gSg", since: '', c1: "#14532d", c2: "#d9f99d", about: "A forum-era clan, named under Clans of the Past on the old Official SmallBall Clan List. The club Toledo Tigers .gSg. still carries the tag. Were you in gSg? Claim the spot and tell its story.", history: [{ when: "About 2012", text: "Listed under Clans of the Past on the Official SmallBall Clan List." }] },
  { tag: "SBCA", name: "SBCA", since: '', c1: "#4c1d95", c2: "#fbcfe8", about: "A forum-era clan, named under Clans of the Past on the old Official SmallBall Clan List. Were you in SBCA? Claim the spot and tell its story.", history: [{ when: "About 2012", text: "Listed under Clans of the Past on the Official SmallBall Clan List." }] },
  { tag: "SeS", name: "SeS", since: '', c1: "#0c4a6e", c2: "#fed7aa", about: "A forum-era clan, named under Clans of the Past on the old Official SmallBall Clan List. Were you in SeS? Claim the spot and tell its story.", history: [{ when: "About 2012", text: "Listed under Clans of the Past on the Official SmallBall Clan List." }] },
];
const clanKV = (env) => env.CLANS || env.LOGOS;

// 🔴 SBSN live alert. Slip presses 🔴 Tell the Club Kits on the private kit's Producer Desk; every Club Kit reads
// GET /live every couple of minutes and shows its red LIVE link and one pop-up per show. Stored in the clan KV
// (key "sbsnlive"). A switch-on lasts 8 hours at most, so a forgotten one runs out by itself.
//   GET  /live                          { live: true|false|null, id, title, at }   (null = nobody has pressed anything lately)
//   POST /live  { key: SHARED_SECRET, do: 'on'|'off', title }
// 📡 Twitch check (Dec 10, Slip: "Mobile twitch alert seems to come up when twitch is actually off and not
// broadcasting"). The switch only says On Air is on the air somewhere (or was, up to 8 h ago), not that Twitch is
// broadcasting. So GET /live also asks Twitch itself whether the SBSN channel is live (no key needed: Twitch's public
// web lookup, with the channel's live preview picture as a backup), at most once a minute per bot copy. If Twitch says
// the channel is off, GET answers live: false whatever the switch says, so no Club Kit (computer, phone, iPad) and no
// SmallBall.Club page pops up "SBSN is live" over a dark channel. If Twitch can't be reached, the switch decides as before.
// `tw` in the answer: true = Twitch says live, false = off, null = couldn't tell.
const SBSN_TW_LOGIN = 'smallballsportsnetwork';
let TWL = { at: 0, v: null };
async function twitchLive() {
  if (Date.now() - TWL.at < 60000) return TWL.v;
  let v = null;
  try {
    const r = await fetch('https://gql.twitch.tv/gql', { method: 'POST', headers: { 'Client-Id': 'kimne78kx3ncx6brgo4mv6wki5h1ko', 'content-type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify({ query: 'query{user(login:"' + SBSN_TW_LOGIN + '"){id stream{id type}}}' }), signal: AbortSignal.timeout(4000) });
    const j = r.ok ? await r.json() : null, u = j && j.data && j.data.user;
    if (u && 'stream' in u) v = !!(u.stream && u.stream.id && (!u.stream.type || u.stream.type === 'live'));
  } catch (e) { v = null; }
  if (v === null) {   // backup: the live preview picture is there only while live; off air it redirects to a 404 picture
    try {
      const r = await fetch('https://static-cdn.jtvnw.net/previews-ttv/live_user_' + SBSN_TW_LOGIN + '-80x45.jpg?t=' + Math.floor(Date.now() / 60000), { redirect: 'manual', signal: AbortSignal.timeout(4000) });
      if (r.status === 200) v = true; else if (r.status >= 300 && r.status < 400) v = /404_preview/.test(r.headers.get('location') || '') ? false : null;
    } catch (e) { v = null; }
  }
  TWL = { at: Date.now(), v };
  return v;
}
// 🎙 The voice library (Dec 21, 2026; Slip: "A shared player name database and memory"). The private kit records each piece
// of a SmallBall Tonight line once (ElevenLabs, paid by the character) and keeps it here, so every one of Slip's computers
// plays the same recording instead of paying again. Also the names library: every club, owner and event name the crew has
// said, with how often. Private: every call needs the admin key, and nothing here has a public address.
//   POST /voices { key, do: 'get', k }          k = SHA-256 (hex) of voice + model + words → { ok, b64 | null }
//   POST /voices { key, do: 'put', k, b64 }     an MP3 up to 1 MB (R2 CLIPVIDS, voices/<k>.mp3)
//   POST /voices { key, do: 'names', names }    { name: times } merged in (KV voicenames, the 2,000 most used) → { ok, names }
const VOICE_MAX = 1024 * 1024, VOICE_NAMES = 2000;
async function voicesRoute(req, env) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: H });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  if (req.method !== 'POST') return out({ error: 'POST only.' }, 405);
  if (Number(req.headers.get('content-length') || 0) > VOICE_MAX * 1.5) return out({ error: 'Too big.' }, 413);
  const o = (await req.json().catch(() => null)) || {};
  if (!env.SHARED_SECRET || o.key !== env.SHARED_SECRET) { await clanLimit(env, req, 'voices', 20); return out({ error: 'Wrong admin key.' }, 403); }
  if (o.do === 'names') {
    const kv = clanKV(env); if (!kv) return out({ error: 'No storage.' }, 503);
    const had = (await kv.get('voicenames', 'json').catch(() => null)) || {}, all = new Map(Object.entries(had)); let ch = false;
    for (const [n0, c0] of Object.entries(o.names && typeof o.names === 'object' ? o.names : {}).slice(0, VOICE_NAMES)) {
      const n = String(n0).replace(/[<>\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60), c = Math.max(1, Math.min(1e6, Math.round(Number(c0)) || 1));
      if (n.length > 1 && c > (all.get(n) || 0)) { all.set(n, c); ch = true; }
    }
    const names = Object.fromEntries([...all].sort((a, b) => b[1] - a[1]).slice(0, VOICE_NAMES));
    if (ch) await kv.put('voicenames', JSON.stringify(names));
    return out({ ok: true, names });
  }
  const R2 = env.CLIPVIDS, k = String(o.k || ''); if (!R2) return out({ error: 'No storage.' }, 503);
  if (!/^[0-9a-f]{64}$/.test(k)) return out({ error: 'Bad key.' }, 400);
  if (o.do === 'get') {
    const f = await R2.get('voices/' + k + '.mp3'); if (!f) return out({ ok: true, b64: null });
    const b = new Uint8Array(await f.arrayBuffer()); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
    return out({ ok: true, b64: btoa(s) });
  }
  if (o.do === 'put') {
    let b; try { b = Uint8Array.from(atob(String(o.b64 || '')), (c) => c.charCodeAt(0)); } catch (e) { return out({ error: 'Bad sound.' }, 400); }
    const mp3 = (b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0);
    if (!mp3 || b.length < 200 || b.length > VOICE_MAX) return out({ error: 'Send an MP3 under 1 MB.' }, 415);
    await R2.put('voices/' + k + '.mp3', b, { httpMetadata: { contentType: 'audio/mpeg' } });
    return out({ ok: true });
  }
  return out({ error: 'Nothing to do.' }, 400);
}
// ✨ SmallBall Tonight line writer (Dec 11, 2026; Slip picked Claude Opus 5.5). The private kit's On Air tab sends a card's
// facts (or the whole show) with the admin key; Claude writes the crew's lines in their voices. The Claude key is a Worker
// secret (ANTHROPIC_API_KEY) and never leaves Cloudflare. At most TN_AI_DAY calls a day (UTC). Lines come back to the
// show builder held for Slip's ✓ OK before they can air.
const TN_AI_DAY = 300, TN_AI_WHO = ['rex', 'dez', 'nico', 'hoss', 'ann', 'sadie', 'earl', 'rusty', 'chet'];
const tnWho = (w) => w === 'doc' ? 'dez' : TN_AI_WHO.includes(w) ? w : '';   // Doc Pemberton left the show on Dec 21, 2026; his saved lines are Dez's now
const TN_AI_SYS = `You write spoken lines for "SmallBall Tonight", a nightly highlights show about SmallBall, an online baseball management game where players own and manage clubs. The show is presented by SmallBall.club and streams on SBSN (Twitch). Every line is read aloud by a text-to-speech voice.

The booth:
- rex: Rex Calloway, the host. Smooth, warm, quick; sets up each segment and hands off. A proud Canadian from Moose Jaw, all Team Canada, with a maple leaf pin and a Tim Hortons coffee. In about one line in four, let it show: an "eh", "aboot" for "about", a polite "sorry", or Hoss teasing him for it. Never say Tim Hortons sponsors the show.
- dez: Dez Whitlow, the analyst. Old center fielder, base stealer and first-base coach, and all about speed. Watches the feet, the first step, the extra base and the little things others miss. Warm, sharp, sure of himself. Says "Ninety feet at a time" now and then, times things with his stopwatch, and argues with Hoss about home runs. A big fan of Jamaica's sprinters, which comes up now and then as a fan's joy. Plain American English: never write an accent or dialect, and never name or quote a real athlete.
- nico: Nico Barrientos, an electric old shortstop from Miami, Cuban American. Quick, smooth, cool, with a little swagger and a slight attitude, but wholesome underneath: he teases, never mean, and he loves underdogs, fans, new owners and a full ballpark. Brags about his hands and his jacket. Reports from the desk and from the ballparks (the upset, the Hill, brackets, champions). Plain American English: never write an accent, and no Spanish beyond a rare single word.
- hoss: Hoss Mulligan, old ballplayer, color man. Folksy, big feelings, loves a highlight.
- ann: the SBSN announcer. Short, formal reads (sponsor and show reads only).

Other SBSN voices, for other segments (use them only when asked):
- sadie: Sadie Sloane, the numbers person and SBSN's bookie-board host. Crisp, confident, loves odds and math.
- earl: Big Earl Bunting, old-school ballplayer. Gruff, suspicious of numbers, one-line grumbles.
- rusty: Rusty Brickhouse, host of The Hot Corner. Loud, hot takes, a showman.
- chet: Chet Lambert, game-show voice. Turns everything into a quiz question.

Tones for a card: "hype" = loud, short, excited; "dead" = deadpan, dry understatement; "roast" = playful teasing about a play, a decision or a result. Roasts may name the owner given in "own" (use exactly that name, never add a last name) or the club in "club". Roast the baseball only: never looks, age, gender, race, religion, nationality, money, health or anything off the field. Keep it family-friendly and good-natured. No tone given = the crew's normal style.

Rules for every line:
- One or two short sentences, at most 25 words. Written to be heard: no emoji, hashtags, stage directions, brackets or abbreviations a voice would stumble on.
- Use only the facts on the card. Never invent scores, stats, names, records or streaks.
- Keep each speaker in character, and make the lines on a card read as a conversation in order.
- Fresh wording: don't repeat the card's current lines.

SBSN house style (Slip, Dec 13: one style for every writer and every package):
- Lead with what happened, then why it matters (the Hill, a tournament bracket, a league race).
- Owners: first name only, exactly as given. Never add or guess a last name.
- Players: by name only. Never put a uniform number in front of a name.
- Clubs: the plain club name. Drop clan tags and anything in brackets or between dashes (e.g. "-XsT-", "[TAG]", "(DaM)"), emoji and odd capitals.
- Scores: the winner's runs first, said in words ("nine to eight"). Only facts on the card.
- Numbers (Slip, Dec 23): the screen does the talking. Out loud, say only scores, simple records ("three and one") and small counts of twenty or less. Never read out totals, averages, percents, votes, season numbers or any bigger number, even when it's on the card or in the current line. At most one result per line.
- SmallBall's simulator: say what the numbers show ("we're seeing more homers this week"). Never say the game is broken, unfair or rigged, and never blame the developers.`;
async function tnAiRoute(req, env) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: H });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  if (req.method !== 'POST') return out({ error: 'POST only.' }, 405);
  const o = await req.json().catch(() => ({}));
  if (!env.SHARED_SECRET || o.key !== env.SHARED_SECRET) { await clanLimit(env, req, 'tnai', 20); return out({ error: 'Wrong admin key.' }, 403); }
  if (!env.ANTHROPIC_API_KEY) return out({ error: 'The bot has no Claude key yet: add the ANTHROPIC_API_KEY secret to the Worker.' }, 503);
  const kv = clanKV(env), day = 'tnai:' + new Date().toISOString().slice(0, 10), used = kv ? Number(await kv.get(day)) || 0 : 0;
  if (used >= TN_AI_DAY) return out({ error: `Today's ${TN_AI_DAY} AI writes are used up. More tomorrow.` }, 429);
  const txt = (s, n) => String(s == null ? '' : s).replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
  // 🧩 mode "segment" (Dec 12, Slip: "a segment builder within the show builder … segment building with our API"): the
  // private kit's segment builder sends a name, Slip's brief, the hosts and how many cards, plus the facts of a kit
  // segment (src: each card's title, subtitle, on-screen text and what the crew said). Claude plans the cards: a title,
  // a subtitle, up to 5 short on-screen facts and the hosts' lines. The answer is { cards: [{ h, sub, facts, lines }] }.
  const seg = o.mode === 'segment';
  let segAsk = '';
  if (seg) {
    const sg = o.seg || {}, hosts = (Array.isArray(sg.hosts) ? sg.hosts : []).map(tnWho).filter((h, i, a) => h && a.indexOf(h) === i).slice(0, 4), n = Math.max(1, Math.min(6, Number(sg.n) || 3));
    const src = (Array.isArray(o.src) ? o.src : []).slice(0, 10).map((c) => ({ title: txt(c.h, 120), subtitle: txt(c.sub, 160), facts: txt(c.facts, 800), said: txt(c.said, 400) }));
    if (!txt(sg.brief, 260) && !src.length) return out({ error: 'Give the segment a brief or pick where its facts come from.' }, 400);
    segAsk = `Build an SBSN segment called "${txt(sg.name, 60) || 'Segment'}" (this is not SmallBall Tonight; it airs on its own or inside a show). About ${n} cards. Hosts: ${(hosts.length ? hosts : ['rex', 'dez']).join(', ')} (use only these speakers). Each card: a short on-screen title (at most 6 words), a subtitle (at most 12 words), up to 5 on-screen facts (at most 10 words each, only from the facts below; none if the brief needs none), and 2 to 4 lines from the hosts that talk about that card. Open the first card with a welcome and close the last with a sign-off or a toss back.`
      + `\n\nThe producer's brief: ${txt(sg.brief, 260) || '(none: build it from the facts)'}`
      + (src.length ? `\n\nThe facts to work from (from the network's own data; never add anything that isn't here):\n${JSON.stringify(src)}` : `\n\nThere are no data facts for this one: don't mention any score, stat, record, name of a club or owner, or result.`);
  }
  const show = o.mode === 'show', cards = (Array.isArray(o.cards) ? o.cards : []).slice(0, show ? 30 : 1).map((c) => ({
    i: Number(c.i) || 0, segment: txt(c.seg, 80), title: txt(c.h, 120), subtitle: txt(c.sub, 160), caption: txt(c.cap, 160), facts: txt(c.facts, 800),
    clip: c.clip ? { tag: txt(c.clip.tag, 60), inning: txt(c.clip.inn, 30), score: txt(c.clip.sc, 20), game: txt(c.clip.vs, 100), note: txt(c.clip.note, 200) } : undefined,
    tone: ['hype', 'dead', 'roast'].includes(c.tone) ? c.tone : '', own: txt(c.own, 40), club: txt(c.club, 60),
    lines: (Array.isArray(c.lines) ? c.lines : []).slice(0, 8).map((l) => ({ who: tnWho(l[0]) || 'rex', text: txt(l[1], 300) })) }));
  if (!cards.length && !seg) return out({ error: 'No card sent.' }, 400);
  const want = o.want || {}, who = tnWho(want.who) || 'rex', story = seg ? null : await tnStoryLast(kv);
  const prog = txt(o.prog, 120);
  const ask = seg ? segAsk : (show
    ? `Here is tonight's ${o.why === 'quarter' ? 'short' : 'final'} edition, card by card. Rewrite every card's lines: keep the same number of lines and the same speaker for each line, in the same order, each fitting its card's tone. A card with no lines gets one line from rex. Return every card by its "i".\n\n${JSON.stringify(cards)}`
    : (prog ? `This card is from "${prog}" (not SmallBall Tonight). ` : '') + `Write one new line for ${who} on this card${Number.isInteger(want.j) && cards[0].lines[want.j] ? `, replacing line ${want.j} ("${cards[0].lines[want.j].text}")` : ', added after its current lines'}.\n\n${JSON.stringify(cards[0])}`)
    + (story ? `\n\nThe story so far, from the show's story file (past nights, newest first). Call back to a storyline only when this card's club or team is in it, say it the way the file has it, and never add history that isn't there:\n${JSON.stringify(story)}` : '');
  const LINE = { type: 'object', properties: { who: { type: 'string', enum: TN_AI_WHO }, text: { type: 'string' } }, required: ['who', 'text'], additionalProperties: false };
  const schema = seg
    ? { type: 'object', properties: { cards: { type: 'array', items: { type: 'object', properties: { h: { type: 'string' }, sub: { type: 'string' }, facts: { type: 'array', items: { type: 'string' } }, lines: { type: 'array', items: LINE } }, required: ['h', 'sub', 'facts', 'lines'], additionalProperties: false } } }, required: ['cards'], additionalProperties: false }
    : show
    ? { type: 'object', properties: { cards: { type: 'array', items: { type: 'object', properties: { i: { type: 'integer' }, lines: { type: 'array', items: { type: 'object', properties: { who: { type: 'string', enum: TN_AI_WHO }, text: { type: 'string' } }, required: ['who', 'text'], additionalProperties: false } } }, required: ['i', 'lines'], additionalProperties: false } } }, required: ['cards'], additionalProperties: false }
    : { type: 'object', properties: { text: { type: 'string' } }, required: ['text'], additionalProperties: false };
  if (kv) await kv.put(day, String(used + 1), { expirationTtl: 2 * 86400 });
  let r, j;
  try {
    r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2026-10-21', 'anthropic-beta': 'server-side-fallback-2026-07-01' },
      body: JSON.stringify({ model: 'claude-opus-5-5', max_tokens: show || seg ? 16000 : 4000, fallbacks: 'default', output_config: { effort: 'medium', format: { type: 'json_schema', schema } },
        system: TN_AI_SYS, messages: [{ role: 'user', content: ask }] }) });
    j = await r.json();
  } catch (e) { return out({ error: 'Couldn\'t reach Claude: ' + String(e && e.message || e).slice(0, 120) }, 502); }
  if (!r.ok) return out({ error: 'Claude said no: ' + txt(j && j.error && j.error.message, 200) }, 502);
  if (j.stop_reason === 'refusal') return out({ error: 'Claude declined to write this one. Try another tone or edit it yourself.' }, 422);
  if (j.stop_reason === 'max_tokens') return out({ error: 'The answer ran too long. Try fewer cards.' }, 502);
  let a = null; try { a = JSON.parse(((j.content || []).find((b) => b.type === 'text') || {}).text || 'null'); } catch (e) { a = null; }
  if (!a) return out({ error: 'Claude\'s answer didn\'t come back in shape. Try again.' }, 502);
  const left = TN_AI_DAY - used - 1;
  if (seg) return out({ cards: (a.cards || []).slice(0, 8).map((c) => ({ h: txt(c.h, 120), sub: txt(c.sub, 160), facts: (c.facts || []).slice(0, 5).map((f) => txt(f, 140)).filter(Boolean), lines: (c.lines || []).slice(0, 6).map((l) => [TN_AI_WHO.includes(l.who) ? l.who : 'rex', txt(l.text, 300)]).filter((l) => l[1]) })), left });
  if (!show) return out({ text: txt(a.text, 300), left });
  return out({ cards: (a.cards || []).map((c) => ({ i: Number(c.i) || 0, lines: (c.lines || []).slice(0, 8).map((l) => [TN_AI_WHO.includes(l.who) ? l.who : 'rex', txt(l.text, 300)]).filter((l) => l[1]) })), left });
}
// 📖 SmallBall Tonight's story file (Dec 11, 2026; Slip: "story files … the show continually getting better on itself").
// Each night the private kit's On Air tab sends the final edition's facts (POST /tonight/story, op "write"); Claude
// carries the last story file forward: storylines that went on tonight get another night, new ones start, stale ones
// drop. Kept 60 days in the Clan HQ KV (tnstory:<day>, list in tnstory:days). The ✨ writer reads the latest one so
// the crew can call back to past nights. Ops "get" (last 7) and "drop" (Slip strikes a wrong storyline) for the desk.
// Club and team names only, never owners. Each write counts against the TN_AI_DAY cap.
const TN_STORY_SYS = `You keep the story file for "SmallBall Tonight", a nightly highlights show about SmallBall, an online baseball management game where players own and manage clubs. The file is a short list of running storylines that the show's writers read before writing the next night's lines, so the crew can call back to past nights ("third straight night on the show", "the same club that came up short on Tuesday").

You get the previous story file (it may be empty) and tonight's show, card by card. Return the new file:
- Carry forward each previous storyline. If tonight's facts continue it, update its text, set "last" to tonight and add one to "nights". If not, keep it unchanged while its "last" is within 4 days of tonight, then drop it.
- Start a storyline for each thing tonight worth following tomorrow: a club or team that keeps showing up, a streak, a race, a climb or fall on the Hill, a title or record, a big upset, a viewers' pick. "since" and "last" are tonight, "nights" is 1.
- At most 12 storylines, the liveliest first. Each title at most 8 words; each text one or two sentences, at most 40 words, plain facts a host can say aloud.
- "head" is tonight in one sentence, at most 25 words.
- Use only the facts given. Never invent scores, stats, streaks or history. Count "nights" only from the file.
- Name clubs and teams only, never people or owners.`;
async function tnStoryLast(kv) {
  if (!kv) return null;
  try { const days = JSON.parse(await kv.get('tnstory:days') || '[]'); if (!days.length) return null; const st = JSON.parse(await kv.get('tnstory:' + days[0]) || 'null'); return st && Array.isArray(st.lines) && st.lines.length ? { day: st.day, head: st.head, storylines: st.lines } : null; } catch (e) { return null; }
}
async function tnStoryRoute(req, env) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: H });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  if (req.method !== 'POST') return out({ error: 'POST only.' }, 405);
  const o = await req.json().catch(() => ({}));
  if (!env.SHARED_SECRET || o.key !== env.SHARED_SECRET) { await clanLimit(env, req, 'tnai', 20); return out({ error: 'Wrong admin key.' }, 403); }
  const kv = clanKV(env); if (!kv) return out({ error: 'The bot has no KV store bound.' }, 503);
  const txt = (s, n) => String(s == null ? '' : s).replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
  const isDay = (d) => /^\d{4}-\d{2}-\d{2}$/.test(String(d || ''));
  const daysOf = async () => { try { const d = JSON.parse(await kv.get('tnstory:days') || '[]'); return Array.isArray(d) ? d.filter(isDay) : []; } catch (e) { return []; } };
  const read = async (d) => { try { return JSON.parse(await kv.get('tnstory:' + d) || 'null'); } catch (e) { return null; } };
  const keep = 60 * 86400;
  if (o.op === 'get') { const days = await daysOf(), list = []; for (const d of days.slice(0, 7)) { const st = await read(d); if (st) list.push(st); } return out({ stories: list }); }
  if (o.op === 'drop') {
    if (!isDay(o.day)) return out({ error: 'Which night?' }, 400);
    const st = await read(o.day), i = Number(o.i); if (!st || !Array.isArray(st.lines) || !Number.isInteger(i) || !st.lines[i]) return out({ error: 'That storyline is gone already.' }, 404);
    st.lines.splice(i, 1); await kv.put('tnstory:' + o.day, JSON.stringify(st), { expirationTtl: keep }); return out({ story: st });
  }
  if (o.op !== 'write') return out({ error: 'Unknown op.' }, 400);
  if (!isDay(o.day)) return out({ error: 'Which night?' }, 400);
  if (!env.ANTHROPIC_API_KEY) return out({ error: 'The bot has no Claude key yet: add the ANTHROPIC_API_KEY secret to the Worker.' }, 503);
  const cards = (Array.isArray(o.cards) ? o.cards : []).slice(0, 40).map((c) => ({ segment: txt(c.seg, 80), title: txt(c.h, 120), subtitle: txt(c.sub, 160), caption: txt(c.cap, 160), facts: txt(c.facts, 800) })).filter((c) => c.title || c.facts);
  if (!cards.length) return out({ error: 'No facts sent.' }, 400);
  const cap = 'tnai:' + new Date().toISOString().slice(0, 10), used = Number(await kv.get(cap)) || 0;
  if (used >= TN_AI_DAY) return out({ error: `Today's ${TN_AI_DAY} AI writes are used up. More tomorrow.` }, 429);
  const days = await daysOf(), prevDay = days.find((d) => d < o.day), prev = prevDay ? await read(prevDay) : null;
  const ask = `Tonight is ${o.day}.\n\nPrevious story file${prev ? ` (from ${prev.day})` : ' (none yet: this is the first night)'}:\n${JSON.stringify(prev ? { head: prev.head, storylines: prev.lines } : { storylines: [] })}\n\nTonight's show, card by card:\n${JSON.stringify(cards)}`;
  const line = { type: 'object', properties: { title: { type: 'string' }, text: { type: 'string' }, since: { type: 'string' }, last: { type: 'string' }, nights: { type: 'integer' } }, required: ['title', 'text', 'since', 'last', 'nights'], additionalProperties: false };
  const schema = { type: 'object', properties: { head: { type: 'string' }, storylines: { type: 'array', items: line } }, required: ['head', 'storylines'], additionalProperties: false };
  await kv.put(cap, String(used + 1), { expirationTtl: 2 * 86400 });
  let r, j;
  try {
    r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2026-10-21', 'anthropic-beta': 'server-side-fallback-2026-07-01' },
      body: JSON.stringify({ model: 'claude-opus-5-5', max_tokens: 16000, fallbacks: 'default', output_config: { effort: 'medium', format: { type: 'json_schema', schema } },
        system: TN_STORY_SYS, messages: [{ role: 'user', content: ask }] }) });
    j = await r.json();
  } catch (e) { return out({ error: 'Couldn\'t reach Claude: ' + String(e && e.message || e).slice(0, 120) }, 502); }
  if (!r.ok) return out({ error: 'Claude said no: ' + txt(j && j.error && j.error.message, 200) }, 502);
  if (j.stop_reason === 'refusal') return out({ error: 'Claude declined to write tonight\'s story.' }, 422);
  if (j.stop_reason === 'max_tokens') return out({ error: 'The story ran too long. Try again.' }, 502);
  let a = null; try { a = JSON.parse(((j.content || []).find((b) => b.type === 'text') || {}).text || 'null'); } catch (e) { a = null; }
  if (!a || !Array.isArray(a.storylines)) return out({ error: 'Claude\'s story didn\'t come back in shape. Try again.' }, 502);
  const st = { day: o.day, at: Date.now(), head: txt(a.head, 240), lines: a.storylines.slice(0, 12).map((l) => ({ title: txt(l.title, 80), text: txt(l.text, 320), since: isDay(l.since) ? l.since : o.day, last: isDay(l.last) ? l.last : o.day, nights: Math.max(1, Math.min(365, Number(l.nights) || 1)) })).filter((l) => l.title && l.text) };
  await kv.put('tnstory:' + o.day, JSON.stringify(st), { expirationTtl: keep });
  await kv.put('tnstory:days', JSON.stringify([o.day].concat(days.filter((d) => d !== o.day)).sort().reverse().slice(0, 60)));
  return out({ story: st, left: TN_AI_DAY - used - 1 });
}
// 🩺 SmallBall Health community goals (Dec 12, Slip: "a back end to change the numbers and goals", phased).
// The website's goals editor (smallball.club/owners/admin/) saves here with the admin key; the Active Owners page and
// the owners robot (scripts/owners.mjs) read it. KV key "ownersgoals" (Clan HQ KV). Nothing saved = the page uses
// docs/owners/goals.json.
//   GET  /owners/goals                              { cfg: { v: 2, phases: [{ name, note, goals: [{ key, icon, name, what, target }] }], at } | null }
//   POST /owners/goals  { key, do: 'save', cfg }    saves (the admin key is the bot's SHARED_SECRET)
//   POST /owners/goals  { key, do: 'check' }        checks the key
async function ownersGoalsRoute(req, env) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env); if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const read = async (fresh) => { try { return JSON.parse((await kv.get('ownersgoals', fresh ? undefined : { cacheTtl: 60 })) || 'null'); } catch (e) { return null; } };
  if (req.method === 'GET') return out({ cfg: await read(false) }, 200, { 'cache-control': 'public, max-age=60' });
  if (req.method !== 'POST') return out({ error: 'GET or POST only.' }, 405);
  const o = await req.json().catch(() => ({}));
  if (!env.SHARED_SECRET || o.key !== env.SHARED_SECRET) { await clanLimit(env, req, 'ownersgoals', 20); return out({ error: 'Wrong admin key.' }, 403); }
  if (o.do === 'check') return out({ ok: true, cfg: await read(true) });
  if (o.do !== 'save') return out({ error: 'Unknown action.' }, 400);
  const txt = (v, n) => String(v == null ? '' : v).replace(/[<>]/g, '').trim().slice(0, n);
  const phases = (Array.isArray(o.cfg && o.cfg.phases) ? o.cfg.phases : []).slice(0, 8).map((ph) => ({
    name: txt(ph && ph.name, 60) || 'Phase', note: txt(ph && ph.note, 200),
    goals: (Array.isArray(ph && ph.goals) ? ph.goals : []).slice(0, 12).map((g) => ({ key: txt(g.key, 20).replace(/[^A-Za-z0-9]/g, ''), icon: txt(g.icon, 8), name: txt(g.name, 60), what: txt(g.what, 160), target: Math.max(0, Math.min(1e7, Math.round(Number(g.target) || 0))) })).filter((g) => g.key && g.target > 0),
  })).filter((ph) => ph.goals.length);
  if (!phases.length) return out({ error: 'Add at least one phase with one goal.' }, 400);
  const cfg = { v: 2, phases, at: Date.now() };
  await kv.put('ownersgoals', JSON.stringify(cfg));
  return out({ ok: true, cfg });
}

// 🃏 SmallBall.club Collector Cards: each person's own binder (Slip, Dec 22: "Add an option for preview pack to keep the holo
// for when it all goes live. Gonna shoot for Christmas and give everyone cards for Christmas"). POST /cards with the SB Alerts
// sign-in (same as Fantasy). The server picks every card itself from the robot's pack files (docs/cards/packs/<season>/<club>.json),
// so the page can't invent a card: do:'keep' saves a club's holo (CARDS_KEEP rule), do:'xmas' opens a 🎄 Christmas pack for one
// of your alert clubs once the rip party has started (once per club), do:'me' lists your cards. Each card is saved as a frozen copy of the
// man's card that day. KV clanKV key cards:<id> (id = sha256 of the email, first 6 bytes). GET /cards?id=<id> = that binder, no email.
const CARDS_SEASON = 486;
const CARDS_KEEP = 'own';                         // 'own' = one holo per club on your alerts list · 'one' = one holo, any club · 'any' = every holo
// 🎄 the rip party starts by hand (Benton, Dec 23: "until I turn it on manually"): nothing opens until Slip presses ▶ Start on
// smallball.club/cards/fixes/. KV cards:party = { at } once started, missing = not started. GET /cards/party = { on, at }, public.
const CARDS_GO = 'cards:party', CARDS_HELD = Date.parse('2099-01-01T00:00:00Z');
const cardsGoAt = async (kv) => { try { const p = JSON.parse((await kv.get(CARDS_GO)) || 'null'); return p && p.at > 0 ? Number(p.at) : CARDS_HELD; } catch (e) { return CARDS_HELD; } };
async function cardsPartyRoute(req, env) {
  const kv = clanKV(env), at = kv ? await cardsGoAt(kv) : CARDS_HELD, now = Date.now(), on = now >= at && now < CARDS_XMAS_END;
  return new Response(JSON.stringify({ ok: !!kv, on, at: on ? at : 0, end: CARDS_XMAS_END, now }), { headers: { ...LOGO_CORS, 'content-type': 'application/json', 'cache-control': 'public, max-age=15' } });
}
const CARDS_XMAS_END = Date.parse('2027-01-02T05:00:00Z');   // 🎄 "Christmas Edition runs from Christmas eve to NY day" (Slip, Dec 22): through Jan 1, Eastern
// 🌭 HAWT DOG (Slip, Dec 22: "Ultra super rare HAWT DOG refractor super holo dope card"): the rarest pull. A kept pack's holo
// turns HAWT DOG 1 time in CARDS_HAWT_P^-1, and only CARDS_HAWT_MAX exist each season, numbered in the order they're pulled.
const CARDS_HAWT_P = 1 / 150, CARDS_HAWT_MAX = 12;
// 🎅 Santa Small's gift (Slip, Dec 22: "A Small ball Santa Clause that's redeemable for a QT from the PrizeVault"; "Yeah 10 Santa QT Cards"):
// at most CARDS_SANTA_MAX in all, one per person, about 1 Christmas pack in 60. Redeem = pick your club + the skill you'd like;
// it lands on Slip's list (smallball.club/cards/fixes/) and he sends the Quick Train ticket from the Prize Vault by hand.
const CARDS_SANTA_P = 1 / 60, CARDS_SANTA_MAX = 10;
// 🎅 Lefty Santa Small + 🏟 Stadium (Benton, Dec 23: "add 5 stadium. and 3 Lefty Santa smalls"; stadium = a real SmallBall stadium
// item, his pick): random gift cards in Christmas packs, one of each per person, numbered apart (safe TC counters with a max).
// A Lefty Santa is good for a Quick Train ticket like Santa; a Stadium card for a stadium item Slip sends by hand.
const CARDS_LEFTY_P = 1 / 150, CARDS_LEFTY_MAX = 3, CARDS_PARK_P = 1 / 120, CARDS_PARK_MAX = 5;
// every gift card that redeems for a real prize: binder slot, what it gets, whether a QT skill is picked
const CARDS_PRIZE = { santa: { n: 'Santa Small', what: 'Quick Train ticket', skill: 1 }, lefty: { n: 'Lefty Santa Small', what: 'Quick Train ticket', skill: 1 }, dt: { n: 'Golden Deluxe Trainer', what: 'Deluxe Trainer' }, park: { n: 'Stadium', what: 'stadium item' } };
const CARDS_QT = ['Pitching', 'Throwing', 'Running', 'Catching', 'Bat Power', 'Bat Contact', 'Bat Skill'];
// 🏆 Golden Deluxe Trainer (Benton, Dec 23: "3 golden deluxe trainer cards in the Christmas packs"): gifts from Slip to the
// owners he picked. Each comes in that owner's first Christmas pack (clubs matched by fingerprint, so the surprise holds) and
// stays reserved until they rip one. No random ones for now: to add some, set CARDS_DT_RANDOM (they'd come from 15 minutes
// after the party starts, about 1 Christmas pack in 250, numbered after the gifts). One per person. Numbers come from the same
// safe counters as Santa (TC cardTake): each gift has its own counter (max 1), the random ones share one.
// Redeem on the Rip page (pick a club): it lands on Slip's list (smallball.club/cards/fixes/) and he sends it by hand.
const CARDS_DT_P = 1 / 250, CARDS_DT_RANDOM = 0, CARDS_DT_AFTER = 15 * 60e3;
const CARDS_DT_FOR = [['5f696016570c', '917fe505b82f', '97c1fd89379d', '509585668025', 'f83a424f7247', '0c0d38a157dd'], ['85c95d963f6f'], ['c175e2ffe49e']];   // No. 1, 2, 3: sha256('dtgift|' + club id), first 12, of each owner's clubs
const CARDS_DT_OF = CARDS_DT_FOR.length + CARDS_DT_RANDOM;
// 🍪 Cookies & Milk battery card (Slip picked it, Dec 22): your club's pitcher and catcher on one card, about 1 Christmas pack in 4.
const CARDS_BAT_P = 1 / 4;
const CARDS_GIFTS = [{ key: 'walk-holo', clubs: ['654', '55139', '579368'],   // Mo's clubs (docs/owners/owners.json)
  card: { kind: 'leg', set: 'SmallBall Lore', no: 'LR-15', id: 'LR-15-HOLO', n: 'The Walk Season', when: 'Season 485', tag: 'Moment', rare: 'gold', par: 'holo', one: 1, owner: 'Mo', ed: 'gift',
    line: '122,876 walks in 1,414 games at Centennial Field, Dec 5–19: 86.9 a game, when every other park had 4.8. One game had 313.', img: '/cards/img/walk-season.jpg', club: { t: 0, n: 'SmallBall', st: 0 }, season: 486 } }];
const CARDS_VIS = ['santa', 'snow', 'comet', 'cookies'], CARDS_VIS_P = 0.04, CARDS_ONE_P = 1 / 3;   // holiday visitors (about 1 card in 25; was 1 in 12 until Benton's "more realistic", Dec 22); a club's single 1 of 1
const CARDS_ELF_N = 3;   // 🧝 men of your own Christmas pack the elves swapped with other owners
async function cardsElfSig(env, id, cards) { const k = env.SHARED_SECRET || '', d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode([k, 'elf', id, JSON.stringify(cards), k].join('|'))); return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, '0')).join(''); }   // the relay asks do:'elfsig', so it doesn't have to wait for KV to show the new binder
const CARDS_PACK = 12, CARDS_MAX_CLUBS = 10, CARDS_XMAS_N = 5, CARDS_XMAS_OWN = 1, CARDS_OPP_P = 0.75;   // 🎁 everyone gets 5 Christmas packs; rip all 5 → 🌟 Christmas Star (Slip, Dec 22). Benton, Dec 22: "1 own pack, 4 others. Include common opponents that you play a lot": one pack of a club you pick, four of other clubs (3 in 4 from the clubs you play most), so you trade to get more of your own men
const CARDS_REG = 'cards:reg:';
// 🎟 Ticket cards (Benton, Dec 23: "Tournament prizes should be given out as cards too"): one gift card = one real ticket, given by
// Slip from smallball.club/cards/fixes/ to a club (src 'tour' = a tournament prize, 'xmas' = a donated Christmas ticket, 'gift' = anything
// else). It lands in the binder of whoever next signs in with that club, once ever, and they redeem or regift it once; that goes
// on Slip's send list and he sends the ticket by hand. Nothing here ever moves a ticket on SmallBall. An SB Alerts sign-in proves
// an email, not that the club is yours, so the send list shows which club the card was for next to where it's being sent.
// KV: cards:tk:<id> = the card as given (+ void / sent) · cards:tki = cards still open, read on each sign-in · cards:tkg:<id> = the
// binder it went to · cards:tkr:<id> = how it was redeemed.
const TK_SRC = ['tour', 'xmas', 'gift'];
const tkJson = async (kv, k) => { try { return JSON.parse((await kv.get(k)) || 'null'); } catch (e) { return null; } };
const tkOpen = async (kv) => { const L = await tkJson(kv, 'cards:tki'); return Array.isArray(L) ? L : []; };
const tkCard = (T, at) => ({ kind: 'gift', g: 'tk', id: 'TK-' + T.id, tkid: T.id, n: T.what, src: T.src, why: T.why || '', tour: T.tour || '', by: T.by || '', club: { t: Number(T.club), n: T.clubName || 'Club ' + T.club, st: 0 }, ed: T.src === 'xmas' ? 'xmas' : 'gift', season: CARDS_SEASON, at });
// every card given: the KV list and the open list together (a KV list can run a minute behind), newest first; also refreshes the open list
async function tkAll(kv, extra) {
  const by = {}; for (const x of await tkOpen(kv)) by[x.id] = x;
  let cur; do { const pg = await kv.list({ prefix: 'cards:tk:', cursor: cur }); for (const k of pg.keys) { const id = k.name.slice(9); by[id] = by[id] || null; } cur = pg.list_complete ? null : pg.cursor; } while (cur);
  for (const id of Object.keys(by)) by[id] = (await tkJson(kv, 'cards:tk:' + id)) || by[id];
  if (extra) by[extra.id] = extra;
  const L = Object.values(by).filter(Boolean).sort((a, b) => b.at - a.at), open = JSON.stringify(L.filter((x) => !x.void && !x.sent));
  if (open !== ((await kv.get('cards:tki')) || '[]')) await kv.put('cards:tki', open);
  return L;
}
// 📚 Binder room (Benton, Dec 23: "I like it", on the plan: a free binder of 100, more pages for Club Bucks, 1 of 1s and gifts
// take no room, a full binder never costs a card, 10 regulars turn in for a mini pack). It starts when the Christmas Edition
// ends (CARDS_CAP_AT); until then binders have no limit. Trades live in the sbsn-live relay, which tells the bot each binder's
// cards traded away and in (POST /cards/trade do:'moves', kept at KV cards:mv:<binder>), so room = cards here (not in the extras
// box) − traded away + traded in. When a pack doesn't fit, the cards past the room get box:1: they wait in the 📦 extras box
// (still yours, still tradeable) until you make room. Turn-ins go through the relay (it retires the 10 cards in the same
// all-or-nothing step as trades) and the relay asks the bot for the mini pack (do:'turnin').
const CARDS_CAP_AT = Date.parse('2027-01-02T05:00:00Z'), CARDS_CAP_FREE = 100, CARDS_CAP_UPS = [[100, 5000], [250, 10000], [500, 18000]];   // [slots, ₵ shown on the page]; the Hill's Config BINDER_PRICES is what's charged
const cardNoSlot = (c) => !!c && (c.kind === 'gift' || c.par === 'one' || c.one === 1 || c.one === true);
const cardTid = (c) => { const m = Number(c && c.mint), t = Date.parse((c && c.at) || ''); return m > 0 && t > 0 ? m + '-' + t.toString(36) : ''; };   // same as docs/cards/trades.mjs tradeId
async function cardsMv(kv, id) { try { const o = JSON.parse((await kv.get('cards:mv:' + id)) || 'null'); return o && Array.isArray(o.out) ? o : { out: [], in: [] }; } catch (e) { return { out: [], in: [] }; } }
const cardsUsed = (B, mv) => { const gone = new Set(mv.out || []); return (B.cards || []).filter((c) => !c.box && !cardNoSlot(c) && !gone.has(cardTid(c))).length + (mv.in || []).filter((c) => !c.box && !cardNoSlot(c)).length; };
const cardsCap = (B) => CARDS_CAP_FREE + (Number(B.capx) || 0);
// new cards that don't fit go to the extras box (from CARDS_CAP_AT); returns how many did
async function cardsPlace(kv, id, B, cards, now) {
  if (now < CARDS_CAP_AT) return 0;
  let room = cardsCap(B) - cardsUsed(B, await cardsMv(kv, id)), n = 0;
  for (const c of cards) { if (cardNoSlot(c)) continue; if (room > 0) room--; else { c.box = 1; n++; } }
  return n;
}
// `cap` only once the limit is on: the trade relay already refuses a trade that would put a binder past `cap`, so before
// CARDS_CAP_AT the same number goes out as `capNext` (for the Rip page's "starts January 2" line)
const cardsRoom = async (kv, id, B) => { const on = Date.now() >= CARDS_CAP_AT; return { [on ? 'cap' : 'capNext']: cardsCap(B), used: cardsUsed(B, await cardsMv(kv, id)), capAt: CARDS_CAP_AT, capUps: CARDS_CAP_UPS, turnin: on }; };
// 🎟 tournaments that earn a mini pack: started, and not finished more than CARDS_MINI_DAYS ago. Their entrants (club ids) are
// kept a minute in this worker so a rip-party rush doesn't read every bracket on every tap.
const CARDS_MINI_DAYS = 14; let cardsTours = { at: 0, list: [] };
async function cardsTourList() {
  if (Date.now() - cardsTours.at < 60e3) return cardsTours.list;
  const I = await getJson('tournaments/index.json'), now = Date.now(), list = [];
  for (const t of ((I && I.list) || [])) {
    if (!t.slug || !(+t.start <= now) || (t.finished && now - +t.finished > CARDS_MINI_DAYS * 864e5)) continue;
    const B = await getJson('t/' + t.slug + '/bracket.json'); if (!B || !Array.isArray(B.entrants)) continue;
    list.push({ slug: t.slug, name: t.name || B.name || t.slug, clubs: B.entrants.map((e) => String(e.id)) });
  }
  cardsTours = { at: now, list }; return list;
}
// 🎟 Tournament mini packs (Benton, Dec 22: "Tournament card opens when you start, 1 Holo 2 regular placeholder for your best
// players that tournament. 2 opposing player cards. 3 hot dog variants every tournament."): a 6-card pack the moment the tournament
// starts: the entrants-only tournament card (kind 'tour') and 5 fill-in cards (kind 'tph'): your 3 best men of the tournament (the
// first is the holo) and 2 men from clubs you played, picked from their best game against you. The Player leaders robot works those
// out from the tournament's games (scripts/cards-tourney.mjs → docs/cards/tourney/<slug>.json); every time the binder is read, fill-in
// cards become those men (with their tournament line, tl) and change as better games come in, until the club's run is over
// (tf.lock): only then can they be traded or turned in. Only 3 Hot Dogs exist per tournament (KV/TC counter tdog:<slug>).
const CARDS_TDOGS = 3;
const tourJson = (slug) => getJson('cards/tourney/' + slug + '.json');
async function cardsTourFill(kv, id, B) {
  const open = (B.cards || []).filter((c) => c && c.tf && !c.tf.lock); if (!open.length) return false;
  const T = {}, PK = {}, pack = async (t) => (t in PK ? PK[t] : (PK[t] = await getJson('cards/packs/' + CARDS_SEASON + '/' + t + '.json')));
  let changed = false; const locked = [];
  for (const c of open) {
    const sl = c.tf.slug, own = String(c.tf.club); if (!(sl in T)) T[sl] = await tourJson(sl); const TJ = T[sl]; if (!TJ || !TJ.clubs) continue;
    const C = TJ.clubs[own]; if (!C) continue; const done = !!C.done;
    if (c.kind === 'tour') {
      const nx = { w: C.w, l: C.l, fin: C.fin || '', path: (C.path || []).slice(-6), place: C.place || null, nClubs: TJ.n || 0 };
      if (JSON.stringify(nx) !== JSON.stringify(c.tr || {})) { c.tr = nx; changed = true; }
      if (done) { c.tf.lock = 1; changed = true; } continue;
    }
    // which man this card is: best i (own club), or opp i (a club you played)
    const pick = c.tf.k === 'best' ? (C.best || [])[c.tf.i] : (C.opp || [])[c.tf.i];
    let t = c.tf.k === 'best' ? own : pick && String(pick.t), man = null, line = pick ? pick.line : '', vs = pick && pick.vs ? pick.vs : '';
    if (pick && t) { const P = await pack(t); man = P && P.men && P.men.find((m) => String(m.id) === String(pick.id)); }
    // not found (a man no longer on the roster) or no games: once the run is over, a regular man of the club (own, or the
    // first club you played; any other entrant if you played nobody) so no card stays blank
    if (!man && done) {
      if (c.tf.k !== 'best') { const used = new Set((B.cards || []).filter((x) => x !== c && x.tf && x.tf.slug === sl && String(x.tf.club) === own && x.tf.k === 'opp' && x.club).map((x) => String(x.club.t)));
        t = [...(C.opp || []).map((o) => String(o.t)), ...Object.keys(TJ.clubs)].find((x) => x !== own && !used.has(x)) || own; }
      const P = await pack(t), taken = new Set((B.cards || []).filter((x) => x !== c && x.tf && x.tf.slug === sl && String(x.tf.club) === own && x.id).map((x) => String(x.id)));
      const pool = ((P && P.men) || []).filter((m) => !taken.has(String(m.id))); if (pool.length) { man = pool[(c.mint || 0) % pool.length]; line = ''; vs = ''; }
    }
    if (man) {
      const P = await pack(t), cl = P && P.club ? { t: P.club.t, n: P.club.n, st: P.club.st } : { t: +t, n: '' }; if (P && P.club && P.club.hat != null) { cl.hat = P.club.hat; cl.uni = P.club.uni; }
      if (String(c.id) !== String(man.id) || c.tl !== line || c.kind) {
        const keep = { mint: c.mint, at: c.at, par: c.par || '', tf: c.tf, box: c.box, ed: 'mini', tour: c.tour, season: c.season, dogNo: c.dogNo };
        for (const k of Object.keys(c)) delete c[k];
        Object.assign(c, man, keep, { club: cl, tl: line, tvs: vs }); if (!c.box) delete c.box; if (!c.dogNo) delete c.dogNo; changed = true;
      }
    }
    if (done && !c.kind) { c.tf.lock = 1; locked.push(c); changed = true; }
  }
  if (locked.length) await kv.put(CARDS_REG + CARDS_SEASON + ':' + locked[0].mint + ':fill:' + id, JSON.stringify({ at: Date.now(), who: id, name: B.name || '', src: 'mini filled: ' + locked[0].tf.slug, cards: locked.map(cardSlim) })).catch(() => {});
  return changed;
}
// what the card record keeps of each card: enough to tell it apart and know what it was, without the stat lines
const cardSlim = (c) => { const o = {}; for (const k of ['mint', 'kind', 'id', 'n', 'pos', 'par', 'ed', 'set', 'no', 'rare', 'serial', 'hawtNo', 'starNo', 'santaNo', 'dtNo', 'leftyNo', 'parkNo', 'vis', 'rc', 'nw', 'season', 'at']) if (c && c[k] != null && c[k] !== '') o[k] = c[k]; if (c && ['dt', 'lefty', 'park', 'tk'].includes(c.g)) o.g = c.g;
  if (c && c.club) o.club = c.club.t; if (c && c.p) o.p = c.p.id; if (c && c.c && c.kind === 'bat') o.c = c.c.id; return o; };
async function cardsRoute(req, env) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env); if (!kv) return out({ ok: false, error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const read = async (id) => { try { return JSON.parse((await kv.get('cards:' + id)) || 'null') || { cards: [], kept: {}, xmas: {} }; } catch (e) { return { cards: [], kept: {}, xmas: {} }; } };
  const pub = (B, id) => ({ id, name: B.name || '', cards: B.cards, kept: B.kept, keptm: B.keptm || {}, xmas: B.xmas, star: B.star || 0, legends: B.legends || null, santa: B.santa || null, dt: B.dt || null, lefty: B.lefty || null, park: B.park || null, tk: B.tk || {}, qt: CARDS_QT });
  const url = new URL(req.url);
  if (req.method === 'GET') { const id = String(url.searchParams.get('id') || '').replace(/[^0-9a-f]/g, '').slice(0, 12); if (!id) return out({ ok: false, error: 'Which binder?' }, 400); const B0 = await read(id); if (await cardsTourFill(kv, id, B0).catch(() => false)) await kv.put('cards:' + id, JSON.stringify(B0)).catch(() => {}); return out(Object.assign({ ok: true }, pub(B0, id), await cardsRoom(kv, id, B0)), 200, { 'cache-control': 'public, max-age=60' }); }
  if (req.method !== 'POST') return out({ ok: false, error: 'GET or POST only.' }, 405);
  const b = await req.json().catch(() => ({}));
  // 600 an hour per address (was 120): phones on the same carrier can share one address, and a party night is ~15 taps each
  if (!(await clanLimit(env, req, 'cards', 600))) return out({ ok: false, error: 'Too many tries from here. Wait an hour.' }, 429);
  // 🔑 sign-in: Tournament Central checks the SB Alerts sign-in once, then the answer (binder id + clubs, never the email) is
  // kept 20 minutes, so a rip-party rush isn't one Apps Script call per tap. If Tournament Central can't answer at all, say
  // "busy" (not "sign in again", which would make the page forget the sign-in).
  const em = String(b.email || '').slice(0, 160), kk = String(b.k || '').slice(0, 160);
  const hx = async (t) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))).map((x) => x.toString(16).padStart(2, '0')).join('');
  const ck = 'cardsme:' + (await hx('me|' + em.toLowerCase() + '|' + kk)).slice(0, 24);
  let who = null; try { who = JSON.parse((await kv.get(ck)) || 'null'); } catch (e) { }
  if (!who) {
    const me = await call(env, 'tourney', { do: 'me', city: 'alerts:', email: em, k: kk, via: 'web' });
    if (!me) return out({ ok: false, busy: true, error: 'SmallBall.club is busy right now. Try again in a few seconds.' });
    if (!me.ok || !me.email) return out({ ok: false, error: me.error || 'Sign in again.' });
    who = { id: (await hx('cards|' + String(me.email).toLowerCase())).slice(0, 12), clubs: (me.clubs || []).map(String) };
    await kv.put(ck, JSON.stringify(who), { expirationTtl: 1200 }).catch(() => {});
  }
  const id = who.id;
  const mine = who.clubs.slice(0, CARDS_MAX_CLUBS);
  const B = await read(id), now = Date.now(), CARDS_XMAS = await cardsGoAt(kv);   // when the rip party started (2099 = not yet)
  // KV takes one write a second per key: a quick second tap can be refused, so wait a moment and try once more
  const save = async () => { const v = JSON.stringify(B); try { await kv.put('cards:' + id, v); } catch (e) { await new Promise((r) => setTimeout(r, 1100)); await kv.put('cards:' + id, v); } };
  // 📜 the card record (Benton, Dec 22: "Need a record of every card ever in circulation"): every pack or card handed out is
  // written once, as its own KV key (cards:reg:<season>:<first serial>:<binder>), never changed afterwards. Later trades can
  // add new entries. Who = the binder id + the name on the binder (never an email). One write per pack, so a rush stays quick.
  const reg = (cards, src) => kv.put(CARDS_REG + CARDS_SEASON + ':' + ((cards[0] && cards[0].mint) || 'x' + now) + ':' + id,
    JSON.stringify({ at: now, who: id, name: B.name || '', src, cards: cards.map(cardSlim) })).catch(() => {});
  // cards saved before the record started are written once per binder, the first time its owner signs in again
  if (!B.reg0 && B.cards && B.cards.length) { await kv.put(CARDS_REG + CARDS_SEASON + ':fill:' + id, JSON.stringify({ at: now, who: id, name: B.name || '', src: 'before the record', cards: B.cards.map(cardSlim) })).catch(() => {}); B.reg0 = now; await save().catch(() => {}); }
  else if (!B.reg0) B.reg0 = now;
  if (await cardsTourFill(kv, id, B).catch(() => false)) await save().catch(() => {});
  // every saved card gets its own serial number, counted across everyone (Slip: "unique between teams and cards")
  // 🔢 Numbers that must never repeat (serials, the Santa cards, the HAWT DOGs, the Christmas Stars, a club's 1 of 1) are taken
  // one at a time under Tournament Central's lock (cardTake_). KV alone can lag up to a minute between Cloudflare locations, so in a
  // rip-party rush two people could get the same number or an 11th Santa card. KV keeps a copy (the floor, and the fallback if the
  // script can't be reached). take() gives the first number taken, or 0 when max is reached.
  // takeMany asks for several counters in ONE call (a Christmas pack needs its serials plus maybe a HAWT DOG, a 1 of 1, a Star and
  // a Santa), so a rush puts one Tournament Central call per pack. The KV copies are best effort: KV refuses a second write to
  // the same key within a second, and a busy counter must never fail the pack.
  const takeMany = async (L) => {
    for (const x of L) if (x.floor == null) x.floor = Number(await kv.get('cards:' + x.k)) || 0;
    const r = await call(env, 'tourney', { via: 'cardtake', takes: L.map((x) => ({ key: x.k, n: x.n, max: x.max || 0, floor: x.floor })) });
    const good = r && r.ok && Array.isArray(r.starts) && r.starts.length === L.length;
    return Promise.all(L.map(async (x, i) => {
      const st = good ? Number(r.starts[i]) || 0 : x.max && x.floor + x.n > x.max ? 0 : x.floor + 1;
      if (st && x.mirror !== false) await kv.put('cards:' + x.k, String(st + x.n - 1)).catch(() => {});
      return st;
    }));
  };
  const take = async (k, n, max, floor, mirror = true) => (await takeMany([{ k, n, max, floor, mirror }]))[0];
  const mint = async (cards) => { const n = await take('mint:' + CARDS_SEASON, cards.length); cards.forEach((c, i) => { c.mint = n + i; }); };
  // ⛰ which of your clubs is on the Hill or the Farm right now (docs/hill/board.json, any clubId on the ladder, the Ace, the Farm)
  const hillMine = async () => { const H = await getJson('hill/board.json'), ids = new Set(); const walk = (o) => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) { if (k === 'clubId' && v) ids.add(String(v)); else walk(v); } };
    if (H) walk([H.ace, H.ladder, H.farm]); return mine.find((c) => ids.has(c)) || ''; };
  // 🎟 mini packs you can rip now: one per tournament your club is entered in (Benton, Dec 22: "Mini packs for tournament sign ups")
  const minisFor = async () => { const out = []; for (const T of await cardsTourList()) { if ((B.mini || {})[T.slug]) continue; const c = mine.find((x) => T.clubs.includes(x)); if (c) out.push({ slug: T.slug, name: T.name, club: c }); } return out; };
  const hillView = async () => ({ hill: B.hill || null, hillClub: B.hill ? '' : await hillMine(), minis: await minisFor().catch(() => []), miniDone: B.mini || {} });
  const view = async (extra) => out(Object.assign({ ok: true, clubs: mine, ...(await hillView()), ...(await cardsRoom(kv, id, B)), ...(extra || {}), rule: CARDS_KEEP, xmasAt: CARDS_XMAS, xmasEnd: CARDS_XMAS_END, xmasN: CARDS_XMAS_N, xmasOwn: CARDS_XMAS_OWN, now }, pub(B, id)));
  // 🎁 one-of-a-kind cards given to a person (Benton, Dec 22: "Holographic needs to go to Mo"): lands in the binder of
  // whoever signs in with one of the listed clubs, once ever (KV cards:gift:<key> holds the binder id it went to)
  for (const G of CARDS_GIFTS) {
    if (!G.clubs.some((c) => mine.includes(c)) || (B.gifts || {})[G.key]) continue;
    const kG = 'cards:gift:' + G.key, got = await kv.get(kG); if (got && got !== id) continue;
    if (!got && !(await take('giftn:' + G.key, 1, 1, 0, false))) continue;   // only ever one, even if two of Mo's sign-ins land at once
    const c = Object.assign({}, G.card, { at: new Date(now).toISOString() }); await mint([c]);
    B.cards.push(c); B.gifts = Object.assign({}, B.gifts, { [G.key]: now }); await save(); await kv.put(kG, id); await reg([c], 'gift:' + G.key);
  }
  // 🎟 ticket cards waiting for one of your clubs. Any trouble here leaves the rest of the sign-in alone; the card is tried again next time.
  try {
    for (const T of await tkOpen(kv)) {
      if (!mine.includes(String(T.club)) || (B.tk || {})[T.id]) continue;
      const kG = 'cards:tkg:' + T.id, got = await kv.get(kG); if (got && got !== id) continue;
      if (!got) { if (!(await take('tkn:' + T.id, 1, 1, 0, false))) continue; await kv.put(kG, id); }   // only ever one binder, even if two sign-ins land at once
      const c = tkCard(T, new Date(now).toISOString()); await mint([c]);
      B.cards.push(c); B.tk = Object.assign({}, B.tk, { [T.id]: { at: now } }); await save(); await reg([c], 'ticket:' + T.id);
    }
  } catch (e) { }
  if (String(b.do) === 'me') return view();
  // 🎟 redeem a ticket card (once): the ticket goes to one of your clubs, or to someone else
  if (String(b.do) === 'tkredeem') {
    const tid = String(b.tk || ''), S = (B.tk || {})[tid], T = S && await tkJson(kv, 'cards:tk:' + tid); if (!S || !T) return out({ ok: false, error: 'That card isn\'t in your binder.' });
    if (T.void) return out({ ok: false, error: 'Slip took this card back. Ask him on Discord if that looks wrong.' });
    const kR = 'cards:tkr:' + tid; if (S.red || await kv.get(kR)) return out({ ok: false, error: 'Already redeemed. Slip will send it.' });
    const rg = ['random', 'pick'].includes(String(b.regift)) ? String(b.regift) : '', who = String(b.who || '').replace(/[<>]/g, '').trim().slice(0, 60), to = String(b.to || '');
    if (rg === 'pick' && !who) return out({ ok: false, error: 'Type who should get it.' });
    if (!rg && !mine.includes(to)) return out({ ok: false, error: 'Pick one of your clubs to send it to.' });
    S.red = Object.assign(rg ? { regift: rg, who: rg === 'pick' ? who : '', at: now } : { to, at: now }, b.dbl ? { dbl: 1 } : {});
    await kv.put(kR, JSON.stringify(Object.assign({ name: B.name || '' }, S.red))); await save();
    return view();
  }
  // 📦 move a card into the extras box (to make room) or back into the binder (if there's room). Traded-in cards can't be boxed here.
  if (String(b.do) === 'box' || String(b.do) === 'unbox') {
    const c = (B.cards || []).find((x) => cardTid(x) === String(b.card || '')); if (!c) return out({ ok: false, error: 'That card isn\'t in your binder.' });
    if (String(b.do) === 'box') c.box = 1;
    else if (c.box) { if (now >= CARDS_CAP_AT && cardsUsed(B, await cardsMv(kv, id)) >= cardsCap(B)) return out({ ok: false, full: true, error: 'Your binder is full. Move a card to the extras box or add pages first.' }); delete c.box; }
    await save(); return view();
  }
  // ➕ more binder pages for Club Bucks from the Hill wallet. The Hill takes the money once per purchase id (rid), so a retry
  // after a lost answer is never charged twice; the bot only adds the room once the Hill says ✅.
  if (String(b.do) === 'capme' || String(b.do) === 'buycap') {
    const buy = String(b.do) === 'buycap', n = Number(b.n);
    if (buy && !CARDS_CAP_UPS.some((u) => u[0] === n)) return out({ ok: false, error: 'Pick +100, +250 or +500 slots.' });
    if (buy && !(await clanLimit(env, req, 'cardcap', 20))) return out({ ok: false, error: 'Too many tries from here. Wait an hour.' }, 429);
    const me = await call(env, 'tourney', { do: 'me', city: 'alerts:', email: em, k: kk, via: 'web' });
    if (!me) return out({ ok: false, busy: true, error: 'SmallBall.club is busy right now. Try again in a few seconds.' });
    if (!me.ok || !me.email) return out({ ok: false, error: me.error || 'Sign in again.' });
    const rid = id + '-' + (Number(B.capn) || 0);
    const h = await call(env, 'hill', buy ? { via: 'alerts', action: 'binderbuy', email: me.email, n, rid, no_reply: true } : { via: 'alerts', action: 'binderme', email: me.email, no_reply: true });
    const said = String((h && h.content) || ''), wallet = (h && h.data) || null;
    if (!buy) return out({ ok: !!wallet, wallet, error: wallet ? '' : 'The Hill didn\'t answer. Try again in a minute.' });
    if (!/^✅/.test(said)) return out({ ok: false, wallet, error: said.replace(/^❌\s*/, '') || 'The Hill didn\'t answer. Nothing was bought. Try again in a minute.' });
    B.capx = (Number(B.capx) || 0) + n; B.capn = (Number(B.capn) || 0) + 1; B.caplog = (B.caplog || []).concat([{ n, at: now }]).slice(-20); await save();
    return view({ wallet, said });
  }
  if (String(b.do) === 'legends') {   // 🏆 one Legends team pack each (Slip, Dec 22: "One legends team pack rip"), a bonus on top of the 5
    // A legendary club (3+ PL1 titles in hogziller's Record Book, docs/cards/sets.json) picked by the server: up to 4 of its title
    // seasons, its Great Owner card if it has one, and a SmallBall Lore card. The last card is its Legends holo (its best title).
    if (now < CARDS_XMAS) return out({ ok: false, error: 'Your Legends pack opens when the rip party starts. Slip will turn it on live.' });
    if (now >= CARDS_XMAS_END) return out({ ok: false, error: 'The Christmas Edition ran from Christmas Eve to New Year\'s Day. See you next season!' });
    if (B.legends) return out({ ok: false, error: 'You already ripped your Legends pack.' });
    const S = await getJson('cards/sets.json'), set = (k) => (((S && S.sets) || []).find((x) => x.id === k) || {}).cards || [];
    const champs = set('champs'), owners = set('owners'), lore = set('lore'), by = {};
    champs.forEach((c) => { (by[c.club] = by[c.club] || []).push(c); });
    const teams = Object.values(by).filter((l) => l.length >= 3); if (!teams.length) return out({ ok: false, error: 'Couldn\'t read the Legends sets. Try again in a minute.' });
    const rnd = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296, shuf = (a) => a.map((x) => [rnd(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    const T = teams[Math.floor(rnd() * teams.length)], ct = T[0].club, cn = T[0].name;
    const best = T.slice().sort((a, b) => (b.tag === 'Dynasty') - (a.tag === 'Dynasty') || (b.rare === 'gold') - (a.rare === 'gold') || b.season - a.season)[0];
    const at = new Date(now).toISOString(), L = (c, setName, par) => ({ kind: 'leg', set: setName, no: c.no, id: c.no, n: c.name, line: c.line || '', tag: c.tag || '', img: c.img || '', when: c.when || (c.season ? 'Season ' + c.season : ''), owner: c.owner || '', rare: c.rare || 'base', par, ed: 'legends', club: { t: c.club || 0, n: c.clubName || (c.club ? cn : 'SmallBall'), st: 0 }, at });
    const pack = shuf(T.filter((c) => c !== best)).slice(0, 4).map((c) => L(c, 'PL1 Champions', ''));
    const own = owners.find((o) => String(o.club) === String(ct)); if (own) pack.push(L(own, 'All-time Great Owners', own.rare === 'gold' ? 'gold' : ''));
    if (lore.length) pack.push(L(lore[Math.floor(rnd() * lore.length)], 'SmallBall Lore', ''));
    const booth = set('booth'); if (booth.length) { const c = booth[Math.floor(rnd() * booth.length)]; pack.push(L(c, 'SBSN Booth', c.rare === 'gold' ? 'gold' : '')); }   // 🎙 one SBSN Booth card (Slip, Dec 22)
    pack.push(L(best, 'PL1 Champions', 'holo'));
    await mint(pack); await cardsPlace(kv, id, B, pack, now); B.cards.push(...pack); B.legends = { t: ct, n: cn, at: now }; await save(); await reg(pack, 'legends:' + ct);
    return out(Object.assign({ ok: true, pack, team: { t: ct, n: cn, titles: T.length }, ...(await hillView()), ...(await cardsRoom(kv, id, B)), clubs: mine, rule: CARDS_KEEP, xmasAt: CARDS_XMAS, xmasEnd: CARDS_XMAS_END, xmasN: CARDS_XMAS_N, xmasOwn: CARDS_XMAS_OWN, now }, pub(B, id)));
  }
  if (String(b.do) === 'hill') {   // ⛰ one Hill bonus pack per person for playing on the Hill or the Farm (Benton, Dec 22: "Bonus pack for hill players. And when you signup on the hill")
    // 8 cards: 6 men from your Hill club (the last one its holo), one 👑 Hill King owner card and one ⛰ Hill/Farm classic game.
    // Once per person (B.hill) and once per Hill club ever (KV cards:hill:<club>), so a second email can't rip the same club again.
    if (now < CARDS_XMAS) return out({ ok: false, error: 'Your Hill pack opens when the rip party starts. Slip will turn it on live.' });
    if (B.hill) return out({ ok: false, error: 'You already ripped your Hill pack.' });
    const hc = await hillMine(); if (!hc) return out({ ok: false, error: 'Hill packs are for clubs on the Hill or the Farm. Sign a club up at smallball.club/hill/, add it to your SB Alerts clubs, and come back.', needHill: true });
    const kH = 'cards:hill:' + hc, gotH = await kv.get(kH); if (gotH && gotH !== id) return out({ ok: false, error: 'That club\'s Hill pack has already been ripped.' });
    const HP = await getJson('cards/packs/' + CARDS_SEASON + '/' + hc + '.json'); if (!HP || !HP.men || !HP.men.length) return out({ ok: false, error: 'Couldn\'t read your Hill club\'s cards. Try again in a minute.' });
    const S = await getJson('cards/sets.json'), set = (k) => (((S && S.sets) || []).find((x) => x.id === k) || {}).cards || [];
    const rnd = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296, shuf = (a) => a.map((x) => [rnd(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    const at = new Date(now).toISOString(), club = { t: HP.club.t, n: HP.club.n, st: HP.club.st }; if (HP.club.hat != null) { club.hat = HP.club.hat; club.uni = HP.club.uni; }
    const men = shuf(HP.men).slice(0, 6).map((m, i, a) => Object.assign({}, m, { par: i === a.length - 1 ? 'holo' : rnd() < 0.08 ? 'ref' : '', ed: 'hill', club, season: CARDS_SEASON, at }));
    const L = (c, setName) => ({ kind: 'leg', set: setName, no: c.no, id: c.no, n: c.name, line: c.line || '', tag: c.tag || '', img: c.img || '', when: c.when || (c.season ? 'Season ' + c.season : ''), owner: c.owner || '', rare: c.rare || 'base', par: '', ed: 'hill', club: { t: c.club || 0, n: c.clubName || 'SmallBall', st: 0 }, at });
    const kings = set('today').filter((c) => /Hill King/.test(c.tag || '') || (c.tags || []).includes('Hill King')), games = set('classics').filter((c) => c.tag === 'Hill' || c.tag === 'Farm');
    const pack = men.slice(0, -1);
    if (games.length) pack.splice(2, 0, L(games[Math.floor(rnd() * games.length)], 'Classic Games'));
    if (kings.length) pack.push(L(kings[Math.floor(rnd() * kings.length)], 'Playing Today'));
    pack.push(men[men.length - 1]);
    await mint(pack); await cardsPlace(kv, id, B, pack, now); B.cards.push(...pack); B.hill = { t: hc, n: club.n, at: now }; await save(); await kv.put(kH, id).catch(() => {}); await reg(pack, 'hill:' + hc);
    return out(Object.assign({ ok: true, pack, team: { t: club.t, n: club.n, hill: 1 }, ...(await hillView()), ...(await cardsRoom(kv, id, B)), clubs: mine, rule: CARDS_KEEP, xmasAt: CARDS_XMAS, xmasEnd: CARDS_XMAS_END, xmasN: CARDS_XMAS_N, xmasOwn: CARDS_XMAS_OWN, now }, pub(B, id)));
  }
  if (String(b.do) === 'mini') {   // 🎟 a 4-card mini pack for a tournament you're entered in (one per person per tournament, and per club)
    if (now < CARDS_XMAS) return out({ ok: false, error: 'Mini packs open when the rip party starts. Slip will turn it on live.' });
    const T = (await cardsTourList()).find((x) => x.slug === String(b.t || '')); if (!T) return out({ ok: false, error: 'That tournament hasn\'t started yet (or ended a while ago).' });
    if ((B.mini || {})[T.slug]) return out({ ok: false, error: 'You already ripped your ' + T.name + ' mini pack.' });
    const mc = mine.find((x) => T.clubs.includes(x)); if (!mc) return out({ ok: false, error: 'None of your SB Alerts clubs is entered in ' + T.name + '.' });
    const kM = 'cards:mini:' + T.slug + ':' + mc, gotM = await kv.get(kM); if (gotM && gotM !== id) return out({ ok: false, error: 'That club\'s mini pack has already been ripped.' });
    const MP = await getJson('cards/packs/' + CARDS_SEASON + '/' + mc + '.json'); if (!MP || !MP.men || !MP.men.length) return out({ ok: false, error: 'Couldn\'t read your club\'s cards. Try again in a minute.' });
    const rnd = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296, shuf = (a) => a.map((x) => [rnd(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    const at = new Date(now).toISOString(), club = { t: MP.club.t, n: MP.club.n, st: MP.club.st }; if (MP.club.hat != null) { club.hat = MP.club.hat; club.uni = MP.club.uni; }
    // the tournament card + 5 fill-in cards (best man = the holo, 2nd and 3rd best, 2 opponents); about 3 packs a tournament get
    // one of its 3 Hot Dogs (never on the holo)
    const tf = (k, i) => ({ slug: T.slug, club: mc, k, i, lock: 0 });
    // in the order they flip: 2nd and 3rd best, the 2 opponents, the holo, and the tournament card last
    const pack = [...[['best', 1, ''], ['best', 2, ''], ['opp', 0, ''], ['opp', 1, ''], ['best', 0, 'holo']].map(([k, i, par]) => ({ kind: 'tph', n: k === 'best' ? ['Your best man', 'Your 2nd best', 'Your 3rd best'][i] : 'Opponent card', par, ed: 'mini', tour: T.name, club, season: CARDS_SEASON, at, tf: tf(k, i) })),
      { kind: 'tour', n: club.n, tour: T.name, ed: 'mini', club, season: CARDS_SEASON, at, tf: tf('tour', 0), tr: { w: 0, l: 0, fin: '', path: [], nClubs: T.clubs.length } }];
    const dogTake = rnd() < CARDS_TDOGS / Math.max(CARDS_TDOGS, T.clubs.length) ? [{ k: 'tdog:' + T.slug, n: 1, max: CARDS_TDOGS }] : [];
    const [m0, dg] = await takeMany([{ k: 'mint:' + CARDS_SEASON, n: pack.length }, ...dogTake]); pack.forEach((c, i) => { c.mint = m0 + i; });
    if (dg) { const c = pack[Math.floor(rnd() * 4)]; c.par = 'dog'; c.dogNo = dg; }
    await cardsTourFill(kv, id, { cards: pack, name: B.name }).catch(() => {}); await cardsPlace(kv, id, B, pack, now); B.cards.push(...pack); B.mini = Object.assign({}, B.mini, { [T.slug]: { t: mc, at: now } }); await save(); await kv.put(kM, id).catch(() => {}); await reg(pack, 'mini:' + T.slug + ':' + mc);
    return out(Object.assign({ ok: true, pack, team: { t: club.t, n: club.n, mini: T.name }, ...(await hillView()), ...(await cardsRoom(kv, id, B)), clubs: mine, rule: CARDS_KEEP, xmasAt: CARDS_XMAS, xmasEnd: CARDS_XMAS_END, xmasN: CARDS_XMAS_N, xmasOwn: CARDS_XMAS_OWN, now }, pub(B, id)));
  }
  // 🎁 redeem a prize card (once): send the real prize to one of your clubs, or pass it on (Benton, Dec 23: "Offer to regift it
  // to someone random or suggest someone"), and optionally ➕ Double it (they donate one more so another owner gets one too).
  // do 'redeem' = Santa (older pages), 'dtredeem' = Golden DT, 'giftredeem' + g = any of CARDS_PRIZE.
  if (['redeem', 'dtredeem', 'giftredeem'].includes(String(b.do))) {
    const g = b.do === 'redeem' ? 'santa' : b.do === 'dtredeem' ? 'dt' : String(b.g || ''), P = CARDS_PRIZE[g];
    if (!P) return out({ ok: false, error: 'Unknown card.' });
    const S = B[g]; if (!S) return out({ ok: false, error: 'You don\'t have a ' + P.n + ' card.' });
    if (S.red) return out({ ok: false, error: 'Already redeemed. Slip will send it.' });
    const rg = ['random', 'pick'].includes(String(b.regift)) ? String(b.regift) : '', who = String(b.who || '').replace(/[<>]/g, '').trim().slice(0, 60);
    if (rg === 'pick' && !who) return out({ ok: false, error: 'Type who should get it.' });
    const rc = String(b.to || ''); if (!rg && !mine.includes(rc)) return out({ ok: false, error: 'Pick one of your clubs to send it to.' });
    const sk = CARDS_QT.includes(String(b.skill)) ? String(b.skill) : ''; if (P.skill && !rg && !sk) return out({ ok: false, error: 'Pick a skill.' });
    // each redemption is its own KV key (cards:<g>:<season>:r:<binder>), so two people redeeming at once can't write over each other
    const kR = 'cards:' + g + ':' + CARDS_SEASON + ':r:' + id; if (await kv.get(kR)) return out({ ok: false, error: 'Already redeemed.' });
    S.red = rg ? { regift: rg, who: rg === 'pick' ? who : '', at: now } : Object.assign({ to: rc, at: now }, P.skill ? { skill: sk } : {});
    if (b.dbl) S.red.dbl = 1;
    await save();
    await kv.put(kR, JSON.stringify(Object.assign({ id, no: S.no, name: B.name || '', at: now }, S.red)));
    return view();
  }
  let t = String(b.club || '').replace(/\D/g, '').slice(0, 9);
  const opened = Object.keys(B.xmas || {}).length, ownDone = mine.filter((c) => B.xmas[c] > 0).length, ownLeft = mine.length ? Math.max(0, CARDS_XMAS_OWN - ownDone) : 0;
  if (String(b.do) === 'xmas' && b.league) {   // a 🎁 pack of another club, picked by the server: mostly the clubs you play the most
    if (now < CARDS_XMAS) return out({ ok: false, error: 'Your Christmas packs open when the rip party starts. Slip will turn it on live.' });
    if (now >= CARDS_XMAS_END) return out({ ok: false, error: 'The Christmas Edition ran from Christmas Eve to New Year\'s Day. See you next season!' });
    if (opened + ownLeft >= CARDS_XMAS_N) return out({ ok: false, error: ownLeft ? 'Rip your own club\'s pack too: pick one of your clubs.' : 'You\'ve had all your Christmas packs.' });
    // docs/cards/opponents.json (scripts/cards-opponents.mjs): each club's most-played opponents + clubs active in the last 7 days
    const OP = await getJson('cards/opponents.json'), ok = (c) => c && !B.xmas[c] && !mine.includes(String(c)), w = {};
    for (const c of mine) for (const [x, n] of ((OP && OP.o && OP.o[c]) || [])) if (ok(x)) w[x] = (w[x] || 0) + n;
    const rnd0 = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296, ws = Object.entries(w), tot = ws.reduce((a, x) => a + x[1], 0);
    if (ws.length && rnd0() < CARDS_OPP_P) { let r = rnd0() * tot; for (const [x, n] of ws) { r -= n; if (r <= 0) { t = String(x); b.opp = 1; break; } } if (!t) { t = String(ws[0][0]); b.opp = 1; } }
    else {
      let pool = ((OP && OP.act) || []).filter(ok);
      if (!pool.length) { const I = await getJson('cards/packs/' + CARDS_SEASON + '/index.json'); pool = ((I && I.c) || []).filter((c) => c[3] >= 9).map((c) => c[0]).filter(ok); }
      if (!pool.length) return out({ ok: false, error: 'Couldn\'t find a pack. Try again in a minute.' });
      t = String(pool[Math.floor(rnd0() * pool.length)]);
    }
    b.lg = 1;
  }
  if (!t) return out({ ok: false, error: 'Which club?' }, 400);
  const P = await getJson('cards/packs/' + CARDS_SEASON + '/' + t + '.json');
  if (!P || !P.men || !P.men.length) return out({ ok: false, error: 'That club has no Christmas pack.' });
  const club = { t: P.club.t, n: P.club.n, st: P.club.st }; if (P.club.hat != null) { club.hat = P.club.hat; club.uni = P.club.uni; }
  const freeze = (m, par, ed) => Object.assign({}, m, { par, ed, club, season: CARDS_SEASON, at: new Date(now).toISOString() });
  const rnd = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
  // ✨ holos are random (Slip, Dec 22: "Random Holos for now. That's how it makes it special"). For your own club the server
  // draws your holo once and keeps it (B.hp), so a preview shows the same holo every rip and nobody re-rips for a favourite.
  const myHolo = async () => { B.hp = B.hp || {}; let m = P.men.find((x) => x.id === B.hp[t]); if (!m) { m = P.men[Math.floor(rnd() * P.men.length)]; B.hp[t] = m.id; await save(); } return m; };
  if (String(b.do) === 'holo') {
    if (!mine.includes(t)) return out({ ok: true, holo: null });
    return out({ ok: true, holo: (await myHolo()).id });
  }
  if (String(b.do) === 'keep') {
    if (CARDS_KEEP === 'own' && !mine.includes(t)) return out({ ok: false, error: 'You can keep the holo from your own clubs\' packs. Add ' + club.n + ' to your SB Alerts clubs first.', needClub: true });
    const holo = await myHolo(), k = CARDS_SEASON + '|' + t;
    if (B.kept[k]) return out({ ok: false, error: 'You already kept ' + club.n + '\'s holo.' });
    if (CARDS_KEEP === 'own' && !mine.includes(t)) return out({ ok: false, error: 'You can keep the holo from your own clubs\' packs. Add ' + club.n + ' to your SB Alerts clubs first.', needClub: true });
    if (CARDS_KEEP === 'one' && Object.keys(B.kept).length) return out({ ok: false, error: 'You already kept your one holo.' });
    const c = freeze(holo, 'holo', 'preview'); await mint([c]); await cardsPlace(kv, id, B, [c], now); B.cards.push(c); B.kept[k] = holo.id; await save(); await reg([c], 'keep:' + t); return view();
  }
  if (String(b.do) === 'keepman') {   // ⭐ keep a regular from your own club's preview pack (Slip: "Let them keep any regulars they want too").
    // Always the plain version: the preview's Refractors and Golds are rolled in the page, so re-ripping can't farm shiny cards.
    const m = P.men.find((x) => String(x.id) === String(b.man)); if (!m) return out({ ok: false, error: 'That man isn\'t in ' + club.n + '\'s pack.' });
    if (!mine.includes(t)) return out({ ok: false, error: 'You can keep cards from your own clubs\' packs. Add ' + club.n + ' to your SB Alerts clubs first.', needClub: true });
    B.keptm = B.keptm || {}; const k = CARDS_SEASON + '|' + m.id;
    if (B.cards.some((c) => c.elf && String(c.id) === String(m.id))) return out({ ok: false, error: 'The elves swapped ' + m.n + ' with another owner. Trade to get him back!' });
    if (B.keptm[k]) return out({ ok: false, error: 'You already kept ' + m.n + '.' });
    const c = freeze(m, '', 'preview'); await mint([c]); await cardsPlace(kv, id, B, [c], now); B.cards.push(c); B.keptm[k] = 1; await save(); await reg([c], 'keepman:' + t); return view();
  }
  if (String(b.do) === 'xmas') {
    if (now < CARDS_XMAS) return out({ ok: false, error: 'Your Christmas packs open when the rip party starts. Slip will turn it on live.' });
    if (now >= CARDS_XMAS_END) return out({ ok: false, error: 'The Christmas Edition ran from Christmas Eve to New Year\'s Day. See you next season!' });
    if (!b.lg && !mine.includes(t)) return out({ ok: false, error: 'Christmas packs are for the clubs on your SB Alerts list.', needClub: true });
    if (!b.lg && ownDone >= CARDS_XMAS_OWN) return out({ ok: false, error: 'You already ripped your own club\'s Christmas pack. The rest come from other clubs: trade for more of your own men!' });
    if (B.xmas[t]) return out({ ok: false, error: 'You already opened ' + club.n + '\'s Christmas pack.' });
    const holo = P.men[Math.floor(rnd() * P.men.length)];   // ✨ a random holo
    const rest = P.men.filter((m) => m !== holo).map((m) => [rnd(), m]).sort((x, y) => x[0] - y[0]).map((x) => x[1]).slice(0, CARDS_PACK - 1);
    const pulled = rest.map((m) => { const r = rnd(); return r < 0.02 ? Object.assign(freeze(m, 'gold', 'xmas'), { serial: 1 + Math.floor(rnd() * 50) }) : freeze(m, r < 0.05 ? 'dog' : r < 0.10 ? 'ref' : r < 0.15 ? 'sweater' : '', 'xmas'); });   // Benton, Dec 22: "a little more realistic": gold 2%, Hot Dog 3%, Refractor 5%, Ugly Sweater 5% (was 4/6/10/8), so a pack is the holo plus one or two surprises   // 🧶 Ugly Sweater about 1 in 12 (Christmas packs only)   // 🌭 Hot Dog about 1 in 16 (Slip: "more common regular hot dog")
    pulled.push(freeze(holo, 'holo', 'xmas'));
    // 🧝 the elves mixed up the packs (Benton, Dec 23: "3 missing. Straight 1 to 1 swaps"): 3 men of your own club's pack are marked,
    // as plain cards, and the trading relay swaps each one with a different owner (sbsn-live tElves). Men you don't have yet go first.
    const elf = []; if (!b.lg) {
      const has = new Set(B.cards.filter((c) => !c.kind && c.club && String(c.club.t) === t).map((c) => String(c.id)));
      for (const c of pulled.filter((x) => x.par !== 'holo').map((x) => [has.has(String(x.id)) ? 1 : 0, rnd(), x]).sort((x, y) => x[0] - y[0] || x[1] - y[1]).slice(0, CARDS_ELF_N).map((x) => x[2])) { c.par = ''; delete c.serial; c.elf = 1; elf.push(c); }
    }
    pulled.forEach((c) => { if (!c.elf && rnd() < CARDS_VIS_P) c.vis = CARDS_VIS[Math.floor(rnd() * CARDS_VIS.length)]; });
    // 🍪 Cookies & Milk: the club's pitcher and catcher together
    const pit = P.men.filter((m) => m.pit).sort((x, y) => (y.g || 0) - (x.g || 0))[0], cat = P.men.filter((m) => m.pos === 'C').sort((x, y) => (y.g || 0) - (x.g || 0))[0];
    if (pit && cat && rnd() < CARDS_BAT_P) pulled.splice(Math.max(0, pulled.length - 1), 0, { kind: 'bat', id: 'CM-' + t, n: 'Cookies & Milk', p: freeze(pit, '', 'xmas'), c: freeze(cat, '', 'xmas'), club, ed: 'xmas', season: CARDS_SEASON, at: new Date(now).toISOString() });
    // the limited cards this pack might get, then every number in one Tournament Central call
    const ok1 = 'cards:one:' + CARDS_SEASON + ':' + t;   // each club has exactly one 1 of 1, and the first lucky pack gets it
    const wantH = rnd() < CARDS_HAWT_P, want1 = rnd() < CARDS_ONE_P && !(await kv.get(ok1)), wantS = opened + 1 >= CARDS_XMAS_N && !B.star, wantQ = !B.santa && rnd() < CARDS_SANTA_P;
    let dtFor = 0; if (!B.dt) for (const c of mine) { const h = (await hx('dtgift|' + c)).slice(0, 12), i = CARDS_DT_FOR.findIndex((L) => L.includes(h)); if (i >= 0) { dtFor = i + 1; break; } }
    const wantL = !B.lefty && rnd() < CARDS_LEFTY_P, wantP = !B.park && rnd() < CARDS_PARK_P;
    const wantD = !B.dt && (dtFor || (CARDS_DT_RANDOM > 0 && now >= CARDS_XMAS + CARDS_DT_AFTER && rnd() < CARDS_DT_P));
    const asks = [{ k: 'mint:' + CARDS_SEASON, n: pulled.length + (wantS ? 1 : 0) + (wantQ ? 1 : 0) + (wantD ? 1 : 0) + (wantL ? 1 : 0) + (wantP ? 1 : 0) }];
    if (wantH) asks.push({ k: 'hawt:' + CARDS_SEASON, n: 1, max: CARDS_HAWT_MAX, w: 'h' });
    if (want1) asks.push({ k: 'onen:' + CARDS_SEASON + ':' + t, n: 1, max: 1, floor: 0, mirror: false, w: '1' });
    if (wantS) asks.push({ k: 'star:' + CARDS_SEASON, n: 1, w: 's' });
    if (wantQ) asks.push({ k: 'santa:' + CARDS_SEASON, n: 1, max: CARDS_SANTA_MAX, w: 'q' });
    if (wantL) asks.push({ k: 'lefty:' + CARDS_SEASON, n: 1, max: CARDS_LEFTY_MAX, w: 'l' });
    if (wantP) asks.push({ k: 'park:' + CARDS_SEASON, n: 1, max: CARDS_PARK_MAX, w: 'p' });
    if (wantD) asks.push(dtFor ? { k: 'dtc' + dtFor + ':' + CARDS_SEASON, n: 1, max: 1, w: 'd' } : { k: 'dtr:' + CARDS_SEASON, n: 1, max: CARDS_DT_RANDOM, w: 'd' });
    const got = await takeMany(asks), num = (w) => got[asks.findIndex((x) => x.w === w)] || 0;
    const holoCard = pulled.find((c) => c.par === 'holo');
    if (num('h')) Object.assign(holoCard, { par: 'hawt', hawtNo: num('h'), hawtOf: CARDS_HAWT_MAX });
    if (num('1')) { const men = pulled.filter((c) => !c.kind && !c.elf && c !== holoCard), c = men[Math.floor(rnd() * men.length)]; c.par = 'one'; delete c.serial; await kv.put(ok1, id + '|' + c.id).catch(() => {}); }
    // 🌟 the super mega hit: rip all 5 packs and the 5th ends with your Christmas Star, your best man (your first club's holo)
    // in the Christmas Star frame, numbered in the order the stars were pulled. One per person.
    if (wantS) {
      let sm = P.men.find((m) => m.holo) || P.men[0], sc = club, OP0 = null; const own = mine.find((c) => B.xmas[c] || c === t);
      if (own && own !== t) { const OP = await getJson('cards/packs/' + CARDS_SEASON + '/' + own + '.json'); if (OP && OP.men && OP.men.length) { sm = OP.men.find((m) => m.holo) || OP.men[0]; sc = { t: OP.club.t, n: OP.club.n, st: OP.club.st }; OP0 = OP; } }
      if (OP0 && OP0.club.hat != null) { sc.hat = OP0.club.hat; sc.uni = OP0.club.uni; }
      const nS = num('s'); const st = Object.assign(freeze(sm, 'star', 'xmas'), { club: sc, starNo: nS, vis: 'santa' }); pulled.push(st); B.star = nS;
    }
    // 🎅 Santa Small's gift: a Quick Train ticket card, one per person, CARDS_SANTA_MAX in all
    if (num('q')) { const nQ = num('q'); B.santa = { no: nQ, at: now }; pulled.push({ kind: 'gift', id: 'SQ-' + nQ, n: 'Santa Small', santaNo: nQ, of: CARDS_SANTA_MAX, club, ed: 'xmas', season: CARDS_SEASON, at: new Date(now).toISOString() }); }
    // 🏆 a Golden Deluxe Trainer: the gifts are No. 1 to 3, any random ones come after
    if (num('d')) { const nD = dtFor || CARDS_DT_FOR.length + num('d'); B.dt = { no: nD, at: now }; pulled.push({ kind: 'gift', g: 'dt', id: 'DT-' + nD, n: 'Golden Deluxe Trainer', dtNo: nD, of: CARDS_DT_OF, club, ed: 'xmas', season: CARDS_SEASON, at: new Date(now).toISOString() }); }
    const iso = new Date(now).toISOString();
    if (num('l')) { const nL = num('l'); B.lefty = { no: nL, at: now }; pulled.push({ kind: 'gift', g: 'lefty', id: 'SQL-' + nL, n: 'Lefty Santa Small', leftyNo: nL, of: CARDS_LEFTY_MAX, club, ed: 'xmas', season: CARDS_SEASON, at: iso }); }
    if (num('p')) { const nP = num('p'); B.park = { no: nP, at: now }; pulled.push({ kind: 'gift', g: 'park', id: 'SP-' + nP, n: 'Stadium', parkNo: nP, of: CARDS_PARK_MAX, club, ed: 'xmas', season: CARDS_SEASON, at: iso }); }
    pulled.forEach((c, i) => { c.mint = got[0] + i; });   // a Santa that didn't come leaves one serial unused
    await cardsPlace(kv, id, B, pulled, now); B.cards.push(...pulled); B.xmas[t] = b.lg ? -now : now; await save(); await reg(pulled, (b.lg ? 'league:' : 'xmas:') + t);
    return out(Object.assign({ ok: true, pack: pulled, ...(elf.length ? { elf: { cards: elf, sig: await cardsElfSig(env, id, elf) } } : {}), opp: b.opp ? 1 : 0, ...(await hillView()), ...(await cardsRoom(kv, id, B)), clubs: mine, rule: CARDS_KEEP, xmasAt: CARDS_XMAS, xmasEnd: CARDS_XMAS_END, xmasN: CARDS_XMAS_N, xmasOwn: CARDS_XMAS_OWN, now }, pub(B, id)));
  }
  return out({ ok: false, error: 'Unknown action.' }, 400);
}

// 📋 Hold the Hill player feedback (Slip, Dec 15: "a Hill user feedback form": season length, rules liked/less liked and
// why, favorite and useless items, new item ideas to vote on). The page is smallball.club/hill/feedback/; no sign-in, one
// answer per browser (resending replaces it). Kept in KV 'hillfb' (newest 600).
//   POST /hill/feedback { do: 'send', id, a }   saves one answer sheet (8 an hour per address)
//   GET  /hill/feedback                         vote counts only (no names, no written answers), for "how others voted"
//   POST /hill/feedback { key, do: 'all' }      every answer, written ones included (admin key = SHARED_SECRET)
// Optional: set Worker variable HILLFB_CHANNEL (a channel ID) and each new answer also posts there.
const HFB_PICKS = ['season', 'plays', 'like', 'dislike', 'fav', 'okitems', 'useless', 'newitems', 'newyes', 'newmaybe', 'newno'];
const HFB_TEXT = ['season_other', 'like_note', 'dislike_why', 'fav_why', 'useless_why', 'newi_note', 'new_idea', 'other', 'name', 'club'];
// ⭐ Star Style Trial (Dec 19–24, 2026): Club Kit players try six star looks and vote for the kit's default.
//   POST /starvote { do: 'try'|'vote', id, v }   one row per kit (random id the kit keeps); 'vote' = final vote (can change until the end)
//   GET  /starvote                                 { n, t: final votes per style, tc: per color (🎨 Star colors, c in the POST), trying, ends }
const STARVOTE_STYLES = ['simple', 'pmt', 'pmc', 'art', 'arc', 'dec', 'dcc'], STARVOTE_COLORS = ['tier', 'gold', 'heat', 'level', 'mono'], STARVOTE_END = Date.parse('2026-12-24T17:00:00Z');
// 🗳 Leagues and Games page trial (Dec 22, 2026 – Jan 1, 2027 noon Mountain): Club Kit players vote New or Old on each page.
// One KV entry per kit ('pagevote:<id>', votes in its metadata), so two votes in the same minute can't overwrite each other.
//   POST /pagevote { id, leagues, games, note }   'new' | 'old' (or empty for a page not voted on yet); sending again replaces it
//   GET  /pagevote                                { n, t: { leagues: {new, old}, games: {new, old} }, starts, ends }: counts only
//   POST /pagevote { key, do: 'all' }             every row with its comment (admin key = SHARED_SECRET)
const PAGEVOTE_START = Date.parse('2026-12-23T03:00:00Z'), PAGEVOTE_END = Date.parse('2027-01-01T19:00:00Z');
// 🏆 SmallBall Fantasy (Slip, Dec 21 2026): managers save a season roster from smallball.club/fantasy/test/ after the alerts
// sign-in (Tournament Central do:'me', same as the Bet Board). Checked against the robot's own board.json + rules.json:
// level slots, pitchers, cap, men per club, active clubs. A man picked today scores from the NEXT Eastern day, so a pick can
// never grab points already on the board. GET /fantasy?s=<season> = every roster (team names only, no emails) for the robot.
const etDayNow = (plus) => new Date(Date.now() + (plus || 0) * 864e5).toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
async function fantasyRoute(req, env) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env); if (!kv) return out({ ok: false, error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const url0 = new URL(req.url);
  if (url0.searchParams.get('daily') || url0.pathname === '/fantasy/daily') return fantasyDaily(req, env, kv, out);
  const idx = await getJson('fantasy/index.json'); if (!idx || !idx.current) return out({ ok: false, error: 'Fantasy isn\'t open yet.' }, 503);
  const url = new URL(req.url), season = String(Number(url.searchParams.get('s')) || idx.current), key = 'fantasy:' + season;
  const read = async () => { try { return JSON.parse((await kv.get(key)) || '{}'); } catch (e) { return {}; } };
  const pub = (r) => ({ id: r.id, name: r.name, men: r.men, past: r.past || [], at: r.at, swaps: r.swaps || 0, swapLog: r.swapLog || [] });
  if (req.method === 'GET') { const all = await read(); return out({ season: +season, rosters: Object.values(all).map(pub) }, 200, { 'cache-control': 'public, max-age=60' }); }
  if (req.method !== 'POST') return out({ ok: false, error: 'GET or POST only.' }, 405);
  const b = await req.json().catch(() => ({}));
  if (!(await clanLimit(env, req, 'fantasy', 60))) return out({ ok: false, error: 'Too many tries from here. Wait an hour.' }, 429);
  const me = await call(env, 'tourney', { do: 'me', city: 'alerts:', email: String(b.email || '').slice(0, 160), k: String(b.k || '').slice(0, 160), via: 'web' });
  if (!me || !me.ok || !me.email) return out({ ok: false, error: (me && me.error) || 'Sign in again.' });
  const hb = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('fan|' + String(me.email).toLowerCase())));
  const id = Array.from(hb.slice(0, 6)).map((x) => x.toString(16).padStart(2, '0')).join('');
  const all = await read(), mine = all[id] || null;
  if (String(b.do) === 'me') return out({ ok: true, season: +season, roster: mine ? pub(mine) : null });
  if (String(b.do) !== 'save') return out({ ok: false, error: 'Unknown action.' }, 400);
  const [B, R] = await Promise.all([getJson('fantasy/' + season + '/board.json'), getJson('fantasy/rules.json')]);
  if (!B || !R) return out({ ok: false, error: 'Couldn\'t read the fantasy board. Try again in a minute.' });
  const RO = R.roster, cols = B.cols, ccols = B.ccols, I = (k) => cols.indexOf(k), CI = (k) => ccols.indexOf(k);
  const men = {}; for (const m of B.men) men[m[I('id')]] = m;
  const name = String(b.name || '').replace(/\s+/g, ' ').trim().slice(0, 32);
  if (name.length < 2) return out({ ok: false, error: 'Give your team a name.' });
  const pick = Array.isArray(b.men) ? b.men.slice(0, 20).map((x) => [Number(x && x[0]), Number(x && x[1])]) : [];
  if (pick.length !== RO.slots.length) return out({ ok: false, error: 'Fill all ' + RO.slots.length + ' slots.' });
  let spent = 0, pit = 0; const seen = {}, club = {};
  for (const [si, mid] of pick) {
    const sl = RO.slots[si], m = men[mid]; if (!sl || !m) return out({ ok: false, error: 'One of those men isn\'t on the board.' });
    if (seen[si] != null || Object.values(seen).includes(mid)) return out({ ok: false, error: 'Each slot once and each man once.' });
    seen[si] = mid;
    const c = B.clubs[m[I('t')]]; if (!c || !c[CI('active')]) return out({ ok: false, error: m[I('n')] + '\'s club isn\'t active right now.' });
    if (sl.lg.length && !sl.lg.includes(c[CI('lg')])) return out({ ok: false, error: m[I('n')] + ' can\'t go in the ' + sl.k + ' slot.' });
    club[m[I('t')]] = (club[m[I('t')]] || 0) + 1; if (club[m[I('t')]] > RO.perClub) return out({ ok: false, error: 'At most ' + RO.perClub + ' men from one club.' });
    spent += m[I('$')]; if (m[I('role')] === 'P') pit++;
  }
  if (R.price.cap && spent > R.price.cap) return out({ ok: false, error: 'That\'s $' + spent + ', over the $' + R.price.cap + ' cap.' });
  if (pit !== RO.pitchers) return out({ ok: false, error: 'Pick exactly ' + RO.pitchers + ' pitchers (you have ' + pit + ').' });
  // a man keeps his start day if he was already in that slot; anyone new scores from tomorrow (Eastern)
  const was = {}; ((mine && mine.men) || []).forEach((x) => { was[x[0] + ':' + x[1]] = x[2]; });
  const tomorrow = etDayNow(1), swaps = (mine ? mine.swaps || 0 : 0) + (mine ? pick.filter(([si, mid]) => !was[si + ':' + mid]).length : 0);
  // 🔁 Swap limit (Slip, Dec 21 "poke holes"): rules.roster.swapsPerWeek a week (Monday to Sunday, Eastern, by the day the
  // change starts). Free: your first roster, redoing a man who hasn't started yet, and replacing a man whose club went inactive.
  const oldBy = {}; ((mine && mine.men) || []).forEach((x) => { oldBy[x[0]] = x; });
  const charged = mine ? pick.filter(([si, mid]) => { const o = oldBy[si]; if (!o || o[1] === mid || o[2] >= tomorrow) return false;
    const om = men[o[1]], oc = om && B.clubs[om[I('t')]]; return !!(oc && oc[CI('active')]); }).length : 0;
  const wk = (d) => { const t = new Date(d + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 6) % 7)); return t.toISOString().slice(0, 10); };
  const log = ((mine && mine.swapLog) || []).filter((d) => wk(d) === wk(tomorrow)), perWeek = Number(RO.swapsPerWeek) || 0;
  if (perWeek && log.length + charged > perWeek) return out({ ok: false, error: 'That\'s ' + charged + ' swap' + (charged === 1 ? '' : 's') + ', and you have ' + Math.max(0, perWeek - log.length) + ' of ' + perWeek + ' left this week (they reset Monday). Swapping out a man whose club went inactive is free.' });
  const swapLog = log.concat(Array(charged).fill(tomorrow));
  if (Object.values(all).some((r) => r.id !== id && String(r.name).toLowerCase() === name.toLowerCase())) return out({ ok: false, error: 'Another team already has that name.' });
  // a man swapped out keeps what he scored for this team: [slot, id, from, until] (until = first day not counted)
  const keep = {}; pick.forEach(([si, mid]) => { keep[si + ':' + mid] = 1; });
  const past = ((mine && mine.past) || []).concat(((mine && mine.men) || []).filter((x) => !keep[x[0] + ':' + x[1]] && x[2] < tomorrow).map((x) => [x[0], x[1], x[2], tomorrow])).slice(-200);
  all[id] = { id, name, men: pick.map(([si, mid]) => [si, mid, was[si + ':' + mid] || tomorrow]), past, at: Date.now(), swaps, swapLog };
  await kv.put(key, JSON.stringify(all));
  return out({ ok: true, season: +season, roster: pub(all[id]), spent });
}
// ⚾ MLB Daily Dugout (Slip, Dec 21 2026): one lineup per Eastern day from MLB Lockout League clubs, checked against the
// robot's docs/fantasy/daily.json (pool + which clubs play that day) and rules.json daily. Picks for a day lock when it
// starts (midnight Eastern), so only days after today can be saved. Same alerts sign-in and manager id as the season game.
//   GET  /fantasy/daily            { days: { 'YYYY-MM-DD': [ { id, name, men:[manId], cap, at } ] } } (last 14 days + ahead)
//   POST /fantasy/daily { do: 'me'|'save', email, k, day, name, men:[manId], cap }
async function fantasyDaily(req, env, kv, out) {
  const key = 'fantasy:daily';
  const read = async () => { try { return JSON.parse((await kv.get(key)) || '{}'); } catch (e) { return {}; } };
  const readMol = async () => { try { return JSON.parse((await kv.get('fantasy:mol')) || '{}'); } catch (e) { return {}; } };
  if (req.method === 'GET') return out({ days: await read(), mol: await readMol() }, 200, { 'cache-control': 'public, max-age=60' });
  if (req.method !== 'POST') return out({ ok: false, error: 'GET or POST only.' }, 405);
  const b = await req.json().catch(() => ({}));
  if (!(await clanLimit(env, req, 'fantasy', 60))) return out({ ok: false, error: 'Too many tries from here. Wait an hour.' }, 429);
  const me = await call(env, 'tourney', { do: 'me', city: 'alerts:', email: String(b.email || '').slice(0, 160), k: String(b.k || '').slice(0, 160), via: 'web' });
  if (!me || !me.ok || !me.email) return out({ ok: false, error: (me && me.error) || 'Sign in again.' });
  const hb = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('fan|' + String(me.email).toLowerCase())));
  const id = Array.from(hb.slice(0, 6)).map((x) => x.toString(16).padStart(2, '0')).join('');
  const all = await read(), today = etDayNow(0);
  const mineAll = {}; for (const [d, list] of Object.entries(all)) { const e = (list || []).find((x) => x.id === id); if (e) mineAll[d] = e; }
  if (String(b.do) === 'me') { const mol = await readMol(), molMine = {}; for (const [d, list] of Object.entries(mol)) { const e = (list || []).find((x) => x.id === id); if (e) molMine[d] = e; }
    return out({ ok: true, today, picks: mineAll, mol: molMine }); }
  // ⬆⬇ More or Less: { do: 'mol', day, name, picks: { manId: 'm'|'l' } } against the robot's lines for that day (daily.json props)
  if (String(b.do) === 'mol') {
    const Dj = await getJson('fantasy/daily.json'); if (!Dj || !Dj.props) return out({ ok: false, error: 'Couldn\'t read today\'s lines. Try again in a minute.' });
    const day = String(b.day || ''), lines = Dj.props[day];
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || day <= today) return out({ ok: false, error: 'That day has started, so its calls are locked.' });
    if (!lines) return out({ ok: false, error: 'No lines are set for that day yet.' });
    const name = String(b.name || '').replace(/\s+/g, ' ').trim().slice(0, 32); if (name.length < 2) return out({ ok: false, error: 'Give your team a name.' });
    const picks = {}; for (const [mid] of lines) { const c = b.picks && b.picks[mid]; if (c === 'm' || c === 'l') picks[mid] = c; }
    if (Object.keys(picks).length !== lines.length) return out({ ok: false, error: 'Call MORE or LESS on all ' + lines.length + ' lines.' });
    const mol = await readMol(), keep = etDayNow(-14); for (const d of Object.keys(mol)) if (d < keep) delete mol[d];
    const list = (mol[day] || []).filter((x) => x.id !== id); list.push({ id, name, picks, at: Date.now() }); mol[day] = list;
    await kv.put('fantasy:mol', JSON.stringify(mol));
    return out({ ok: true, day, entry: list[list.length - 1] });
  }
  if (String(b.do) !== 'save') return out({ ok: false, error: 'Unknown action.' }, 400);
  const [Dj, R] = await Promise.all([getJson('fantasy/daily.json'), getJson('fantasy/rules.json')]);
  if (!Dj || !R || !R.daily) return out({ ok: false, error: 'Couldn\'t read the Daily Dugout board. Try again in a minute.' });
  const DR = R.daily, day = String(b.day || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || day <= today) return out({ ok: false, error: 'That day has started, so its picks are locked.' });
  const plays = (Dj.days || {})[day]; if (!plays) return out({ ok: false, error: 'No Lockout League games are set for that day yet.' });
  const cols = Dj.cols, I = (k) => cols.indexOf(k), men = {}; for (const m of Dj.men) men[m[I('id')]] = m;
  const name = String(b.name || '').replace(/\s+/g, ' ').trim().slice(0, 32);
  if (name.length < 2) return out({ ok: false, error: 'Give your team a name.' });
  const pick = Array.isArray(b.men) ? [...new Set(b.men.slice(0, 20).map(Number))] : [], cap = Number(b.cap);
  if (pick.length !== DR.picks) return out({ ok: false, error: 'Pick ' + DR.picks + ' different men.' });
  let pit = 0; const club = {};
  for (const mid of pick) {
    const m = men[mid]; if (!m) return out({ ok: false, error: 'One of those men isn\'t in the Daily Dugout pool.' });
    if (!plays[m[I('t')]]) return out({ ok: false, error: m[I('n')] + '\'s club has no Lockout games that day.' });
    club[m[I('t')]] = (club[m[I('t')]] || 0) + 1; if (club[m[I('t')]] > DR.perClub) return out({ ok: false, error: 'At most ' + DR.perClub + ' men from one club.' });
    if (m[I('role')] === 'P') pit++;
  }
  if (pit !== DR.pitchers) return out({ ok: false, error: 'Pick exactly ' + DR.pitchers + ' pitcher' + (DR.pitchers === 1 ? '' : 's') + ' (you have ' + pit + ').' });
  if (!pick.includes(cap)) return out({ ok: false, error: 'Pick a captain from your lineup.' });
  // keep 14 days back
  const keep = etDayNow(-14); for (const d of Object.keys(all)) if (d < keep) delete all[d];
  const list = (all[day] || []).filter((x) => x.id !== id); list.push({ id, name, men: pick, cap, at: Date.now() }); all[day] = list;
  await kv.put(key, JSON.stringify(all));
  return out({ ok: true, day, entry: list[list.length - 1] });
}
async function starVoteRoute(req, env) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env); if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const read = async () => { try { return JSON.parse((await kv.get('starvote')) || '{}'); } catch (e) { return {}; } };
  if (req.method === 'GET') {
    const all = await read(), t = {}, tc = {}, trying = {}; let n = 0;
    STARVOTE_STYLES.forEach((k) => { t[k] = 0; trying[k] = 0; }); STARVOTE_COLORS.forEach((k) => { tc[k] = 0; });
    Object.values(all).forEach((r) => { if (r.f) { t[r.f] = (t[r.f] || 0) + 1; n++; if (r.fc) tc[r.fc] = (tc[r.fc] || 0) + 1; } else if (r.v) trying[r.v] = (trying[r.v] || 0) + 1; });
    return out({ n, t, tc, trying, kits: Object.keys(all).length, ends: STARVOTE_END }, 200, { 'cache-control': 'public, max-age=30' });
  }
  if (req.method !== 'POST') return out({ error: 'GET or POST only.' }, 405);
  if (Date.now() > STARVOTE_END) return out({ error: 'The Star Style Trial is over. Thanks for voting!' }, 410);
  const o = await req.json().catch(() => ({}));
  const id = String(o.id || '').replace(/[^\w-]/g, '').slice(0, 40), v = String(o.v || '');
  if (!id || !STARVOTE_STYLES.includes(v) || (o.do !== 'try' && o.do !== 'vote')) return out({ error: 'Bad vote.' }, 400);
  if (!(await clanLimit(env, req, 'starvote', 60))) return out({ error: 'That\'s a lot of clicking for one hour. Try again later.' }, 429);
  const all = await read(), row = all[id] || {};
  const c = STARVOTE_COLORS.includes(String(o.c || '')) ? String(o.c) : '';
  row.v = v; if (c) row.c = c; row.at = Date.now(); if (o.do === 'vote') { row.f = v; if (c) row.fc = c; }
  all[id] = row;
  const keys = Object.keys(all); if (keys.length > 5000) keys.sort((a, b) => (all[a].at || 0) - (all[b].at || 0)).slice(0, keys.length - 5000).forEach((k) => delete all[k]);
  await kv.put('starvote', JSON.stringify(all));
  return out({ ok: true, v: row.v, f: row.f || null, fc: row.fc || null });
}
async function pageVoteRoute(req, env) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env); if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const rows = async () => { let L = [], cursor; do { const r = await kv.list({ prefix: 'pagevote:', cursor }); L = L.concat(r.keys); cursor = r.list_complete ? null : r.cursor; } while (cursor); return L; };
  if (req.method === 'GET') {
    const t = { leagues: { new: 0, old: 0 }, games: { new: 0, old: 0 } }, L = await rows();
    L.forEach((k) => { const m = k.metadata || {}; for (const p of ['leagues', 'games']) if (m[p] === 'new' || m[p] === 'old') t[p][m[p]]++; });
    return out({ n: L.length, t, starts: PAGEVOTE_START, ends: PAGEVOTE_END }, 200, { 'cache-control': 'public, max-age=30' });
  }
  if (req.method !== 'POST') return out({ error: 'GET or POST only.' }, 405);
  const o = await req.json().catch(() => null) || {};
  if (o.do === 'all') {
    if (!env.SHARED_SECRET || o.key !== env.SHARED_SECRET) { await clanLimit(env, req, 'pagevoteadm', 20); return out({ error: 'Wrong admin key.' }, 403); }
    const all = []; for (const k of await rows()) all.push(Object.assign({}, k.metadata, { note: (await kv.get(k.name)) || '' }));
    return out({ ok: true, all });
  }
  if (Date.now() < PAGEVOTE_START) return out({ error: 'Voting isn\'t open yet.' }, 403);
  if (Date.now() > PAGEVOTE_END) return out({ error: 'Voting is over. Thanks for trying the new pages!' }, 410);
  const id = String(o.id || '').replace(/[^\w-]/g, '').slice(0, 40), pick = (v) => (v === 'new' || v === 'old' ? v : '');
  const m = { leagues: pick(o.leagues), games: pick(o.games), at: Date.now() };
  if (!id || (!m.leagues && !m.games)) return out({ error: 'Pick New or Old first.' }, 400);
  if (!(await clanLimit(env, req, 'pagevote', 30))) return out({ error: 'That\'s a lot of voting for one hour. Try again later.' }, 429);
  await kv.put('pagevote:' + id, String(o.note == null ? '' : o.note).replace(/[<>]/g, '').trim().slice(0, 500), { metadata: m });
  return out({ ok: true, leagues: m.leagues, games: m.games });
}
async function hillFbRoute(req, env, ctx) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env); if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const read = async () => { try { return JSON.parse((await kv.get('hillfb')) || '[]'); } catch (e) { return []; } };
  if (req.method === 'GET') {
    const all = await read(), t = {};
    HFB_PICKS.forEach((q) => { t[q] = {}; });
    all.forEach((r) => HFB_PICKS.forEach((q) => [].concat(r.a[q] || []).forEach((v) => { t[q][v] = (t[q][v] || 0) + 1; })));
    return out({ n: all.length, t }, 200, { 'cache-control': 'public, max-age=60' });
  }
  if (req.method !== 'POST') return out({ error: 'GET or POST only.' }, 405);
  const o = await req.json().catch(() => ({}));
  if (o.do === 'all') {
    if (!env.SHARED_SECRET || o.key !== env.SHARED_SECRET) { await clanLimit(env, req, 'hillfbadm', 20); return out({ error: 'Wrong admin key.' }, 403); }
    return out({ ok: true, all: await read() });
  }
  if (o.do !== 'send') return out({ error: 'Unknown action.' }, 400);
  if (String(o.hp || '')) return out({ ok: true });   // a form robot filled the hidden box
  if (!(await clanLimit(env, req, 'hillfb', 8))) return out({ error: 'That\'s a lot of sending for one hour. Thank you! Try again later.' }, 429);
  const src = o.a && typeof o.a === 'object' ? o.a : {}, a = {};
  const id = String(o.id || '').replace(/[^\w-]/g, '').slice(0, 40) || ('R' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
  HFB_PICKS.forEach((q) => { const v = [].concat(src[q] || []).map((x) => String(x).replace(/[^\w-]/g, '').slice(0, 30)).filter(Boolean).slice(0, 25); if (v.length) a[q] = q === 'season' || q === 'plays' ? v[0] : v; });
  HFB_TEXT.forEach((q) => { const v = String(src[q] == null ? '' : src[q]).replace(/[<>]/g, '').trim().slice(0, q === 'name' || q === 'club' ? 40 : 1200); if (v) a[q] = v; });
  if (Object.keys(a).filter((k) => k !== 'name' && k !== 'club').length < 1) return out({ error: 'Answer at least one question first.' }, 400);
  const all = await read(), old = all.findIndex((r) => r.id === id), row = { id, at: Date.now(), a };
  if (old >= 0) { row.first = all[old].first || all[old].at; all.splice(old, 1); }
  all.push(row); await kv.put('hillfb', JSON.stringify(all.slice(-600)));
  if (env.HILLFB_CHANNEL && env.BOT_TOKEN) {
    const txt = ['season_other', 'like_note', 'dislike_why', 'fav_why', 'useless_why', 'newi_note', 'new_idea', 'other'].filter((k) => a[k]).map((k) => '**' + k.replace('_', ' ') + ':** ' + a[k]).join('\n').slice(0, 3500);
    ctx.waitUntil(fetch(`${API}/channels/${env.HILLFB_CHANNEL}/messages`, { method: 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN }, body: JSON.stringify({
      embeds: [{ title: '📋 Hill feedback' + (old >= 0 ? ' (updated)' : '') + (a.name ? ' · ' + a.name : ''), description: (txt || 'Votes only.'), color: 0xffd166, url: 'https://smallball.club/hill/feedback/results/' }], allowed_mentions: { parse: [] } }) }).catch(() => {}));
  }
  return out({ ok: true, updated: old >= 0 });
}

// 🔁 Collector Cards trading (Benton, Dec 22: "Need an up for trade option and trade forum"). The trades themselves live in the
// sbsn-live relay (/trade, one storage object, so a swap is all or nothing); it asks the bot for two things over its service
// binding (the bare host smallball-bot, which the internet can't use):
//   { do: 'check', x, max, name }   the same word filter as battle cries; name: 1 also applies the first-name rule
//   { do: 'elfsig', b, cards, sig } are these the 3 elf cards this bot dealt to binder b?
//   { do: 'who', d }                who holds which man (binders whose id starts with d), for "Who has my men" on cards/trade/
//   { do: 'log', rows }             one new, never-changed card record entry per traded card
// 🎟 the mini pack for 10 turned-in cards: 4 men of a club picked like the "other club" Christmas packs (mostly the clubs you
// play the most, else a club active this week), about 1 in 4 ending with a holo. The binder's own clubs are the ones it opened
// its own Christmas pack or kept a holo from. The pack is saved under the turn-in id first, so the relay's resend gets the same one.
async function cardsTurninPack(env, kv, who, tin, at, retired) {
  let B; try { B = JSON.parse((await kv.get('cards:' + who)) || 'null'); } catch (e) { } if (!B) return null;
  const own = new Set([...Object.keys(B.xmas || {}).filter((k) => B.xmas[k] > 0), ...Object.keys(B.hp || {})]);
  const OP = await getJson('cards/opponents.json'), w = {}, rnd = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
  for (const c of own) for (const [x, n] of ((OP && OP.o && OP.o[c]) || [])) if (!own.has(String(x))) w[x] = (w[x] || 0) + n;
  const ws = Object.entries(w), tot = ws.reduce((a, x) => a + x[1], 0); let t = '';
  if (ws.length && rnd() < CARDS_OPP_P) { let r = rnd() * tot; for (const [x, n] of ws) { r -= n; if (r <= 0) { t = String(x); break; } } if (!t) t = String(ws[0][0]); }
  if (!t) { let pool = ((OP && OP.act) || []).map(String).filter((c) => !own.has(c)); if (!pool.length) { const I = await getJson('cards/packs/' + CARDS_SEASON + '/index.json'); pool = ((I && I.c) || []).filter((c) => c[3] >= 9).map((c) => String(c[0])); } if (!pool.length) return null; t = pool[Math.floor(rnd() * pool.length)]; }
  const MP = await getJson('cards/packs/' + CARDS_SEASON + '/' + t + '.json'); if (!MP || !MP.men || !MP.men.length) return null;
  const club = { t: MP.club.t, n: MP.club.n, st: MP.club.st }; if (MP.club.hat != null) { club.hat = MP.club.hat; club.uni = MP.club.uni; }
  const iso = new Date(at).toISOString(), shuf = (a) => a.map((x) => [rnd(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
  const pack = shuf(MP.men).slice(0, 4).map((m, i, a) => Object.assign({}, m, { par: i === a.length - 1 && rnd() < 0.25 ? 'holo' : rnd() < 0.05 ? 'ref' : '', ed: 'turnin', club, season: CARDS_SEASON, at: iso }));
  // serials: the same counter as every other card (Tournament Central's lock, KV floor as the fallback)
  const floor = Number(await kv.get('cards:mint:' + CARDS_SEASON)) || 0;
  const r0 = await call(env, 'tourney', { via: 'cardtake', takes: [{ key: 'mint:' + CARDS_SEASON, n: pack.length, max: 0, floor }] });
  const st = r0 && r0.ok && Array.isArray(r0.starts) ? Number(r0.starts[0]) || 0 : floor + 1; if (!st) return null;
  await kv.put('cards:mint:' + CARDS_SEASON, String(st + pack.length - 1)).catch(() => {});
  pack.forEach((c, i) => { c.mint = st + i; });
  const kT = 'cards:tin:' + tin; if (await kv.get(kT)) return JSON.parse(await kv.get(kT));   // a resend that raced this one
  await kv.put(kT, JSON.stringify(pack));
  await cardsPlace(kv, who, B, pack, at);
  B.cards = (B.cards || []).concat(pack); B.tin = (Number(B.tin) || 0) + 1; await kv.put('cards:' + who, JSON.stringify(B));
  const name = B.name || '';
  await kv.put(CARDS_REG + CARDS_SEASON + ':r:' + at + ':' + who, JSON.stringify({ at, who, name, src: 'turn-in ' + tin, retired: true, cards: retired.slice(0, 10).map(cardSlim) })).catch(() => {});
  await kv.put(CARDS_REG + CARDS_SEASON + ':' + pack[0].mint + ':' + who, JSON.stringify({ at, who, name, src: 'turnin:' + t, cards: pack.map(cardSlim) })).catch(() => {});
  return pack;
}
async function cardsTradeRoute(req, env) {
  const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
  if (req.method !== 'POST' || new URL(req.url).hostname !== 'smallball-bot') return out({ ok: false, error: 'not allowed' }, 403);
  const o = await req.json().catch(() => ({}));
  if (o.do === 'check') { const r = ccCheck(o.x, Math.min(400, Number(o.max) || CC_MAX)); return out(r.why ? { ok: true, why: r.why } : { ok: true, t: o.name ? histName(r.t) : r.t }); }
  if (o.do === 'admin') return out({ ok: !!env.SHARED_SECRET && o.key === env.SHARED_SECRET });   // the pause switch on cards/fixes/
  if (o.do === 'elfsig') return out({ ok: !!env.SHARED_SECRET && Array.isArray(o.cards) && o.sig === await cardsElfSig(env, String(o.b || ''), o.cards) });   // 🧝 did this bot just put these cards in that pack?
  if (o.do === 'who') {   // 🧩 the tradeable player cards in every binder whose id starts with d: [trade id, club, man, parallel, when, elf]
    const kv = clanKV(env), d = String(o.d || ''); if (!kv || !/^[0-9a-f]$/.test(d)) return out({ ok: false }, 400);
    const keys = [], list = []; let cursor;
    do { const p = await kv.list({ prefix: 'cards:' + d, cursor }); for (const k of p.keys) if (/^cards:[0-9a-f]{12}$/.test(k.name)) keys.push(k.name); cursor = p.list_complete ? '' : p.cursor; } while (cursor);
    for (let i = 0; i < keys.length; i += 40) for (const [k, v] of await Promise.all(keys.slice(i, i + 40).map(async (k) => [k, await kv.get(k)]))) {
      let B = null; try { B = JSON.parse(v || 'null'); } catch (e) { continue; } if (!B || !Array.isArray(B.cards)) continue;
      const c = B.cards.filter((x) => x && !x.kind && x.id && x.club && x.club.t && !(x.tf && !x.tf.lock) && Number(x.mint) > 0 && Date.parse(x.at) > 0).map((x) => [Number(x.mint) + '-' + Date.parse(x.at).toString(36), x.club.t, x.id, x.par || (x.one ? 'one' : ''), Date.parse(x.at), x.elf ? 1 : 0]);
      if (c.length) list.push({ b: k.slice(6), c });
    }
    return out({ ok: true, list });
  }
  if (o.do === 'moves') {   // 📚 a binder's cards traded away (out: trade ids) and in (cards), for the binder room count
    const kv = clanKV(env); if (!kv) return out({ ok: false }, 503);
    const b = String(o.b || '').replace(/[^0-9a-f]/g, '').slice(0, 12), at = Number(o.at) || Date.now(); if (!b) return out({ ok: false }, 400);
    const old = await cardsMv(kv, b); if (old.at && old.at > at) return out({ ok: true, old: true });
    const slim = (c) => ({ mint: c && c.mint, at: c && c.at, kind: (c && c.kind) || '', par: (c && c.par) || '', one: c && c.one ? 1 : 0 });
    await kv.put('cards:mv:' + b, JSON.stringify({ at, out: (Array.isArray(o.out) ? o.out : []).slice(0, 5000).map((x) => String(x).slice(0, 40)), in: (Array.isArray(o.in) ? o.in : []).slice(0, 5000).map(slim) }));
    return out({ ok: true });
  }
  if (o.do === 'turnin') {   // 📚 the relay retired 10 regulars for a binder: write the record and give one mini pack (same id → same pack)
    const kv = clanKV(env); if (!kv) return out({ ok: false }, 503);
    const tin = String(o.id || '').replace(/[^\w-]/g, '').slice(0, 60), who = String(o.who || '').replace(/[^0-9a-f]/g, '').slice(0, 12), at = Number(o.at) || Date.now();
    if (!tin || !who || !Array.isArray(o.cards) || o.cards.length !== 10) return out({ ok: false, error: 'bad turn-in' }, 400);
    if (at < CARDS_CAP_AT) return out({ ok: false, error: 'Turn-ins start January 2.' });
    const kT = 'cards:tin:' + tin, done = await kv.get(kT); if (done) return out({ ok: true, pack: JSON.parse(done) });
    const pack = await cardsTurninPack(env, kv, who, tin, at, o.cards);
    if (!pack) return out({ ok: false, error: 'Couldn\'t make the pack. Try again in a minute.' }, 503);
    return out({ ok: true, pack });
  }
  if (o.do === 'log') {
    const kv = clanKV(env); if (!kv) return out({ ok: false }, 503);
    const id = (x) => String(x || '').replace(/[^0-9a-f]/g, '').slice(0, 12);
    try { for (const r of (Array.isArray(o.rows) ? o.rows : []).slice(0, 12)) await kv.put(CARDS_REG + ((r.card && r.card.season) || CARDS_SEASON) + ':t:' + (Number(r.card && r.card.mint) || 0) + ':' + Number(r.at),
      JSON.stringify({ at: Number(r.at), src: String(r.src || '').slice(0, 40), from: id(r.from), to: id(r.to), name: String(r.name || '').slice(0, 24), cards: [cardSlim(r.card)] })); } catch (e) { return out({ ok: false }, 500); }
    return out({ ok: true });
  }
  return out({ ok: false }, 400);
}

// 🔎 Real Stats searches that found nothing (Slip, Dec 16: "If someone searches for something on real stats and it doesn't
// show up can we have them submit it or automatically capture them so we can review and get smarter"). Only the words
// typed and the page's switches are kept, never who asked. One entry per question (lower-cased, spaces squeezed), newest
// 500, in KV 'rsmiss'. The page is smallball.club/realstats/ (logs by itself); the list is realstats/misses/.
//   POST /realstats/miss { do: 'miss', q, sw }        the page logs a search with no answer (40 an hour per address)
//   POST /realstats/miss { do: 'send', q, note, sw }  a reader pressed "Send this question", optional note (6 an hour)
//   POST /realstats/miss { key, do: 'all' }           every entry (admin key = SHARED_SECRET)
//   POST /realstats/miss { key, do: 'done', q, fix? } mark one taught (kept, greyed, with what was done)
//   POST /realstats/miss { key, do: 'drop', q }       remove one
// 🌙 Grown-Up Time flagged list (Slip, Dec 19): a Club Kit that turns on the hidden Grown-Up Time on the game player (hyper
// speed, inning by inning, instant spoilers) lands here, so the Bookie can keep an eye on Dinger bets. Kit POST {do:'on'|'off',
// dev, nick, clubs, ver}; admin POST {do:'all'|'drop', key, dev}. KV 'grownup' = [{dev, nick, clubs, on, first, last, ons, offs}].
// Turning it off keeps the row (marked off): once flagged, Slip decides.
async function grownRoute(req, env) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: H });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  if (req.method !== 'POST') return out({ error: 'POST only.' }, 405);
  const kv = clanKV(env); if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const o = await req.json().catch(() => ({}));
  const read = async () => { try { return JSON.parse((await kv.get('grownup')) || '[]'); } catch (e) { return []; } };
  const clean = (v, n) => String(v == null ? '' : v).replace(/[<>\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
  const dev = clean(o.dev, 40).replace(/[^a-z0-9]/gi, '');
  if (o.do === 'all' || o.do === 'drop') {
    if (!(env.SHARED_SECRET && o.key === env.SHARED_SECRET)) { await clanLimit(env, req, 'grownadm', 20); return out({ error: 'Wrong admin key.' }, 403); }
    const all = await read();
    if (o.do === 'all') return out({ ok: true, all });
    const i = all.findIndex((r) => r.dev === dev); if (i < 0) return out({ error: 'Not found.' }, 404);
    all.splice(i, 1); await kv.put('grownup', JSON.stringify(all)); return out({ ok: true });
  }
  if (o.do !== 'on' && o.do !== 'off') return out({ error: 'Unknown action.' }, 400);
  if (dev.length < 6) return out({ error: 'No device id.' }, 400);
  if (!(await clanLimit(env, req, 'grownup', 30))) return out({ error: 'Too many in one hour.' }, 429);
  const all = await read(), now = Date.now(), nick = clean(o.nick, 40);
  const clubs = (Array.isArray(o.clubs) ? o.clubs : []).map(Number).filter((n) => Number.isInteger(n) && n > 0).slice(0, 40);
  let r = all.find((x) => x.dev === dev);
  if (!r) { if (o.do === 'off') return out({ ok: true }); r = { dev, first: now, ons: 0, offs: 0 }; all.push(r); }
  if (nick) r.nick = nick; if (clubs.length) r.clubs = clubs; if (o.ver) r.ver = clean(o.ver, 20);
  r.on = o.do === 'on'; r.last = now; if (r.on) r.ons++; else r.offs++;
  all.sort((a, b) => a.last - b.last);
  await kv.put('grownup', JSON.stringify(all.slice(-1000)));
  return out({ ok: true });
}
// 📖 The Prize Vault's public record (Slip, Dec 23: "Prize vault transactions fully transparent on going in and out"). Tournament Central
// writes every ticket in and out to docs/vault/log.json but can't see who a ticket was gifted to. This adds the "who": from the ticket
// cards (they carry the Vault ticket id) and from what Slip types at smallball.club/vault/admin/. KV 'vault:rec' = { <ticket id>: … }.
//   GET  /vault                                             { to: { <ticket id>: { s: 'card' | 'promised' | 'sent', club, name, who, why, hold } } }
//   POST { key, do: 'all' } | { key, do: 'to', tid, club, name, who, why } | { key, do: 'hold', tid, on } | { key, do: 'clear', tid }   admin key = SHARED_SECRET
// A card nobody has opened yet says only that the ticket is on a card, so the surprise holds.
async function vaultRoute(req, env) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' }, out = (o, status = 200, x) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, x || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env); if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const cache = typeof caches !== 'undefined' ? caches.default : null, ck = new Request(new URL(req.url).origin + '/vault'), rec = async () => (await tkJson(kv, 'vault:rec')) || {};
  if (req.method === 'GET') {
    const hit = cache && (await cache.match(ck)); if (hit) return hit;
    const to = {}, R = await rec();
    await Promise.all((await tkAll(kv)).filter((T) => T.tid && !T.void).map(async (T) => {
      const got = await kv.get('cards:tkg:' + T.id), red = got && await tkJson(kv, 'cards:tkr:' + T.id), why = [T.why, T.tour].filter(Boolean).join(' · ');
      const E = to[T.tid] = { s: T.sent ? 'sent' : red ? 'promised' : 'card', src: T.src }; if (!got) return;
      E.why = why; if (!red) { E.club = T.club; E.name = T.clubName; } else if (red.regift) E.regift = 1;   // what they typed isn't shown: Slip adds the name once it's sent
      else { E.club = red.to; E.name = red.to === T.club ? T.clubName : ''; }
    }));
    for (const id of Object.keys(R)) to[id] = R[id].hold ? Object.assign({}, to[id], { hold: 1 }) : Object.assign({ s: 'sent' }, R[id]);
    const res = out({ ok: true, to }, 200, { 'cache-control': 'public, max-age=60' }); if (cache) await cache.put(ck, res.clone()).catch(() => {}); return res;
  }
  if (req.method !== 'POST') return out({ error: 'GET or POST only.' }, 405);
  const o = await req.json().catch(() => null) || {}, clean = (v, n) => String(v == null ? '' : v).replace(/[<>\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
  if (!(env.SHARED_SECRET && o.key === env.SHARED_SECRET)) { await clanLimit(env, req, 'cardfixadm', 20); return out({ error: 'Wrong admin key.' }, 403); }
  const R = await rec(); if (o.do === 'all') return out({ ok: true, rec: R });
  const tid = String(o.tid || '').replace(/\D/g, '').slice(0, 12); if (!tid) return out({ error: 'Which ticket?' }, 400);
  if (o.do === 'to') {
    const E = { club: String(o.club || '').replace(/\D/g, '').slice(0, 9), name: clean(o.name, 60), who: histName(clean(o.who, 60)), why: clean(o.why, 80), at: Date.now() };
    if (!E.club && !E.who) return out({ error: 'Who got it?' }, 400); R[tid] = E;
  } else if (o.do === 'hold') { if (o.on) R[tid] = { hold: 1, at: Date.now() }; else if (R[tid] && R[tid].hold) delete R[tid]; } else if (o.do === 'clear') delete R[tid]; else return out({ error: 'Unknown action.' }, 400);
  await kv.put('vault:rec', JSON.stringify(R)); if (cache) await cache.delete(ck).catch(() => {});
  return out({ ok: true, rec: R });
}
// ✏️ Collector Cards change requests (Slip, Dec 22: "Add an option to request changes and correction for owner cards").
// Anyone can ask from smallball.club/cards/ (✏️ under an owner card): what's wrong, what it should say, and a name or
// handle so Slip can follow up (optional). Newest 300 in KV 'cardfix'. Slip reviews at smallball.club/cards/fixes/.
//   POST /cards/fix { do: 'send', set, no, name, what, fix, who }   (5 an hour per address)
//   POST /cards/fix { key, do: 'all' | 'done' | 'drop', id, note? }  admin key = SHARED_SECRET (ticket cards: tkall, tkgive, tkdrop, tksent)
async function cardsFixRoute(req, env) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: H });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  if (req.method !== 'POST') return out({ error: 'POST only.' }, 405);
  const kv = clanKV(env); if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const o = await req.json().catch(() => ({}));
  const read = async () => { try { return JSON.parse((await kv.get('cardfix')) || '[]'); } catch (e) { return []; } };
  const clean = (v, n) => String(v == null ? '' : v).replace(/[<>\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
  if (o.do === 'party') {   // 🎄 the rip party's start switch: { key, do: 'party' } reads it, on: true starts it, on: false stops it (opened packs stay)
    if (!(env.SHARED_SECRET && o.key === env.SHARED_SECRET)) { await clanLimit(env, req, 'cardfixadm', 20); return out({ error: 'Wrong admin key.' }, 403); }
    let at = await cardsGoAt(kv); const was = at < CARDS_HELD;
    if (o.on === true && !was) { at = Date.now(); await kv.put(CARDS_GO, JSON.stringify({ at })); }
    if (o.on === false && was) { at = CARDS_HELD; await kv.delete(CARDS_GO); }
    return out({ ok: true, on: at < CARDS_HELD, at: at < CARDS_HELD ? at : 0 });
  }
  if (o.do === 'record') {   // 📜 the card record: every entry, oldest first (admin key); fill:1 also writes binders not in it yet
    if (!(env.SHARED_SECRET && o.key === env.SHARED_SECRET)) { await clanLimit(env, req, 'cardfixadm', 20); return out({ error: 'Wrong admin key.' }, 403); }
    const R = []; let cur; do { const pg = await kv.list({ prefix: CARDS_REG, cursor: cur }); for (const k of pg.keys) { try { const r = JSON.parse((await kv.get(k.name)) || 'null'); if (r) { r.key = k.name; R.push(r); } } catch (e) { } } cur = pg.list_complete ? null : pg.cursor; } while (cur);
    if (o.fill) {   // binders whose owner hasn't signed in since the record started
      const have = new Set(R.map((r) => r.who)); let c2;
      do { const pg = await kv.list({ prefix: 'cards:', cursor: c2 }); for (const k of pg.keys) { const m = /^cards:([0-9a-f]{12})$/.exec(k.name); if (!m || have.has(m[1])) continue;
        try { const B = JSON.parse((await kv.get(k.name)) || 'null'); if (!B || !B.cards || !B.cards.length) continue; const r = { at: Date.now(), who: m[1], name: B.name || '', src: 'before the record', cards: B.cards.map(cardSlim) };
          await kv.put(CARDS_REG + CARDS_SEASON + ':fill:' + m[1], JSON.stringify(r)); r.key = CARDS_REG + CARDS_SEASON + ':fill:' + m[1]; R.push(r); } catch (e) { } } c2 = pg.list_complete ? null : pg.cursor; } while (c2);
    }
    R.sort((a, b) => (a.at || 0) - (b.at || 0));
    return out({ ok: true, entries: R.length, cards: R.reduce((a, r) => a + (r.cards || []).length, 0), record: R });
  }
  // 🎟 ticket cards: { key, do: 'tkall' } · 'tkgive' { src, club, clubName, what, why, tour, slug, tid, by } · 'tkdrop' { id } (until it's
  // redeemed) · 'tksent' { id } · 'tkpool' { cursor } (everyone who ripped a pack, for the
  // donated-ticket draw: binder id, name, one of their own clubs; 200 record entries a call, go on with the cursor it returns). The same prize (tournament + club + place) or the same Vault ticket can only be given once.
  if (/^tk(all|give|drop|sent|pool)$/.test(String(o.do))) {
    if (!(env.SHARED_SECRET && o.key === env.SHARED_SECRET)) { await clanLimit(env, req, 'cardfixadm', 20); return out({ error: 'Wrong admin key.' }, 403); }
    if (o.do === 'tkpool') {
      const pg = await kv.list(Object.assign({ prefix: CARDS_REG + CARDS_SEASON + ':', limit: 200 }, o.cursor ? { cursor: String(o.cursor) } : {})), P = {};
      for (const r of await Promise.all(pg.keys.map((k) => tkJson(kv, k.name)))) { const m = r && /^(?:xmas|keep|keepman|hill|mini:[^:]+):(\d+)$/.exec(r.src || ''); if (m) P[r.who] = { id: r.who, name: r.name || (P[r.who] || {}).name || '', club: m[1] }; }
      return out({ ok: true, list: Object.values(P), cursor: pg.list_complete ? '' : pg.cursor });
    }
    const all = await tkAll(kv), full = async (L) => out({ ok: true, list: await Promise.all(L.map(async (x) => Object.assign({}, x, { got: !!(await kv.get('cards:tkg:' + x.id)), red: await tkJson(kv, 'cards:tkr:' + x.id) }))) });
    if (o.do === 'tkall') return full(all);
    if (o.do === 'tkgive') {
      const T = { slug: clean(o.slug, 60).replace(/[^\w-]/g, ""), src: TK_SRC.includes(o.src) ? o.src : 'gift', club: String(o.club || '').replace(/\D/g, '').slice(0, 9), clubName: clean(o.clubName, 60), what: clean(o.what, 60), why: clean(o.why, 60), tour: clean(o.tour, 80), tid: String(o.tid || '').replace(/\D/g, '').slice(0, 12), by: clean(o.by, 60), at: Date.now() };
      if (!T.club) return out({ error: 'Which club gets it?' }, 400); if (!T.what) return out({ error: 'Which ticket?' }, 400);
      if (T.tid && all.some((x) => !x.void && x.tid === T.tid)) return out({ error: 'That ticket is already on another card.' });
      const base = T.src === 'tour' && T.slug ? 't-' + T.slug + '-' + T.club + '-' + T.why.toLowerCase().replace(/[^a-z0-9]+/g, '') : T.at.toString(36) + Math.random().toString(36).slice(2, 6);
      T.id = base; for (let n = 2; ; n++) { const h = (await tkJson(kv, 'cards:tk:' + T.id)) || all.find((x) => x.id === T.id); if (!h) break; if (!h.void) return out({ error: 'That prize already has a card.' }); T.id = base + '-' + n; }
      await kv.put('cards:tk:' + T.id, JSON.stringify(T)); return full(await tkAll(kv, T));
    }
    const T = all.find((x) => x.id === String(o.id)); if (!T) return out({ error: 'Not found.' }, 404); const red = await kv.get('cards:tkr:' + T.id);
    if (o.do === 'tkdrop') { if (red) return out({ error: 'It\'s already redeemed.' }); T.void = Date.now(); }
    else { if (!red) return out({ error: 'It hasn\'t been redeemed yet.' }); T.sent = Date.now(); }
    await kv.put('cards:tk:' + T.id, JSON.stringify(T)); return full(await tkAll(kv, T));
  }
  if (o.do === 'santas' || o.do === 'sent') {   // 🎅 Santa Small redemptions: Slip's send list
    if (!(env.SHARED_SECRET && o.key === env.SHARED_SECRET)) { await clanLimit(env, req, 'cardfixadm', 20); return out({ error: 'Wrong admin key.' }, 403); }
    const pre = 'cards:santa:' + CARDS_SEASON + ':r:', L = JSON.parse((await kv.get('cards:santa:' + CARDS_SEASON + ':list')) || '[]');   // old shared list, if any
    let cur; do { const pg = await kv.list({ prefix: pre, cursor: cur }); for (const k of pg.keys) { try { const r = JSON.parse((await kv.get(k.name)) || 'null'); if (r && !L.some((x) => x.id === r.id)) L.push(r); } catch (e) { } } cur = pg.list_complete ? null : pg.cursor; } while (cur);
    L.sort((a, b) => (a.at || 0) - (b.at || 0));
    if (o.do === 'sent' && !o.dt && !o.g) { const r = L.find((x) => x.id === String(o.id)); if (!r) return out({ error: 'Not found.' }, 404); r.sent = Date.now(); await kv.put(pre + r.id, JSON.stringify(r)); }
    // 🏆 Golden Deluxe Trainers ride along on the same list (dt: 1); 'sent' with dt marks one of those
    const preD = 'cards:dt:' + CARDS_SEASON + ':r:', D = []; let cd; do { const pg = await kv.list({ prefix: preD, cursor: cd }); for (const k of pg.keys) { try { const r = JSON.parse((await kv.get(k.name)) || 'null'); if (r) D.push(r); } catch (e) { } } cd = pg.list_complete ? null : pg.cursor; } while (cd);
    // 🎅 Lefty Santas and 🏟 Stadium cards: same list, 'sent' with g marks one of those
    const more = {}; for (const g of ['lefty', 'park']) { const pr = 'cards:' + g + ':' + CARDS_SEASON + ':r:', A = []; let cg; do { const pg = await kv.list({ prefix: pr, cursor: cg }); for (const k of pg.keys) { try { const r = JSON.parse((await kv.get(k.name)) || 'null'); if (r) A.push(r); } catch (e) { } } cg = pg.list_complete ? null : pg.cursor; } while (cg);
      if (o.do === 'sent' && o.g === g) { const r = A.find((x) => x.id === String(o.id)); if (!r) return out({ error: 'Not found.' }, 404); r.sent = Date.now(); await kv.put(pr + r.id, JSON.stringify(r)); }
      A.sort((a, b) => (a.at || 0) - (b.at || 0)); more[g] = { list: A, pulled: Number(await kv.get('cards:' + g + ':' + CARDS_SEASON)) || 0, max: g === 'lefty' ? CARDS_LEFTY_MAX : CARDS_PARK_MAX, n: CARDS_PRIZE[g].n, what: CARDS_PRIZE[g].what }; }
    if (o.do === 'sent' && o.dt) { const r = D.find((x) => x.id === String(o.id)); if (!r) return out({ error: 'Not found.' }, 404); r.sent = Date.now(); await kv.put(preD + r.id, JSON.stringify(r)); }
    D.sort((a, b) => (a.at || 0) - (b.at || 0));
    return out({ ok: true, more, santas: L, pulled: Number(await kv.get('cards:santa:' + CARDS_SEASON)) || 0, max: CARDS_SANTA_MAX, dts: D, dtSet: await Promise.all(CARDS_DT_FOR.map(async (x, i) => ({ no: i + 1, pulled: (Number(await kv.get('cards:dtc' + (i + 1) + ':' + CARDS_SEASON)) || 0) > 0 }))), dtRand: Number(await kv.get('cards:dtr:' + CARDS_SEASON)) || 0, dtMax: CARDS_DT_OF });
  }
  if (o.do === 'all' || o.do === 'done' || o.do === 'drop') {
    if (!(env.SHARED_SECRET && o.key === env.SHARED_SECRET)) { await clanLimit(env, req, 'cardfixadm', 20); return out({ error: 'Wrong admin key.' }, 403); }
    const all = await read();
    if (o.do === 'all') return out({ ok: true, all });
    const i = all.findIndex((r) => r.id === String(o.id)); if (i < 0) return out({ error: 'Not found.' }, 404);
    if (o.do === 'drop') all.splice(i, 1); else { all[i].done = Date.now(); all[i].note = clean(o.note, 300); }
    await kv.put('cardfix', JSON.stringify(all)); return out({ ok: true });
  }
  if (o.do !== 'send') return out({ error: 'Unknown action.' }, 400);
  const what = clean(o.what, 600); if (what.length < 3) return out({ error: 'Tell us what should change.' }, 400);
  if (!(await clanLimit(env, req, 'cardfix', 5))) return out({ error: 'That\'s a lot of requests in one hour. Try again later.' }, 429);
  const all = await read(), now = Date.now();
  all.push({ id: now.toString(36) + Math.random().toString(36).slice(2, 6), at: now, set: clean(o.set, 20), no: clean(o.no, 20), name: clean(o.name, 80), what, fix: clean(o.fix, 300), who: clean(o.who, 60) });
  await kv.put('cardfix', JSON.stringify(all.slice(-300)));
  return out({ ok: true });
}
// 🧬 Team History (smallball.club/history/; Slip, Dec 22: "add team history and context as a former owner. Confirm what has
// been found, change it, or modify it"). Nothing shows until Slip approves it at smallball.club/history/review/, and the
// record itself (docs/history/clubs.json) is never changed: an approved note sits on top of it and can be taken down.
// (SB Alerts sign-in proves an email, not that the club is yours, so it can't approve anything by itself.)
// One KV key per note (hist:n:<id>), so two people sending at once can't overwrite each other; hist:pub = the approved list.
//   GET  /history                       approved notes (never the private contact)
//   POST { do: 'send', club, ch, kind: 'me'|'fix'|'mem'|'gap', text, name, from, to, who, contact }   6 an hour per address
//   GET  /history?id=8645               who has a club now, plus the other clubs on that account (SmallBall's public owner page)
//   POST { do: 'mine', who, contact, aka, clubs: [{ club, now, maybe, y1, y2, name, as, text }] }   Check my teams: one note per club, sent together
//        aka = other names they went by: for Slip's review only, never public
//   POST { key, do: 'okall', ids }       approves several at once, in one write
//   POST { key, do: 'all' } | { key, do: 'ok', id, text?, name?, who?, hide? } | { key, do: 'no' | 'drop', id }   admin key = SHARED_SECRET
// First name only, even for a real name with a clan tag, nickname, title or number on it. Same code as safeName() in scripts/history.mjs: change both.
const HIST_ART = /^(the|a|an|el|la|los|las|le|da|de|del|der|team|club)$/i, HIST_TTL = /^(mr|mrs|ms|dr|big|lil|little|old|young|king|queen|sir|lord|captain|capt|coach|mister|uncle|aunt|papa|mama|doc)\.?$/i;
function histName(s) {
  let t = String(s || "").replace(/\s+/g, " ").trim(); const cut = ownFirst(t); if (cut !== t) return cut;
  if (/\s(and|&|\/|aka)\s|,/i.test(t) && !HIST_ART.test(t.split(" ")[0])) {   // "Ann Lee and Bo Ray", "Lee, Ann", "Ann Lee, Jr."
    const p = t.split(/\s*,\s*(?:and\s+)?|\s+(?:and|&|\/|aka)\s+/i).filter((x) => x && !/^(jr|sr|esq|ii|iii)\.?$/i.test(x));
    return p.length === 2 && /^[^,&]+,[^,&]+$/.test(t) && p.every((x) => !x.includes(" ")) ? p[1] : p.map((x) => histName(x)).join(" & ") || t;
  }
  t = t.replace(/\s*[([{]([^)\]}]*)[)\]}]?/g, (m, x) => (ownFirst(x.trim()) !== x.trim() ? "" : m)).trim() || t;   // "Ace (Ann Lee)" -> "Ace"
  if (/[([{][^)\]}]*$/.test(t)) t = t.replace(/\s*[([{][^)\]}]*$/, "") || t;   // a bracket nobody closed
  const core = t.replace(/[([{][^)\]}]*[)\]}]?/g, " ").replace(/"+[^"]*\s?[^"]*"+(?=\s|$)/g, " ").replace(/(^|\s)[-~*|=]+[^\s]{1,8}[-~*|=]+(?=\s|$)/g, " ");
  const w = core.split(/\s+/).filter((x) => /\p{L}/u.test(x)); if (w.length < 2 || HIST_ART.test(w[0])) return t;
  return HIST_TTL.test(w[0]) ? (w.length > 2 ? w[0] + " " + w[1] : t) : w[0];
}
async function historyRoute(req, env) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env); if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const json = async (k, d) => { try { return JSON.parse((await kv.get(k)) || 'null') || d; } catch (e) { return d; } };
  const line = (v, n) => String(v == null ? '' : v).replace(/[<>\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
  const look = req.method === 'GET' && new URL(req.url).searchParams.get('id');
  if (look) {
    const id = look.replace(/\D/g, '').slice(0, 9); if (!id) return out({ error: 'Type a club number.' }, 400);
    const cache = typeof caches !== 'undefined' ? caches.default : null, ck = new Request(new URL(req.url).origin + '/history?id=' + id), hit = cache && (await cache.match(ck));
    if (hit) return hit;
    if (!(await clanLimit(env, req, 'histlook', 200))) return out({ error: 'That\'s a lot of look-ups in one hour. Try again later.' }, 429);
    let d; try { const r = await fetch('https://play.smallball.com/owners/' + id, { headers: { accept: 'application/json', 'user-agent': 'SmallBall-Tools team history' }, signal: AbortSignal.timeout(12000) }); if (r.status === 404) return out({ ok: true, none: 1 }); if (!r.ok) throw 0; d = await r.json(); } catch (e) { return out({ error: 'SmallBall didn\'t answer.' }, 502); }
    const nick = /\S@\S+\.\S/.test(String(d.nick)) ? 'Unnamed owner' : histName(line(d.nick, 40));
    const r = out({ ok: true, k: d.account_id, n: nick, clubs: (d.clubs || []).slice(0, 300).map((c) => ({ id: c.team_id, n: line(c.name, 60), f: String(c.founded_on || '').slice(0, 10), t: c.pro_titles || 0, z: c.retired ? 1 : 0 })) }, 200, { 'cache-control': 'public, max-age=1800' });
    if (cache) await cache.put(ck, r.clone()); return r;
  }
  if (req.method === 'GET') return out({ ok: true, notes: await json('hist:pub', []) }, 200, { 'cache-control': 'public, max-age=60' });
  if (req.method !== 'POST') return out({ error: 'GET or POST only.' }, 405);
  const o = await req.json().catch(() => ({}));
  const story = (v) => String(v == null ? '' : v).replace(/\r/g, '').replace(/[<>\u0000-\u0009\u000b-\u001f]/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, 1500);
  const season = (v) => { const n = parseInt(v, 10); return n > 0 && n < 2000 ? n : 0; };
  if (o.do === 'send') {
    if (String(o.hp || '')) return out({ ok: true });   // a form robot filled the hidden box
    const kind = ['me', 'fix', 'mem', 'gap'].includes(o.kind) ? o.kind : '', club = String(o.club || '').replace(/\D/g, '').slice(0, 9);
    const r = { club, ch: String(o.ch || '').replace(/[^a-z0-9:-]/g, '').slice(0, 40), kind, text: story(o.text), name: line(o.name, 40), from: season(o.from), to: season(o.to), who: line(o.who, 40), contact: line(o.contact, 120) };
    if (!kind || !club || !r.ch) return out({ error: 'Open a club first, then use the buttons on its page.' }, 400);
    if (r.who.length < 2) return out({ error: 'Add your owner name, so people know who this is from.' }, 400);
    if (kind === 'gap' ? r.name.length < 1 : kind !== 'me' && r.text.length < 3) return out({ error: kind === 'gap' ? 'Type the owner\'s name.' : 'Write a little more first.' }, 400);
    if (!(await clanLimit(env, req, 'history', 6))) return out({ error: 'That\'s a lot of notes in one hour. Try again later.' }, 429);
    const now = Date.now(); r.id = now.toString(36) + Math.random().toString(36).slice(2, 7); r.at = now; r.st = 'new';
    await kv.put('hist:n:' + r.id, JSON.stringify(r)); return out({ ok: true });
  }
  if (o.do === 'mine') {   // Check my teams
    if (String(o.hp || '')) return out({ ok: true, ids: {} });
    const who = line(o.who, 40), contact = line(o.contact, 120), aka = line(o.aka, 160), top = new Date().getFullYear(), year = (v) => { const n = parseInt(v, 10); return n >= 1999 && n <= top ? n : 0; };
    if (who.length < 2) return out({ error: 'Add your owner name, so people know who this is from.' }, 400);
    const now = Date.now(), bt = now.toString(36) + Math.random().toString(36).slice(2, 7), L = [], seen = new Set();
    for (const c of (Array.isArray(o.clubs) ? o.clubs : []).slice(0, 40)) {
      const club = String((c && c.club) || '').replace(/\D/g, '').slice(0, 9); if (!club || seen.has(club)) continue; seen.add(club);
      const r = { club, ch: 'mine', kind: c.now ? 'now' : c.maybe ? 'maybe' : 'had', text: story(c.text), name: line(c.name, 40), as: line(c.as, 60), y1: year(c.y1), y2: c.now ? 0 : year(c.y2), who, contact, aka, bt };
      if (r.y1 && r.y2 && r.y1 > r.y2) [r.y1, r.y2] = [r.y2, r.y1];
      if (c.now && !r.text && !r.name && !r.as && !r.y1) continue;   // "I have it now" and nothing else: SmallBall already says so
      r.id = now.toString(36) + Math.random().toString(36).slice(2, 7); r.at = now; r.st = 'new'; L.push(r);
    }
    if (!L.length) return out({ error: 'Nothing to send yet. Add a club, then a year or a story.' }, 400);
    if (!(await clanLimit(env, req, 'history', 6))) return out({ error: 'That\'s a lot of notes in one hour. Try again later.' }, 429);
    await Promise.all(L.map((r) => kv.put('hist:n:' + r.id, JSON.stringify(r)))); return out({ ok: true, ids: Object.fromEntries(L.map((r) => [r.club, r.id])) });
  }
  if (!(env.SHARED_SECRET && o.key === env.SHARED_SECRET)) return out({ error: (await clanLimit(env, req, 'historyadm', 20)) ? 'Wrong admin key.' : 'Too many tries. Wait an hour.' }, 403);
  if (o.do === 'all') {
    const all = []; let cursor;
    do { const l = await kv.list({ prefix: 'hist:n:', cursor }); all.push(...await Promise.all(l.keys.map((k) => json(k.name, null)))); cursor = l.list_complete ? null : l.cursor; } while (cursor && all.length < 900);
    return out({ ok: true, all: all.filter(Boolean).sort((a, b) => b.at - a.at) });
  }
  const show = (r) => ({ id: r.id, club: r.club, ch: r.ch, kind: r.kind, text: r.text, name: histName(r.name), from: r.from, to: r.to, as: r.as, y1: r.y1, y2: r.y2, who: histName(r.who), hide: r.hide ? 1 : 0, at: r.at });
  if (o.do === 'okall') {
    const ids = (Array.isArray(o.ids) ? o.ids : []).slice(0, 40).map((x) => String(x).replace(/[^a-z0-9]/g, '')), L = (await Promise.all(ids.map((x) => json('hist:n:' + x, null)))).filter((r) => r && r.st === 'new');
    if (!L.length) return out({ error: 'Nothing left to approve there.' }, 404);
    const now = Date.now(); for (const r of L) { r.st = 'ok'; r.ok = now; }
    await kv.put('hist:pub', JSON.stringify((await json('hist:pub', [])).filter((x) => !L.some((r) => r.id === x.id)).concat(L.map(show))));
    await Promise.all(L.map((r) => kv.put('hist:n:' + r.id, JSON.stringify(r)))); return out({ ok: true });
  }
  const id = String(o.id || '').replace(/[^a-z0-9]/g, ''), r = await json('hist:n:' + id, null); if (!r) return out({ error: 'Not found.' }, 404);
  const pub = (await json('hist:pub', [])).filter((x) => x.id !== id);
  if (o.do === 'ok') {
    if (o.text != null) r.text = story(o.text); if (o.name != null) r.name = line(o.name, 40); if (o.who != null) r.who = line(o.who, 40) || r.who;
    r.hide = !!(o.hide && r.name); r.st = 'ok'; r.ok = Date.now();
    if (o.as != null) r.as = line(o.as, 60);
    pub.push(show(r));
  } else if (o.do === 'no') r.st = 'no';
  else if (o.do !== 'drop') return out({ error: 'Unknown action.' }, 400);
  await kv.put('hist:pub', JSON.stringify(pub));
  if (o.do === 'drop') await kv.delete('hist:n:' + id); else await kv.put('hist:n:' + id, JSON.stringify(r));
  return out({ ok: true });
}
async function rsMissRoute(req, env) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: H });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  if (req.method !== 'POST') return out({ error: 'POST only.' }, 405);
  const kv = clanKV(env); if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const o = await req.json().catch(() => ({}));
  const read = async () => { try { return JSON.parse((await kv.get('rsmiss')) || '[]'); } catch (e) { return []; } };
  const clean = (v, n) => String(v == null ? '' : v).replace(/[<>\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
  const q = clean(o.q, 160), qk = q.toLowerCase();
  const admin = !!env.SHARED_SECRET && o.key === env.SHARED_SECRET;
  if (o.do === 'all' || o.do === 'done' || o.do === 'drop') {
    if (!admin) { await clanLimit(env, req, 'rsmissadm', 20); return out({ error: 'Wrong admin key.' }, 403); }
    let all = await read();
    if (o.do === 'all') return out({ ok: true, all });
    const i = all.findIndex((r) => r.k === qk); if (i < 0) return out({ error: 'Not found.' }, 404);
    if (o.do === 'drop') all.splice(i, 1); else { all[i].done = Date.now(); all[i].fix = clean(o.fix, 300); }
    await kv.put('rsmiss', JSON.stringify(all)); return out({ ok: true });
  }
  if (o.do !== 'miss' && o.do !== 'send') return out({ error: 'Unknown action.' }, 400);
  if (String(o.hp || '')) return out({ ok: true });
  if (q.length < 2) return out({ error: 'Type a question first.' }, 400);
  if (!(await clanLimit(env, req, o.do === 'send' ? 'rsmisss' : 'rsmiss', o.do === 'send' ? 6 : 40))) return out({ error: 'That\'s a lot for one hour. Thank you! Try again later.' }, 429);
  const all = await read(), now = Date.now(), sw = clean(o.sw, 80), note = clean(o.note, 500);
  let r = all.find((x) => x.k === qk);
  if (!r) { r = { k: qk, q, n: 0, sent: 0, first: now }; all.push(r); }
  if (o.do === 'miss') r.n++; else { r.sent++; if (note) r.notes = (r.notes || []).concat([{ t: note, at: now }]).slice(-5); }
  r.last = now; if (sw) r.sw = sw; if (r.done && o.do === 'send') delete r.done;   // asked again after a fix: back on the list
  all.sort((a, b) => a.last - b.last);
  await kv.put('rsmiss', JSON.stringify(all.slice(-500)));
  return out({ ok: true });
}

// 📝 Feedback (Slip, Dec 23: "an official give feedback form and procedure that logs what they're viewing from … screenshots",
// "a difference between bugs and I think this would look better like X", "or I like previous version better", "names need to be
// on all reports and a log"). The form is smallball.club/feedback/ (the Club Kit opens the same page in a side panel); Slip
// reads the log on feedback/admin/. One KV record per report (fb:r:<id>, newest first by key; its summary sits in the key's
// metadata so the log needs no index), pictures in R2 (CLIPVIDS, feedback/<id>-<n>) or KV when R2 isn't bound. Pictures can
// show private things, so they are only handed out to the admin key or the sender's own token, never by a public address.
//   GET  /feedback                                   { topics }  what we'd love opinions on (🦸 Super Suggester)
//   POST /feedback { do:'send', ty, area, t, name, … pics:[{k,b64}] }   → { id, tok }   (10 an hour per address)
//   POST /feedback { do:'mine', list:[{id,tok}] }    the sender's own reports: status and the talk with Slip
//   POST /feedback { do:'say', id, tok, t }          the sender answers
//   POST /feedback { do:'pic', id, n, tok | key }    one picture
//   POST /feedback { do:'rate', tok, name, club, ed, r:{feature:{v,u,f,n}} }   👍 👎 one device's whole set of votes (fb:v:<tok>; docs/feedback/rate.js)
//   POST /feedback { key, do:'rates', cur? } · { key, do:'unrate', id }          everyone's votes, for the log's scoreboard
//   POST /feedback { key, do:'all', cur? } · { key, do:'get', id } · { key, do:'set', id, st?, note?, reply? } · { key, do:'drop', id }
//   POST /feedback { do:'kit', tok, name, club, s:{…}|null }   🧰 My Club Kit answers, only from players who said yes (fb:k:<tok>; null deletes)
//   POST /feedback { key, do:'kits', cur? }           everyone's answers, for the log's 🧰 Setups tab
//   POST /feedback { do:'digest', gh:<GitHub pass> }  the daily summary for Slip's private repo (fbRobot, fbDigest)
//   POST /feedback { key, do:'topics', topics:[…] }  the Super Suggester list (admin key = SHARED_SECRET)
// Set Worker variable FEEDBACK_CHANNEL to get a short line in a Discord channel for each new report (no pictures; off until set).
const FB_TYPES = { bug: '🐞 Something\'s broken', idea: '💡 Idea', close: '🎯 So close', old: '⏪ Liked it better before' };
const FB_HINTS = ['off', 'hides', 'offer', 'grumpy', 'mute', 'na', 'update'];   // 🔎 what the form suggested while they typed (docs/feedback/hints.js)
const FB_ST = ['new', 'look', 'plan', 'done', 'no'], FB_PIC_MAX = 1600 * 1024, FB_PICS = 4;
const FB_TOPICS = [
  { id: 'dt-board', q: 'How is the Deluxe Trainer scoreboard working for you?', area: 'trainer' },
  { id: 'games-page', q: 'Is the Games page easy to read? What would you move?', area: 'games' },
  { id: 'channel', q: 'What would make the Community Channel more fun?', area: 'sbsn' },
  { id: 'club-page', q: 'What do you look for first on your club page?', area: 'club' },
  { id: 'phone', q: 'What is the most annoying thing on a phone?', area: 'phone' },
];
const fbUrl = (s) => String(s == null ? '' : s).replace(/[<>\s]/g, '').replace(/([?&#])(k|key|e|em|email|tok|token|code|auth|secret|pass|password)=[^&#]*/gi, '$1').slice(0, 300);   // never keep a sign-in key or an address out of a link
// 🧰 one player's My Club Kit answers (docs/my-kit/), kept to known shapes and short plain values
function fbKit(s, line) {
  const id = (v) => (/^[a-z0-9]{1,24}$/.test(String(v == null ? '' : v)) ? String(v) : ''), ids = (v, n) => (Array.isArray(v) ? v : []).map(id).filter(Boolean).slice(0, n), obj = (v) => (v && typeof v === 'object' ? v : {});
  const few = (v, f, n) => { const R = {}; for (const [k, x] of Object.entries(obj(v)).slice(0, n)) { const y = f(x); if (id(k) && y !== '' && y != null) R[k] = y; } return R; }, num = (x) => (Number.isInteger(x) && x >= 0 && x < 4 ? x : null), a = obj(s.a), al = obj(s.al);
  return { ed: line(s.ed, 30), dev: line(s.dev, 50), devok: s.devok ? 1 : 0, types: ids(s.types, 2), own: line(s.own, 60), pre: id(s.pre), look: id(s.look), a: { use: few(a.use, num, 12), lg: ids(a.lg, 12), num: id(a.num), sp: id(a.sp), clubs: num(a.clubs), nudge: id(a.nudge) }, fav: ids(s.fav, 60), on: ids(s.on, 220), why: few(s.why, num, 200), use: few(s.use, num, 8), set: few(s.set, id, 8), al: { want: ids(al.want, 8), way: id(al.way) } };
}
// 🗞 The daily feedback summary (Slip, Dec 23: "How do we automate some of this feed back to then share with you"). Read only.
// No key is shared: GitHub signs a short-lived pass for the robot in Slip's private repo, and the bot checks that signature and that
// the pass names that one workflow on its main branch. The numbers are GitHub's own ids, so a renamed or copied repo can't pass.
const FB_ROBOT = { iss: 'https://token.actions.githubusercontent.com', aud: 'smallball-feedback', repository_id: '1472171450', repository_owner_id: '361254276', ref: 'refs/heads/main', wf: 'slipnsliders/smallball-private/.github/workflows/feedback-digest.yml@refs/heads/main' };
async function fbRobot(jwt) {
  try {
    const [h, b, g, more] = String(jwt || '').slice(0, 6000).split('.'); if (!g || more != null) return false;
    const raw = (x) => Uint8Array.from(atob(x.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)), obj = (x) => JSON.parse(new TextDecoder().decode(raw(x)));
    const H = obj(h), c = obj(b), R = FB_ROBOT, now = Date.now() / 1000;
    if (H.alg !== 'RS256' || c.iss !== R.iss || c.aud !== R.aud || c.ref !== R.ref || c.workflow_ref !== R.wf || String(c.repository_id) !== R.repository_id || String(c.repository_owner_id) !== R.repository_owner_id || !(c.exp > now) || !(c.nbf <= now + 60)) return false;
    const r = await fetch(R.iss + '/.well-known/jwks'); if (!r.ok) return false;
    const k = ((await r.json()).keys || []).find((x) => x.kid === H.kid && x.kty === 'RSA'); if (!k) return false;
    const key = await crypto.subtle.importKey('jwk', { kty: 'RSA', n: k.n, e: k.e }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    return await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, raw(g), new TextEncoder().encode(h + '.' + b));
  } catch (e) { return false; }
}
// Open reports plus everything from the last 30 days (first names only, no tokens, Discord names, pictures or private notes), and
// the votes added up per feature without names.
async function fbDigest(kv) {
  const now = Date.now(), keys = async (prefix, max) => { const L = []; let cursor; do { const l = await kv.list({ prefix, limit: 500, cursor }); L.push(...l.keys); cursor = l.list_complete ? '' : l.cursor; } while (cursor && L.length < max); return L; };
  const read = async (names) => { const L = []; for (let i = 0; i < names.length; i += 25) L.push(...await Promise.all(names.slice(i, i + 25).map(async (k) => { try { return JSON.parse(await kv.get(k)); } catch (e) { return null; } }))); return L.filter(Boolean); };
  const rk = await keys('fb:r:', 2000), pick = rk.filter((k) => { const m = k.metadata || {}; return !m.at || m.at > now - 30 * 864e5 || !['done', 'no'].includes(m.st); }), vk = await keys('fb:v:', 2000), kk = await keys('fb:k:', 1000);
  const reports = (await read(pick.slice(0, 250).map((k) => k.name))).map((r) => { const f = r.from || {}, last = r.talk.length ? r.talk[r.talk.length - 1] : null;
    return { id: r.id, ty: r.ty, area: r.area, at: r.at, st: r.st, up: r.up || r.at, name: ownFirst(r.name), t: r.t, better: r.better, prompt: r.prompt, often: r.often, sev: r.sev, topic: r.topic, pics: r.pics.length, hints: r.hints || [], waiting: last && last.w === 'me' ? { t: last.t, at: last.at } : null,
      from: { ed: f.ed, ver: f.ver, os: f.os, br: f.br, dev: f.dev, look: f.look, page: f.page, sw: f.sw } }; });
  const votes = await read(vk.slice(0, 500).map((k) => k.name)), sum = (L) => { const S = {}; for (const v of L) for (const [id, x] of Object.entries(v.r || {})) { const q = S[id] || (S[id] = { n: x.n, up: 0, down: 0, use: 0, fav: 0 }); if (x.v === 1) q.up++; if (x.v === -1) q.down++; if (x.u) q.use++; if (x.f) q.fav++; } return S; };
  // 🧰 My Club Kit answers, added up without names: types, setup per device, looks, alerts, stars, what's on, and why things get put away
  const kits = await read(kk.slice(0, 200).map((k) => k.name)), K = { players: kits.length, day: kits.filter((k) => k.at > now - 864e5).length, types: {}, own: [], device: {}, look: {}, way: {}, fav: {}, on: {}, why: {}, use: {} }, add = (o, k) => { if (k) o[k] = (o[k] || 0) + 1; };
  for (const k of kits) {
    k.types.forEach((t) => add(K.types, t)); if (k.own && K.own.length < 40) K.own.push(k.own); add(K.device[k.dev] || (K.device[k.dev] = {}), k.pre || 'own mix'); add(K.look, k.look); add(K.way, k.al.way); k.fav.forEach((f) => add(K.fav, f)); k.on.forEach((f) => add(K.on, f));
    for (const [f, w] of Object.entries(k.why)) add(K.why[f] || (K.why[f] = {}), ['', 'no need', 'too busy', 'did not work'][w]); for (const [d, u] of Object.entries(k.use)) if (u) add(K.use, d);
  }
  return { ok: true, at: now, kits: K, reports, left: { reports: Math.max(0, pick.length - 250), votes: Math.max(0, vk.length - 500) }, voters: votes.length, votes: sum(votes), changed: { voters: votes.filter((v) => v.at > now - 864e5).length, votes: sum(votes.filter((v) => v.at > now - 864e5)) } };
}
// ☁️ /kitsave: a Club Kit's online copy (Club Kit 1.358+, only for players who turn it on). The kit locks it with the player's
// 16-letter code before sending, so what is kept here can't be read by anyone, admins included. id = a name made from the code,
// t = proof of the code (only its hash is kept). R2 "kitsave/<id>"; a copy nobody has updated for 400 days is thrown out.
// GET ?id → the locked bytes · POST ?id&t&do=put (body) · POST ?id&t&do=drop
const KITSAVE_MAX = 1200000, KITSAVE_DAYS = 400;
async function kitSaveRoute(req, env, url) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json', 'cache-control': 'no-store' }, out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: H });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const R2 = env.CLIPVIDS, kv = clanKV(env), id = url.searchParams.get('id') || '', key = 'kitsave/' + id;
  if (!R2 || !kv) return out({ error: 'Online copies aren\'t set up yet.' }, 503);
  if (!/^[0-9a-f]{40}$/.test(id)) return out({ error: 'That code isn\'t right.' }, 400);
  if (req.method === 'GET') {
    const o = await R2.get(key); if (!o) return out({ error: 'Not found' }, 404);
    return new Response(o.body, { headers: { ...LOGO_CORS, 'content-type': 'application/octet-stream', 'cache-control': 'no-store' } });
  }
  if (req.method !== 'POST') return out({ error: 'GET or POST only.' }, 405);
  const t = url.searchParams.get('t') || '', what = url.searchParams.get('do'); if (!/^[0-9a-f]{64}$/.test(t)) return out({ error: 'That code isn\'t right.' }, 400);
  const a = await sha('kitsave:' + t), old = await R2.head(key);
  if (old && (old.customMetadata || {}).a !== a) return out({ error: 'That code isn\'t right.' }, 403);
  if (what === 'drop') { if (old) await R2.delete(key); return out({ ok: true }); }
  if (what !== 'put') return out({ error: 'Nothing to do.' }, 400);
  if (Number(req.headers.get('content-length')) > KITSAVE_MAX) return out({ error: 'Your kit is too big for an online copy.' }, 413);
  const body = await req.arrayBuffer(); if (body.byteLength < 40) return out({ error: 'Nothing came through.' }, 400); if (body.byteLength > KITSAVE_MAX) return out({ error: 'Your kit is too big for an online copy.' }, 413);
  if (!old) {   // a new copy: a few a day from one place
    const rk = 'ksrl:' + (await sha((req.headers.get('cf-connecting-ip') || 'x') + new Date().toISOString().slice(0, 10))).slice(0, 16), n = Number(await kv.get(rk)) || 0;
    if (n >= 12) return out({ error: 'Too many new online copies today. Try again tomorrow.' }, 429);
    await kv.put(rk, String(n + 1), { expirationTtl: 90000 });
    try { const L = await R2.list({ prefix: 'kitsave/' }), gone = L.objects.filter((x) => Date.now() - new Date(x.uploaded).getTime() > KITSAVE_DAYS * 864e5).map((x) => x.key); if (gone.length) await R2.delete(gone); } catch (e) {}
  } else if (Date.now() - new Date(old.uploaded).getTime() < 5000) return out({ error: 'Just saved. Give it a few seconds.' }, 429);
  await R2.put(key, body, { httpMetadata: { contentType: 'application/octet-stream' }, customMetadata: { a } });
  return out({ ok: true });
}

async function feedbackRoute(req, env, ctx) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env), R2 = env.CLIPVIDS; if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const topics = async () => { try { const t = JSON.parse(await kv.get('fb:topics')); return Array.isArray(t) ? t : FB_TOPICS; } catch (e) { return FB_TOPICS; } };
  if (req.method === 'GET') return out({ topics: await topics() }, 200, { 'cache-control': 'public, max-age=300' });
  if (req.method !== 'POST') return out({ error: 'GET or POST only.' }, 405);
  if (Number(req.headers.get('content-length')) > 9.5e6) return out({ error: 'Those pictures are too big together. Take one off and try again.' }, 413);
  const o = await req.json().catch(() => null) || {};
  const txt = (v, n) => String(v == null ? '' : v).replace(/[<>]/g, '').replace(/@(everyone|here)/gi, '@\u200b$1').replace(/\r/g, '').trim().slice(0, n);
  const line = (v, n) => txt(v, n * 2).replace(/\s+/g, ' ').slice(0, n), okId = (v) => (/^[a-z0-9]{10,16}$/.test(String(v || '')) ? String(v) : '');
  const load = async (id) => { try { return id ? JSON.parse(await kv.get('fb:r:' + id)) : null; } catch (e) { return null; } };
  const save = (r) => kv.put('fb:r:' + r.id, JSON.stringify(r), { metadata: { ty: r.ty, area: r.area, st: r.st, at: r.at, n: r.name.slice(0, 40), c: r.club || '', p: r.pics.length, s: r.t.replace(/\s+/g, ' ').slice(0, 110), pr: r.prompt ? 1 : 0, ss: r.ss ? 1 : 0, w: r.talk.length && r.talk[r.talk.length - 1].w === 'me' ? 1 : 0, ed: String((r.from || {}).ed || '').slice(0, 24) } });
  const admin = !!env.SHARED_SECRET && o.key === env.SHARED_SECRET, mine = (r) => !!r && !!o.tok && r.tok === o.tok;
  const pub = (r) => ({ id: r.id, ty: r.ty, at: r.at, st: r.st, t: r.t.slice(0, 140), talk: r.talk, up: r.up || r.at });

  if (o.do === 'send') {
    if (String(o.hp || '')) return out({ ok: true, id: 'thanks', tok: '' });   // a form robot filled the hidden box
    const ty = FB_TYPES[o.ty] ? o.ty : '', t = txt(o.t, 3000), name = line(o.name, 40);
    if (!ty) return out({ error: 'Pick what kind of feedback it is first.' }, 400);
    if (name.length < 2) return out({ error: 'Put your owner name on it, so we know who to thank.' }, 400);
    if (t.length < 8) return out({ error: 'Tell us a little more first.' }, 400);
    const pics = [];
    for (const p of (Array.isArray(o.pics) ? o.pics : []).slice(0, FB_PICS)) {
      let b; try { b = skinB64(p.b64, /^data:image\/\w+;base64,/); } catch (e) { return out({ error: 'One of the pictures didn\'t come through. Take it off and add it again.' }, 400); }
      const z = b.length > 24 ? imgSize(b) : null;
      if (!z || !z.w || !z.h || z.w > 4000 || z.h > 6000) return out({ error: 'Screenshots need to be a normal PNG or JPG picture.' }, 400);
      if (b.length > FB_PIC_MAX) return out({ error: 'One of the pictures is too big.' }, 413);
      pics.push({ b, k: p.k === 'spot' ? 'spot' : 'full', ct: z.type === 'png' ? 'image/png' : 'image/jpeg', w: z.w, h: z.h });
    }
    if (!(await clanLimit(env, req, 'feedback', 10))) return out({ error: 'That\'s a lot of feedback for one hour. Thank you! Try again a little later.' }, 429);
    const rnd = crypto.getRandomValues(new Uint8Array(20)), hex = [...rnd].map((x) => x.toString(16).padStart(2, '0')).join('');
    const id = (9e12 - Date.now()).toString(36) + hex.slice(0, 4), f = o.from && typeof o.from === 'object' ? o.from : {}, from = {};
    ['ed', 'ver', 'os', 'br', 'dev', 'scr', 'win', 'zoom', 'look', 'lang', 'tz', 'title', 'sw', 'opts'].forEach((k) => { const v = line(f[k], k === 'sw' ? 2500 : k === 'opts' ? 1200 : 90); if (v) from[k] = v; });
    from.page = fbUrl(f.page);
    const r = { id, tok: hex.slice(4, 36), at: Date.now(), ty, area: line(o.area, 20).replace(/[^\w-]/g, '') || 'other', t, name, club: String(o.club || '').replace(/\D/g, '').slice(0, 9),
      disc: line(o.disc, 40), often: line(o.often, 40), sev: line(o.sev, 40), better: txt(o.better, 1200), prompt: txt(o.prompt, 2500), topic: line(o.topic, 140), ss: !!o.ss,
      from, pics: pics.map((p) => ({ k: p.k, ct: p.ct, w: p.w, h: p.h })), st: 'new', note: '', talk: [], log: [{ at: Date.now(), x: 'sent' }],
      hints: (Array.isArray(o.hints) ? o.hints : []).slice(0, 8).filter((h) => h && FB_HINTS.includes(h.k) && ['shown', 'tried', 'no'].includes(h.did)).map((h) => ({ n: line(h.n, 60), k: h.k, did: h.did })) };
    for (let n = 0; n < pics.length; n++) { const key = 'feedback/' + id + '-' + n; if (R2) await R2.put(key, pics[n].b, { httpMetadata: { contentType: pics[n].ct } }); else await kv.put('fbp:' + key, pics[n].b); }
    await save(r);
    if (env.FEEDBACK_CHANNEL && env.BOT_TOKEN) ctx.waitUntil(fetch(`${API}/channels/${env.FEEDBACK_CHANNEL}/messages`, { method: 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN }, body: JSON.stringify({
      embeds: [{ title: FB_TYPES[ty] + ' · ' + ownFirst(name), description: t.slice(0, 600), color: ty === 'bug' ? 0xc8102e : ty === 'idea' ? 0xf2b705 : ty === 'close' ? 0x4ade80 : 0x3b82f6, url: 'https://smallball.club/feedback/admin/#' + id }], allowed_mentions: { parse: [] } }) }).catch(() => {}));
    return out({ ok: true, id, tok: r.tok });
  }
  if (o.do === 'rate') {
    const tok = /^[a-f0-9]{32}$/.test(String(o.tok || '')) ? String(o.tok) : '', name = line(o.name, 40), r = {};
    if (!tok) return out({ error: 'That vote didn\'t come through. Try again.' }, 400);
    if (name.length < 2) return out({ error: 'Put your owner name on it first.' }, 400);
    if (!(await clanLimit(env, req, 'feedbackrate', 120))) return out({ error: 'That\'s a lot of votes for one hour. Try again a little later.' }, 429);
    for (const [k, x] of Object.entries(o.r && typeof o.r === 'object' ? o.r : {}).slice(0, 200)) {
      if (!/^[a-z0-9]{2,24}$/.test(k) || !x || typeof x !== 'object') continue;
      const v = x.v === 1 || x.v === -1 ? x.v : 0, u = x.u ? 1 : 0, f = x.f && v === 1 ? 1 : 0, n = line(x.n, 60); if (n && (v || u || f)) r[k] = { v, u, f, n };
    }
    if (Object.keys(r).length) await kv.put('fb:v:' + tok, JSON.stringify({ n: name, c: String(o.club || '').replace(/\D/g, '').slice(0, 9), ed: line(o.ed, 30), at: Date.now(), r })); else await kv.delete('fb:v:' + tok);
    return out({ ok: true });
  }
  if (o.do === 'kit') {
    const tok = /^[a-f0-9]{32}$/.test(String(o.tok || '')) ? String(o.tok) : '', name = line(o.name, 40);
    if (!tok) return out({ error: 'Those answers didn\'t come through. Try again.' }, 400);
    if (!(await clanLimit(env, req, 'feedbackkit', 60))) return out({ error: 'That\'s a lot of changes for one hour. Try again a little later.' }, 429);
    if (o.s === null) { await kv.delete('fb:k:' + tok); return out({ ok: true }); }
    if (name.length < 2 || !o.s || typeof o.s !== 'object') return out({ error: 'Those answers need an owner name.' }, 400);
    await kv.put('fb:k:' + tok, JSON.stringify(Object.assign({ n: name, c: String(o.club || '').replace(/\D/g, '').slice(0, 9), at: Date.now() }, fbKit(o.s, line)))); return out({ ok: true });
  }
  if (o.do === 'mine') {
    const L = (Array.isArray(o.list) ? o.list : []).slice(0, 12), res = [];
    for (const x of L) { const r = await load(okId(x && x.id)); if (r && x.tok && r.tok === x.tok) res.push(pub(r)); }
    return out({ ok: true, list: res });
  }
  if (o.do === 'pic') {
    const r = await load(okId(o.id)), n = Math.floor(Number(o.n)) || 0;
    if (!r || !(admin || mine(r)) || !r.pics[n]) return out({ error: 'No picture there.' }, 404);
    const key = 'feedback/' + r.id + '-' + n; let b = null;
    if (R2) { const g = await R2.get(key); if (g) b = await g.arrayBuffer(); }
    if (!b) b = await kv.get('fbp:' + key, 'arrayBuffer');
    if (!b) return out({ error: 'That picture is gone.' }, 404);
    return new Response(b, { headers: { ...LOGO_CORS, 'content-type': r.pics[n].ct, 'cache-control': 'private, no-store', 'x-content-type-options': 'nosniff' } });
  }
  if (o.do === 'say') {
    const r = await load(okId(o.id)); if (!mine(r)) return out({ error: 'That report isn\'t on this device.' }, 404);
    if (!(await clanLimit(env, req, 'feedbacksay', 20))) return out({ error: 'Slow down a little. Try again later.' }, 429);
    const t = txt(o.t, 1000); if (t.length < 2) return out({ error: 'Write something first.' }, 400);
    r.talk = r.talk.concat([{ w: 'me', t, at: Date.now() }]).slice(-40); await save(r); return out({ ok: true, r: pub(r) });
  }
  if (o.do === 'digest') {
    if (!(await fbRobot(o.gh))) return out({ error: 'Only the daily summary robot can read this.' }, 403);
    return out(await fbDigest(kv), 200, { 'cache-control': 'private, no-store' });
  }
  if (!admin) return out({ error: (await clanLimit(env, req, 'feedbackadm', 20)) ? 'Wrong admin key.' : 'Too many tries. Wait an hour.' }, 403);
  if (o.do === 'all') {
    const l = await kv.list({ prefix: 'fb:r:', limit: 500, cursor: o.cur || undefined });
    return out({ ok: true, rows: l.keys.map((k) => Object.assign({ id: k.name.slice(5) }, k.metadata || {})), cur: l.list_complete ? '' : l.cursor || '', topics: o.cur ? undefined : await topics(), channel: !!env.FEEDBACK_CHANNEL });
  }
  if (o.do === 'rates') {
    const l = await kv.list({ prefix: 'fb:v:', limit: 100, cursor: o.cur || undefined });
    const rows = await Promise.all(l.keys.map(async (k) => { try { return Object.assign({ id: k.name.slice(5) }, JSON.parse(await kv.get(k.name))); } catch (e) { return null; } }));
    return out({ ok: true, rows: rows.filter((x) => x && x.r), cur: l.list_complete ? '' : l.cursor || '' });
  }
  if (o.do === 'kits') {
    const l = await kv.list({ prefix: 'fb:k:', limit: 100, cursor: o.cur || undefined });
    const rows = await Promise.all(l.keys.map(async (k) => { try { return JSON.parse(await kv.get(k.name)); } catch (e) { return null; } }));
    return out({ ok: true, rows: rows.filter(Boolean), cur: l.list_complete ? '' : l.cursor || '' });
  }
  if (o.do === 'unrate') { if (/^[a-f0-9]{32}$/.test(String(o.id || ''))) await kv.delete('fb:v:' + o.id); return out({ ok: true }); }
  if (o.do === 'topics') {
    const T = (Array.isArray(o.topics) ? o.topics : []).slice(0, 30).map((x) => ({ id: line(x && x.id, 24).replace(/[^\w-]/g, '') || 't' + Math.random().toString(36).slice(2, 9), q: line(x && x.q, 140), area: line(x && x.area, 20).replace(/[^\w-]/g, '') || 'other' })).filter((x) => x.q.length > 5);
    await kv.put('fb:topics', JSON.stringify(T)); return out({ ok: true, topics: T });
  }
  const r = await load(okId(o.id)); if (!r) return out({ error: 'No report with that ID.' }, 404);
  if (o.do === 'get') { const c = Object.assign({}, r); delete c.tok; return out({ ok: true, r: c }); }
  if (o.do === 'drop') {
    for (let n = 0; n < r.pics.length; n++) { const key = 'feedback/' + r.id + '-' + n; if (R2) await R2.delete(key); else await kv.delete('fbp:' + key); }
    await kv.delete('fb:r:' + r.id); return out({ ok: true });
  }
  if (o.do === 'set') {
    if (FB_ST.includes(o.st) && o.st !== r.st) { r.st = o.st; r.up = Date.now(); r.log = r.log.concat([{ at: Date.now(), x: o.st }]).slice(-40); }
    if (FB_TYPES[o.ty]) r.ty = o.ty;
    if (o.note != null) r.note = txt(o.note, 1500);
    if (o.reply != null) { const t = txt(o.reply, 1000); if (t) { r.talk = r.talk.concat([{ w: 'slip', t, at: Date.now() }]).slice(-40); r.up = Date.now(); r.log = r.log.concat([{ at: Date.now(), x: 'reply' }]).slice(-40); } }
    await save(r); const c = Object.assign({}, r); delete c.tok; return out({ ok: true, r: c });
  }
  return out({ error: 'Unknown action.' }, 400);
}

// 🔥 SmallBall Hot Takes (Slip, Dec 16: "a SmallBall hot take form" whose takes go to the booth, radio and segments; each
// take also goes to a Discord hot-corner channel "so folks can debate", and the debate transcript can feed Lore and the
// booth). The page is smallball.club/hottakes/; Slip approves on hottakes/admin/ before anything airs on SBSN.
//   POST /hottakes { do: 'send', t, topic, heat, name, club, credit }   one take (4 an hour per address; with the admin key,
//                                         e.g. On Air's chat !take, no limit and src 'twitch')
//   GET  /hottakes                        approved takes only (Air it), newest first, credit already cut by the first-name rule
//   POST /hottakes { key, do: 'all' }     every take, waiting and tossed too (admin key = SHARED_SECRET)
//   POST /hottakes { key, do: 'set', id, st?, t?, reply?, hc?, tn? }   approve (st 'ok'), toss ('no'), back to waiting
//                                         ('new'), aired ('aired'); fix the wording (t); booth reply line; Hot Corner / Tonight pins
//   POST /hottakes { key, do: 'aired', id }   On Air marks a take as played
//   POST /hottakes { key, do: 'talk', id }    pulls the take's Discord debate thread back as a transcript (kept on the take)
// Set Worker variable HOTTAKE_CHANNEL (the hot-corner channel's ID): every new take posts there and opens its own thread.
// Reading the thread back needs the bot's Message Content Intent switched on (Discord Developer Portal → Bot).
const HT_TOPICS = { game: '⚾ The game', parks: '🏟 Parks', trainer: '🏋 Trainer & skills', hill: '⛰️ The Hill', tourney: '🏆 Tournaments', pro: '🌐 ProLeagues', owners: '👥 Owners & community', other: '🤷 Other' };
const HT_HEAT = ['', '🌶 Warm', '🌶🌶 Spicy', '🌶🌶🌶 Scorching'];
const htWho = (r) => (r.credit && r.name ? ownFirst(r.name) : 'a fan') + (r.credit && r.club ? ' · #' + r.club : '');
async function hotTakesRoute(req, env, ctx) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env); if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const read = async () => { try { return JSON.parse((await kv.get('hottakes')) || '[]'); } catch (e) { return []; } };
  const save = (all) => kv.put('hottakes', JSON.stringify(all.slice(-500)));
  const pub = (r) => ({ id: r.id, t: r.t, topic: r.topic, heat: r.heat, who: htWho(r), at: r.at, ok: r.ok || r.at, aired: r.aired || 0, n: r.n || 0, reply: r.reply || '', hc: !!r.hc, tn: !!r.tn, src: r.src });
  if (req.method === 'GET') {
    const all = (await read()).filter((r) => r.st === 'ok' || r.st === 'aired').sort((a, b) => (b.ok || b.at) - (a.ok || a.at)).slice(0, 60);
    return out({ takes: all.map(pub) }, 200, { 'cache-control': 'public, max-age=30' });
  }
  if (req.method !== 'POST') return out({ error: 'GET or POST only.' }, 405);
  const o = await req.json().catch(() => ({}));
  const admin = !!env.SHARED_SECRET && o.key === env.SHARED_SECRET;
  const txt = (v, n) => String(v == null ? '' : v).replace(/[<>]/g, '').replace(/@(everyone|here)/gi, '@\u200b$1').replace(/\s+/g, ' ').trim().slice(0, n);
  if (o.do === 'send') {
    if (String(o.hp || '')) return out({ ok: true });   // a form robot filled the hidden box
    if (!admin && !(await clanLimit(env, req, 'hottake', 4))) return out({ error: 'That\'s a lot of takes for one hour. Save some heat for later!' }, 429);
    const t = txt(o.t, 200); if (t.length < 8) return out({ error: 'Write a little more of your take first.' }, 400);
    const r = { id: 'H' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), at: Date.now(), t, topic: HT_TOPICS[o.topic] ? o.topic : 'other',
      heat: Math.min(3, Math.max(1, Number(o.heat) || 2)), name: txt(o.name, 40), club: String(o.club || '').replace(/\D/g, '').slice(0, 9), credit: o.credit !== false,
      src: admin && o.src === 'twitch' ? 'twitch' : 'web', st: 'new' };
    if (env.HOTTAKE_CHANNEL && env.BOT_TOKEN) {   // 🎤 the hot-corner channel: the take, then its own thread to argue in
      const D = { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN };
      try {
        const m = await (await fetch(`${API}/channels/${env.HOTTAKE_CHANNEL}/messages`, { method: 'POST', headers: D, body: JSON.stringify({
          embeds: [{ title: '🔥 New hot take', description: '> ' + t + '\n\n— ' + htWho(r) + (r.src === 'twitch' ? ' (SBSN chat)' : ''), color: 0xff6b35,
            footer: { text: HT_TOPICS[r.topic] + ' · ' + HT_HEAT[r.heat] + ' · Hot or not? Argue it out in the thread. Send yours: smallball.club/hottakes' } }], allowed_mentions: { parse: [] } }) })).json();
        if (m && m.id) {
          r.msg = m.id;
          const th = await (await fetch(`${API}/channels/${env.HOTTAKE_CHANNEL}/messages/${m.id}/threads`, { method: 'POST', headers: D, body: JSON.stringify({ name: ('🔥 ' + t).slice(0, 95), auto_archive_duration: 10080 }) })).json();
          if (th && th.id) r.thread = th.id;
          await fetch(`${API}/channels/${env.HOTTAKE_CHANNEL}/messages/${m.id}/reactions/${encodeURIComponent('🔥')}/@me`, { method: 'PUT', headers: D }).catch(() => {});
          await fetch(`${API}/channels/${env.HOTTAKE_CHANNEL}/messages/${m.id}/reactions/${encodeURIComponent('🧊')}/@me`, { method: 'PUT', headers: D }).catch(() => {});
        }
      } catch (e) {}
    }
    const all = await read(); all.push(r); await save(all);
    return out({ ok: true, id: r.id, posted: !!r.msg });
  }
  if (!admin) { await clanLimit(env, req, 'hottakeadm', 20); return out({ error: 'Wrong admin key.' }, 403); }
  const all = await read();
  if (o.do === 'all') return out({ ok: true, all: all.slice().reverse(), channel: !!env.HOTTAKE_CHANNEL });
  const r = all.find((x) => x.id === o.id); if (!r) return out({ error: 'No take with that ID.' }, 404);
  if (o.do === 'set') {
    if (['new', 'ok', 'no', 'aired'].includes(o.st)) { r.st = o.st; if (o.st === 'ok' && !r.ok) r.ok = Date.now(); }
    if (o.t != null) { const t = txt(o.t, 200); if (t.length >= 8) r.t = t; }
    if (o.reply != null) r.reply = txt(o.reply, 240);
    if (o.hc != null) r.hc = !!o.hc;
    if (o.tn != null) r.tn = !!o.tn;
    await save(all); return out({ ok: true, take: r });
  }
  if (o.do === 'aired') { r.st = 'aired'; r.aired = Date.now(); r.n = (r.n || 0) + 1; await save(all); return out({ ok: true }); }
  if (o.do === 'talk') {
    if (!r.thread || !env.BOT_TOKEN) return out({ error: 'This take has no Discord thread.' }, 400);
    const ms = await (await fetch(`${API}/channels/${r.thread}/messages?limit=100`, { headers: { Authorization: 'Bot ' + env.BOT_TOKEN } })).json().catch(() => null);
    if (!Array.isArray(ms)) return out({ error: 'Discord wouldn\'t share the thread (' + ((ms && ms.message) || 'no answer') + ').' }, 502);
    const tr = ms.filter((m) => m && !(m.author && m.author.bot) && m.content).reverse().map((m) => ({ a: ownFirst((m.author && (m.author.global_name || m.author.username)) || 'someone'), c: String(m.content).replace(/<@!?\d+>/g, '@someone').slice(0, 400), at: Date.parse(m.timestamp) || 0 }));
    r.tr = tr.slice(-80); r.trAt = Date.now(); await save(all);
    return out({ ok: true, tr: r.tr, empty: !tr.length && ms.length > 0 });
  }
  return out({ error: 'Unknown action.' }, 400);
}

// 🌤 Diamond in the Sky (Slip, Dec 14): when a Club Kit owner uses a Rookie or Super Rookie ticket and says yes, the kit
// sends the man who left (his card as SmallBall showed it to his owner). Nothing here touches SmallBall.
//   POST /sky { do: 'add', man }        from the kit, one man; same man (player ID) twice = ignored. 12 per club a day,
//                                       30 per address an hour. JSON only, fixed fields, numbers clamped, text cut short.
//   GET  /sky/queue                     public: men sent in the last 21 days (skills only where the owner said show them).
//                                       The Player leaders robot (scripts/sky.mjs) checks each one against SmallBall and
//                                       writes the checked ones to docs/sky/sky.json, which the page reads.
//   GET  /sky/hidden                    public: player IDs and clubs ("c<club id>") Slip has taken down; the page skips them.
//   POST /sky { key, do: 'hide'|'show', id }   Slip (admin key = SHARED_SECRET): take a man (player ID) or a whole club down.
//   GET  /sky/export?key=…              Slip: every full snapshot ever sent (skills to the decimal, player ID), for the Commish.
// KV (Clan HQ KV): skyq (queue, newest 400), skysnap:<player id> (full snapshot, kept), skyhide, skyday:<club>:<date>.
const SKY_POS = ['P', 'C', '1B', '2B', 'SS', '3B', 'LF', 'CF', 'RF', 'Bench'];
const SKY_WHY = ['slow', 'forget', 'fit', 'bench', 'rest', 'super', 'other'];
function skyClean(m) {
  const n = (v, lo, hi, dp) => { const x = Number(v); if (!isFinite(x)) return 0; const c = Math.max(lo, Math.min(hi, x)); return dp ? Math.round(c * 1e3) / 1e3 : Math.round(c); };
  const t = (v, k) => String(v == null ? '' : v).replace(/[\u0000-\u001f<>{}\[\]\\`]/g, '').replace(/\s+/g, ' ').trim().slice(0, k);
  const pid = String(m && m.pid || '').replace(/\D/g, '').slice(0, 12), cid = n(m && m.cid, 0, 1e8);
  if (!pid || !cid) return null;
  const c = {}; let ck = 0;
  for (const [k, v] of Object.entries((m && m.c) || {})) { if (ck >= 30) break; const kk = String(k).replace(/[^a-z0-9_]/gi, '').slice(0, 24); if (kk && isFinite(Number(v))) { c[kk] = n(v, 0, 1e6, 1); ck++; } }
  const sk = Array.isArray(m.sk) ? m.sk.slice(0, 7).map((v) => n(v, 0, 1000, 1)) : null;
  return { pid, cid, n: t(m.n, 24) || 'Player', pos: SKY_POS.includes(m.pos) ? m.pos : 'Bench', st: n(m.st, 0, 9),
    tix: m.tix === 'super_rookie' ? 'super_rookie' : 'rookie', at: new Date().toISOString().slice(0, 10),
    hat: n(m.hat, 0, 255), uni: n(m.uni, 0, 255), skin: n(m.skin, 0, 3), lefty: m.lefty ? 1 : 0, tp: n(m.tp, 0, 1e5),
    cn: t(m.cn, 40), why: SKY_WHY.includes(m.why) ? m.why : '', note: t(m.note, 80), pub: m.pub ? 1 : 0, sk: sk && sk.length === 7 ? sk : null, c };
}
async function skyRoute(req, env, url) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json', 'x-content-type-options': 'nosniff' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env); if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const get = async (k, d) => { try { return JSON.parse((await kv.get(k)) || 'null') || d; } catch (e) { return d; } };
  const pub = (m) => { const o = Object.assign({}, m); if (!o.pub) delete o.sk; delete o.tp; return o; };
  if (req.method === 'GET' && url.pathname === '/sky/queue') {
    const cut = new Date(Date.now() - 21 * 864e5).toISOString().slice(0, 10);
    return out({ v: 1, men: (await get('skyq', [])).filter((m) => m.at >= cut).map(pub) }, 200, { 'cache-control': 'public, max-age=60' });
  }
  if (req.method === 'GET' && url.pathname === '/sky/hidden') return out({ hide: await get('skyhide', []) }, 200, { 'cache-control': 'public, max-age=60' });
  if (req.method === 'GET' && url.pathname === '/sky/export') {
    if (!env.SHARED_SECRET || url.searchParams.get('key') !== env.SHARED_SECRET) return out({ error: 'not allowed' }, 403);
    const men = []; let cur;
    do { const l = await kv.list({ prefix: 'skysnap:', cursor: cur }); for (const k of l.keys) { const m = await get(k.name, null); if (m) men.push(m); } cur = l.list_complete ? null : l.cursor; } while (cur && men.length < 5000);
    return out({ v: 1, at: new Date().toISOString(), men });
  }
  if (req.method !== 'POST' || url.pathname !== '/sky') return out({ error: 'Not here.' }, 404);
  const raw = await req.text(); if (raw.length > 4096) return out({ error: 'Too big.' }, 413);
  let o; try { o = JSON.parse(raw); } catch (e) { return out({ error: 'Not JSON.' }, 400); }
  if (o.do === 'hide' || o.do === 'show') {
    if (!env.SHARED_SECRET || o.key !== env.SHARED_SECRET) { await clanLimit(env, req, 'skyadmin', 20); return out({ error: 'Wrong admin key.' }, 403); }
    const id = String(o.id || '').trim(); if (!/^(c?\d{1,12})$/.test(id)) return out({ error: 'A player ID, or c + a club ID.' }, 400);
    let hide = (await get('skyhide', [])).filter((x) => x !== id); if (o.do === 'hide') hide = [id].concat(hide).slice(0, 2000);
    await kv.put('skyhide', JSON.stringify(hide)); return out({ ok: true, hide });
  }
  if (o.do === 'check') return out({ ok: !!(env.SHARED_SECRET && o.key === env.SHARED_SECRET) });
  if (o.do !== 'add') return out({ error: 'Unknown action.' }, 400);
  if (!(await clanLimit(env, req, 'skyadd', 30))) return out({ error: 'Too many for now. Try again in an hour.' }, 429);
  const m = skyClean(o.man || {}); if (!m) return out({ error: 'Needs a player ID and a club ID.' }, 400);
  // A Rookie ticket keeps the player ID (Dec 14: Storyteller -> Jerry, same ID), so key by ID + name.
  const sk1 = 'skysnap:' + m.pid + ':' + m.n.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 24);
  if (await kv.get(sk1) || await kv.get('skysnap:' + m.pid).then((x) => x && JSON.parse(x).n === m.n)) return out({ ok: true, dup: true });
  const dk = 'skyday:' + m.cid + ':' + m.at, nd = Number(await kv.get(dk)) || 0;
  if (nd >= 12) return out({ error: 'That club already sent 12 men today.' }, 429);
  await kv.put(dk, String(nd + 1), { expirationTtl: 2 * 864e5 });
  await kv.put(sk1, JSON.stringify(m));
  const q = (await get('skyq', [])).filter((x) => !(x.pid === m.pid && x.n === m.n));
  await kv.put('skyq', JSON.stringify([m].concat(q).slice(0, 400)));
  return out({ ok: true });
}

// 📧 SmallBall.club emails (Slip, Dec 13): the two Apps Scripts send every email through here, so it comes from
// alerts@smallball.club instead of Slip's Google address. Needs Cloudflare Email Service: smallball.club added as a sending
// domain, and a "Send email" binding named EMAIL on this Worker. Optional plain-text settings: MAIL_FROM (default
// alerts@smallball.club), MAIL_REPLY_TO. On the Workers Free plan Cloudflare only delivers to verified addresses; anything
// else comes back E_RECIPIENT_NOT_ALLOWED and the script sends that one through Google instead.
// GET /mail?key=<SHARED_SECRET> → { ready, from }.  POST { secret, to, subject, html?, text?, name?, replyTo?, inReplyTo?,
// references?, unsub? } → { ok: true, id } or { ok: false, code, why }.
// 📊 Email counter (Slip, Dec 19: "can we check how many emails we've sent so far?" … "start rationing emails"): every email the
// bot sends adds 1 to this month's tally (UTC calendar month, like Cloudflare's bill), split by sender name (Round-Up, On Deck,
// Challenged, Hold the Hill…) and by day. KV 'mailn:YYYY-MM' = { n, k: { name: count }, d: { 'DD': count } }. Read-then-write, so two
// sends in the same instant can count as one: close enough for a budget. GET /mail?key= returns it as `count`.
const mailMonth = () => new Date().toISOString().slice(0, 7);
async function mailCountGet(env, month) {
  try { const o = JSON.parse((await clanKV(env).get('mailn:' + (month || mailMonth()))) || 'null'); return Object.assign({ month: month || mailMonth(), n: 0, k: {}, d: {} }, o || {}); }
  catch (e) { return { month: month || mailMonth(), n: 0, k: {}, d: {} }; }
}
async function mailCountAdd(env, name) {
  try {
    const m = mailMonth(), o = await mailCountGet(env, m), k = String(name || 'SmallBall.club').slice(0, 60), d = new Date().toISOString().slice(8, 10);
    o.n = (o.n || 0) + 1; o.k[k] = (o.k[k] || 0) + 1; o.d[d] = (o.d[d] || 0) + 1;
    await clanKV(env).put('mailn:' + m, JSON.stringify(o), { expirationTtl: 400 * 86400 });
    return o.n;
  } catch (e) { return 0; }
}
async function mailRoute(req, env) {
  const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
  const from = String(env.MAIL_FROM || 'alerts@smallball.club').trim();
  if (req.method === 'GET') {
    if (!env.SHARED_SECRET || new URL(req.url).searchParams.get('key') !== env.SHARED_SECRET) return out({ ok: false, why: 'not allowed' }, 403);
    return out({ ready: !!(env.EMAIL && env.EMAIL.send), from, count: await mailCountGet(env) });   // 📊 this month's sends (Dec 19)
  }
  if (req.method !== 'POST') return out({ ok: false, why: 'POST only' }, 405);
  const o = await req.json().catch(() => ({}));
  if (!env.SHARED_SECRET || !o.secret || o.secret !== env.SHARED_SECRET) return out({ ok: false, why: 'not allowed' }, 403);
  if (!env.EMAIL || !env.EMAIL.send) return out({ ok: false, code: 'NO_BINDING', why: 'The bot has no EMAIL binding yet.' }, 503);
  const isMail = (e) => /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(String(e || ''));
  const to = String(o.to || '').trim().toLowerCase();
  if (!isMail(to)) return out({ ok: false, code: 'BAD_TO', why: 'Not an email address.' }, 400);
  const subject = String(o.subject || '').replace(/[\r\n]+/g, ' ').slice(0, 250);
  if (!subject || !(o.html || o.text)) return out({ ok: false, code: 'BAD_MESSAGE', why: 'Needs a subject and a body.' }, 400);
  const msg = { from: { email: from, name: String(o.name || 'SmallBall.club').replace(/[\r\n"<>]+/g, ' ').slice(0, 80) }, to, subject };
  if (o.html) msg.html = String(o.html);
  if (o.text) msg.text = String(o.text);
  const rt = String(o.replyTo || env.MAIL_REPLY_TO || '').trim(); if (isMail(rt)) msg.replyTo = rt;
  const H = {}, mid = (v) => String(v || '').replace(/[\r\n]+/g, ' ').trim().slice(0, 2000);
  if (o.inReplyTo) H['In-Reply-To'] = mid(o.inReplyTo);   // threads a follow-up (a final score) under the first email
  if (o.references) H['References'] = mid(o.references);
  if (/^https:\/\/[^\s<>]+$/.test(String(o.unsub || ''))) H['List-Unsubscribe'] = '<' + String(o.unsub) + '>';
  if (Object.keys(H).length) msg.headers = H;
  try {
    const r = await env.EMAIL.send(msg);
    const n = await mailCountAdd(env, msg.from.name);
    return out({ ok: true, id: (r && r.messageId) || '', month: n });
  } catch (e) {
    return out({ ok: false, code: String((e && e.code) || 'ERROR'), why: String((e && e.message) || e).slice(0, 300) }, 502);
  }
}

// 📲 SmallBall.club phone alerts (Slip, Dec 14): the alerts page (docs/alerts/) is also a Home Screen app. A phone that turns
// alerts on gives us a Web Push address; the two Apps Scripts then send each alert as an email, a phone push, or both,
// through POST /push/send. Works on iPhone (iOS 16.4+, once the page is added to the Home Screen) and Android/computers.
// Nothing to set up in Cloudflare: the VAPID key pair (our push identity) is made on first use and kept in KV ('vapid');
// the private half never leaves the bot. Storage: 'pu:<email>' = { subs: [{ ep, p, a, at, ua }], log: [{ at, t, b, u, k, p, f }] } (p = reached a phone, f = why a phone was refused).
// The page signs in with the same key the alerts page uses (sha256(email|SHARED_SECRET|alerts), 22 chars), so no new login.
//   GET  /push/key                                  → { key }            (public key for subscribing)
//   POST /push/me    { email, k }                   → { ok, devices, log } (also marks this address as an app user)
//   POST /push/sub   { email, k, sub, ua }          → { ok, devices }
//   POST /push/unsub { email, k, ep }               → { ok, devices }
//   POST /push/test  { email, k, ep }               → { ok, sent, failed, here, why } (ep = the phone asking)
//   POST /push/send  { secret, to, title, body, url, tag, kind, badge, push } → { ok, sent, gone, failed, fails, app }
const PUSH_HOSTS = /^https:\/\/([a-z0-9-]+\.)*(push\.apple\.com|fcm\.googleapis\.com|android\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com|push\.api\.chromium\.org)\//i;
const b64u = (buf) => { const b = buf instanceof Uint8Array ? buf : new Uint8Array(buf); let s = ''; for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64u = (s) => { s = String(s || '').replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const r = atob(s), o = new Uint8Array(r.length); for (let i = 0; i < r.length; i++) o[i] = r.charCodeAt(i); return o; };
const cat = (...a) => { const n = a.reduce((x, y) => x + y.length, 0), o = new Uint8Array(n); let i = 0; a.forEach((x) => { o.set(x, i); i += x.length; }); return o; };
const utf8 = (s) => new TextEncoder().encode(s);
async function pushKeyKey(email, env) {   // the alerts page's sign-in key, same as the Tournament script's lgKey_(email, 'alerts')
  const d = await crypto.subtle.digest('SHA-256', utf8(String(email).trim().toLowerCase() + '|' + String(env.SHARED_SECRET || '').trim() + '|alerts'));
  return b64u(d).slice(0, 22);
}
let vapidMem = null;
async function vapid(env) {
  if (vapidMem) return vapidMem;
  const kv = clanKV(env); let v = null;
  try { v = JSON.parse((await kv.get('vapid')) || 'null'); } catch (e) { v = null; }
  if (!v || !v.jwk || !v.pub) {
    const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    v = { jwk: await crypto.subtle.exportKey('jwk', kp.privateKey), pub: b64u(await crypto.subtle.exportKey('raw', kp.publicKey)), at: Date.now() };
    await kv.put('vapid', JSON.stringify(v));
  }
  vapidMem = { pub: v.pub, key: await crypto.subtle.importKey('jwk', v.jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']) };
  return vapidMem;
}
async function vapidAuth(env, endpoint) {
  const V = await vapid(env), aud = new URL(endpoint).origin;
  const head = b64u(utf8(JSON.stringify({ typ: 'JWT', alg: 'ES256' }))), body = b64u(utf8(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: 'mailto:' + String(env.MAIL_FROM || 'alerts@smallball.club').trim() })));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, V.key, utf8(head + '.' + body));
  return 'vapid t=' + head + '.' + body + '.' + b64u(sig) + ', k=' + V.pub;
}
async function hkdf(salt, ikm, info, bytes) {
  const k = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, bytes * 8));
}
// RFC 8291 (aes128gcm) message encryption for one phone.
async function pushEncrypt(p256dh, auth, text) {
  const ua = unb64u(p256dh), sec = unb64u(auth);
  const eph = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', ua, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, eph.privateKey, 256));
  const ikm = await hkdf(sec, shared, cat(utf8('WebPush: info\0'), ua, asPub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, utf8('Content-Encoding: aes128gcm\0'), 16), nonce = await hkdf(salt, ikm, utf8('Content-Encoding: nonce\0'), 12);
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, cat(utf8(text), new Uint8Array([2]))));
  const rs = new Uint8Array([0, 0, 16, 0]);   // record size 4096
  return cat(salt, rs, new Uint8Array([asPub.length]), asPub, ct);
}
// One push to one phone → { r: 'ok' | 'gone' (the phone dropped it: forget it) | 'fail', svc, st, why }: st + why = what the push
// service answered, so a refusal can be seen (SB Alerts' recent alerts, Tournament Central's Log and health report).
const pushSvc = (ep) => { const h = String(ep || '').split('/')[2] || ''; return /push\.apple\.com$/i.test(h) ? 'Apple' : /mozilla\.com$/i.test(h) ? 'Firefox' : /windows\.com$/i.test(h) ? 'Windows' : 'Google'; };
const pushWhy = (f) => f.svc + ' ' + (f.st || '') + (f.st && f.why ? ' ' : '') + f.why;
async function pushOne(env, s, msg) {
  const svc = pushSvc(s.ep);
  try {
    if (!PUSH_HOSTS.test(s.ep)) return { r: 'gone', svc, st: 0, why: 'unknown push address' };
    const body = await pushEncrypt(s.p, s.a, JSON.stringify(msg));
    const h = { Authorization: await vapidAuth(env, s.ep), TTL: '86400', Urgency: 'high', 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream' };
    // A newer push with the same tag replaces an undelivered one. Never for Apple (Dec 22, 2026): it refuses many Topics with
    // 400 BadWebPushTopic, and the alert is lost. The app's sw.js still swaps same-tag alerts on the phone itself.
    const topic = String(msg.tag || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 32); if (topic && svc !== 'Apple') h.Topic = topic;
    const r = await fetch(s.ep, { method: 'POST', body, headers: h });
    if (r.ok) return { r: 'ok', svc, st: r.status, why: '' };
    const t = await r.text().catch(() => ''); let why = ''; try { why = JSON.parse(t).reason || ''; } catch (e) { why = t; }
    return { r: r.status === 404 || r.status === 410 ? 'gone' : 'fail', svc, st: r.status, why: pushTxt(String(why).replace(/https?:\S+/g, ''), 80) };
  } catch (e) { return { r: 'fail', svc, st: 0, why: 'no answer' }; }
}
async function pushRec(env, email) { try { return JSON.parse((await clanKV(env).get('pu:' + email)) || 'null'); } catch (e) { return null; } }
const pushPut = (env, email, rec) => clanKV(env).put('pu:' + email, JSON.stringify(rec));
const pushTxt = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, n);
async function pushSendTo(env, email, rec, m, ctx) {
  const msg = { t: pushTxt(m.title, 120) || 'SmallBall.club', b: pushTxt(m.body, 400), u: /^https:\/\/[^\s<>"]+$/.test(String(m.url || '')) ? String(m.url).slice(0, 600) : 'https://smallball.club/alerts/?app=1', tag: pushTxt(m.tag, 60), k: pushTxt(m.kind, 4) };
  if (m.badge != null && isFinite(Number(m.badge))) msg.n = Math.max(0, Math.min(99, Math.round(Number(m.badge))));
  let sent = 0; const keep = [], fails = [], by = {};
  for (const s of rec.subs || []) { const x = await pushOne(env, s, msg); by[s.ep] = x; if (x.r === 'ok') sent++; if (x.r === 'fail') fails.push(pushWhy(x)); if (x.r !== 'gone') keep.push(s); }
  const gone = (rec.subs || []).length - keep.length; rec.subs = keep;
  return { sent, gone, fails, by, msg };
}
async function pushRoute(req, env, url) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: H });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env); if (!kv) return out({ ok: false, error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const what = url.pathname.slice(6);
  if (what === 'key') return out({ ok: true, key: (await vapid(env)).pub });
  if (req.method !== 'POST') return out({ ok: false, error: 'POST only' }, 405);
  const o = await req.json().catch(() => ({}));
  // 📚 the Morning Round-Up archive (Slip, Dec 14: "Have an archive of all the editions"): Tournament Central saves each address's
  // paper once a day (ruput) and reads the list or one day back for the alerts app (ruget). Scripts only (shared secret).
  //   KV 'ru:<email>:<yyyy-mm-dd>' = the paper's HTML, 'rux:<email>' = its days, newest first.
  if (what === 'ruput' || what === 'ruget') {
    if (!env.SHARED_SECRET || o.secret !== env.SHARED_SECRET) return out({ ok: false, error: 'not allowed' }, 403);
    const email = pushTxt(o.to, 200).toLowerCase(), day = String(o.day || ''); if (!email) return out({ ok: false, error: 'Which address?' }, 400);
    const ik = 'rux:' + email; let days = []; try { days = JSON.parse((await kv.get(ik)) || '[]') || []; } catch (_) { days = []; }
    if (what === 'ruput') {
      const html = String(o.html || ''); if (!/^\d{4}-\d\d-\d\d$/.test(day) || !html || html.length > 400000) return out({ ok: false, error: 'bad paper' }, 400);
      await kv.put('ru:' + email + ':' + day, html);
      if (days[0] !== day) await kv.put(ik, JSON.stringify([day].concat(days.filter((d) => d !== day)).slice(0, 3000)));
      return out({ ok: true });
    }
    if (!/^\d{4}-\d\d-\d\d$/.test(day)) return out({ ok: true, days });
    return out({ ok: true, days, html: (await kv.get('ru:' + email + ':' + day)) || '' });
  }
  if (what === 'send') {   // from the Apps Scripts
    if (!env.SHARED_SECRET || o.secret !== env.SHARED_SECRET) return out({ ok: false, error: 'not allowed' }, 403);
    const email = pushTxt(o.to, 200).toLowerCase(), rec = await pushRec(env, email);
    if (!rec) return out({ ok: true, app: false, sent: 0 });   // not an app user: nothing to log or send
    let r = { sent: 0, gone: 0, fails: [], msg: { t: pushTxt(o.title, 120), b: pushTxt(o.body, 400), u: String(o.url || ''), k: pushTxt(o.kind, 4) } };
    if (o.push !== false && o.push !== 'false' && (rec.subs || []).length) r = await pushSendTo(env, email, rec, o);
    rec.log = [{ at: Date.now(), t: r.msg.t, b: r.msg.b, u: r.msg.u, k: r.msg.k, p: r.sent ? 1 : 0, f: r.fails[0] || undefined }].concat(rec.log || []).slice(0, 30);
    await pushPut(env, email, rec);
    return out({ ok: true, app: true, sent: r.sent, gone: r.gone, failed: r.fails.length, fails: r.fails });
  }
  const email = pushTxt(o.email, 200).toLowerCase();
  if (!/^[^\s@<>"']{1,64}@[^\s@<>"']{1,190}\.[a-z]{2,}$/i.test(email) || String(o.k || '') !== await pushKeyKey(email, env)) return out({ ok: false, error: 'Sign in again: your link ran out.' }, 403);
  const rec = (await pushRec(env, email)) || { subs: [], log: [], at: Date.now() };
  const view = () => ({ ok: true, devices: (rec.subs || []).length, log: (rec.log || []).slice(0, 20) });
  if (what === 'me') { if (!rec.seen || Date.now() - rec.seen > 864e5) { rec.seen = Date.now(); await pushPut(env, email, rec); } return out(view()); }
  if (what === 'sub') {
    const s = o.sub || {}, ep = String(s.endpoint || ''), p = String((s.keys || {}).p256dh || ''), a = String((s.keys || {}).auth || '');
    if (!PUSH_HOSTS.test(ep) || ep.length > 1000 || !/^[A-Za-z0-9_-]{80,100}$/.test(p) || !/^[A-Za-z0-9_-]{16,32}$/.test(a)) return out({ ok: false, error: 'This phone gave a push address we don\'t know. Try again, or tell Slip which phone it is.' }, 400);
    rec.subs = (rec.subs || []).filter((x) => x.ep !== ep).concat([{ ep, p, a, at: Date.now(), ua: pushTxt(o.ua, 60) }]).slice(-6);
    await pushPut(env, email, rec); return out(view());
  }
  if (what === 'unsub') { rec.subs = (rec.subs || []).filter((x) => x.ep !== String(o.ep || '')); await pushPut(env, email, rec); return out(view()); }
  if (what === 'test') {
    if (!(await clanLimit(env, req, 'pushtest', 10))) return out({ ok: false, error: 'That\'s a lot of tests. Wait an hour and try again.' }, 429);
    if (!(rec.subs || []).length) return out({ ok: false, error: 'Turn on phone alerts first.' }, 400);
    const r = await pushSendTo(env, email, rec, { title: '🔔 SmallBall.club alerts', body: 'Phone alerts work! This is what a game alert will look like.', url: 'https://smallball.club/alerts/?app=1', tag: 'test', kind: 't' });
    await pushPut(env, email, rec);
    const me = o.ep ? r.by[String(o.ep)] : null;   // here = how it went on the phone that asked ('none' = that phone isn't signed up)
    return out({ ok: true, sent: r.sent, devices: rec.subs.length, failed: r.fails.length, gone: r.gone, here: !o.ep ? '' : me ? me.r : 'none', why: me && me.r === 'fail' ? pushWhy(me) : r.fails[0] || '' });
  }
  return out({ ok: false, error: 'Unknown request.' }, 404);
}

// 🗣️ The SmallBall forums (Forumotion): their public feed as a short list for smallball.club/forums/, because the
// forum doesn't let other sites read it. Read-only, cached 5 minutes. No poster names are passed on.
const FORUM_URL = 'https://smallball-sports.forumotion.com';
function forumTopics(xml) {
  const un = (s) => String(s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0*39;|&apos;/g, "'").replace(/&#(\d+);/g, (m, n) => (+n > 0 && +n < 0x110000 ? String.fromCodePoint(+n) : '')).replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const seen = new Set(), out = [];
  for (const e of String(xml).match(/<(entry|item)\b[\s\S]*?<\/\1>/g) || []) {
    const tag = (n) => un((new RegExp('<' + n + '\\b[^>]*>([\\s\\S]*?)</' + n + '>').exec(e) || [])[1]);
    const links = (e.match(/<link\b[^>]*>/g) || []).map((l) => ({ alt: !/rel=/.test(l) || /rel=["']alternate/.test(l), u: un((/href=["']([^"']+)/.exec(l) || [])[1]) })).filter((l) => l.u);
    const u = ((links.find((l) => l.alt) || links[0] || {}).u || tag('link')).split('#')[0];
    const t = tag('title'), at = Date.parse(tag('updated') || tag('published') || tag('pubDate'));
    if (!t || !/^https:\/\/smallball-sports\.forumotion\.com\/t\d/.test(u) || seen.has(u)) continue;
    seen.add(u);
    const c = /<category\b[^>]*\b(?:label|term)=(?:"([^"]*)"|'([^']*)')/.exec(e);
    out.push({ t: t.slice(0, 160), u, c: (c ? un(c[1] || c[2]) : tag('category')).slice(0, 60), at: at > 0 ? new Date(at).toISOString() : '' });
  }
  return out.sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0)).slice(0, 25);
}
async function forumFeedRoute(req) {
  const out = (o, status, age) => new Response(JSON.stringify(o), { status, headers: { ...LOGO_CORS, 'content-type': 'application/json; charset=utf-8', 'cache-control': age ? 'public, max-age=' + age : 'no-store' } });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  if (req.method !== 'GET') return out({ error: 'GET only.' }, 405);
  try {
    const r = await fetch(FORUM_URL + '/feed/?type=atom', { headers: { accept: 'application/atom+xml, application/xml' }, cf: { cacheTtlByStatus: { '200-299': 300, '300-599': 0 }, cacheEverything: true } });
    const topics = r.ok ? forumTopics(await r.text()) : [];
    if (!topics.length) return out({ error: 'The forum list didn\'t load.', status: r.status }, 502);
    return out({ topics }, 200, 300);
  } catch (e) { return out({ error: 'The forum didn\'t answer.' }, 502); }
}
async function liveRoute(req, env) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env); if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const read = async (fresh) => { let v = null; try { v = JSON.parse((await kv.get('sbsnlive', fresh ? undefined : { cacheTtl: 60 })) || 'null'); } catch (e) { v = null; }
    if (!v || !(v.until > Date.now())) return { live: null };
    return { live: !!v.live, id: String(v.id || ''), title: String(v.title || ''), at: v.at || 0 }; };
  if (req.method === 'GET') {
    const v = await read(false), tw = await twitchLive();
    if (tw === false) { v.live = false; v.title = ''; }   // Twitch is dark: never "live", whatever the switch or show file says
    v.tw = tw;
    return out(v, 200, { 'cache-control': 'public, max-age=60' });
  }
  if (req.method !== 'POST') return out({ error: 'GET or POST only.' }, 405);
  const o = await req.json().catch(() => ({}));
  if (!env.SHARED_SECRET || o.key !== env.SHARED_SECRET) { await clanLimit(env, req, 'live', 20); return out({ error: 'Wrong admin key.' }, 403); }
  if (o.do === 'on' || o.do === 'off') {
    const now = Date.now(), on = o.do === 'on';
    const v = { live: on, id: on ? now.toString(36) : '', title: on ? String(o.title || '').replace(/[<>]/g, '').slice(0, 80) : '', at: now, until: now + (on ? 8 : 3) * 3600e3 };
    await kv.put('sbsnlive', JSON.stringify(v), { expirationTtl: 9 * 3600 });
    return out(Object.assign({ ok: true }, await read(true)));
  }
  if (o.do === 'check') return out(Object.assign({ ok: true }, await read(true)));
  return out({ error: 'Unknown action.' }, 400);
}
// 📺 SBSN Community Channel director (Dec 15, Slip: "How do we fix that where I don't need a tab open?"). When On Air
// isn't running, the Club Kits pick the channel's game themselves: a kit with the channel open reads SmallBall's game list
// (it's on SmallBall, so it can), picks by the same rules everyone has (Hill title shots, Hill/Farm, live tournaments,
// ProLeague, big games, a recent replay if nothing is live) and posts its pick here. This only keeps ONE shared pick, so
// every channel shows the same game: a new pick is taken only when there is none, the current one has ended, or the poster
// names the current game as ended (prev). KV key "chpick" (Clan HQ KV). No betting here: bets stay a Twitch-live thing.
async function channelRoute(req, env, ctx) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env); if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const now = Date.now();
  const read = async () => { try { const v = JSON.parse((await kv.get('chpick')) || 'null'); return v && v.id ? v : null; } catch (e) { return null; } };
  if (req.method === 'GET') {
    const cache = caches.default, ck = new Request(new URL(req.url).origin + '/channel');
    const hit = await cache.match(ck); if (hit) return new Response(hit.body, { headers: Object.assign({}, H, { 'cache-control': 'no-store' }) });
    const v = await read(), body = JSON.stringify({ pick: v && v.until > now ? v : null, now });
    ctx.waitUntil(cache.put(ck, new Response(body, { headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=10' } })));
    return new Response(body, { headers: Object.assign({}, H, { 'cache-control': 'no-store' }) });
  }
  if (req.method !== 'POST') return out({ error: 'GET or POST only.' }, 405);
  const o = await req.json().catch(() => ({}));
  const p = o && o.pick && typeof o.pick === 'object' ? o.pick : null;
  const id = p ? Number(p.id) : 0;
  if (!Number.isInteger(id) || id < 1000 || id > 1e9) return out({ error: 'Bad game.' }, 400);
  const cur = await read();
  const free = !cur || !(cur.until > now + 20000) || (o.prev != null && Number(o.prev) === Number(cur.id));
  if (!free) return out({ ok: false, pick: cur });
  if (!(await clanLimit(env, req, 'chpick', 60))) return out({ error: 'Too many picks from here.' }, 429);
  const txt = (x, n) => String(x == null ? '' : x).replace(/[<>]/g, '').slice(0, n);
  const until = Math.min(now + 4 * 3600e3, Math.max(now + 60000, Number(p.until) || 0));
  const v = { id, live: p.live === true, until, t0: Math.min(now + 10000, Math.max(now - 4 * 3600e3, Number(p.t0) || now)), away: txt(p.away, 40), home: txt(p.home, 40), tag: txt(p.tag, 60), at: now };
  await kv.put('chpick', JSON.stringify(v), { expirationTtl: 6 * 3600 });
  try { await caches.default.delete(new Request(new URL(req.url).origin + '/channel')); } catch (e) { }
  return out({ ok: true, pick: v });
}
// 📼 Clip moments (Dec 10, Slip: "Anyway to submit moments from games outside one's broadcast?"). The Club Kit's 📼 Clip
// button under any game marks the spot (game id + game clock, the last 20/30/60/90 seconds); On Air (private kit) reads
// the pile and SmallBall Tonight airs the top one as the "Viewers' pick", same as a Twitch !clip. Only a mark: no video.
// KV key "clips" (Clan HQ KV), newest 200 from the last 36 hours. Clips of the same game within 25 s of game clock of
// each other count as one clip with more votes; a longer ask stretches it. One vote per club (or per address).
//   GET  /clips                          { clips: [{ id, at, end, len, t, by, vs, inn, n, tag, sc }] }   (n = votes)
//   POST /clips  { game, end, len, club, by, vs, inn, tag, sc, at, note, kind }   end = game clock (ms) of the moment, len = seconds back,
//                tag = what the Club Kit's "Clip that?" pop-up saw ("Walk-off! 🎉"), sc = the score then ("4-5", away-home)
//                at = the exact start the player picked on the ✂ trimmer (Club Kit 1.146.0+), note = "What happened?" (200),
//                kind = the player's chip (clutch, funny, defense, milestone, wild). GET returns notes: [{ by, x }] (3 at most).
async function clipRoute(req, env) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env); if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const load = async (fresh) => { let v = null; try { v = JSON.parse((await kv.get('clips', fresh ? undefined : { cacheTtl: 60 })) || '[]'); } catch (e) { v = null; }
    const now = Date.now(); return (Array.isArray(v) ? v : []).filter((x) => x && now - x.t < 36 * 3600e3); };
  const pub = (x) => ({ id: x.id, at: x.at, end: x.end, len: x.len, t: x.t, by: x.by, vs: x.vs, inn: x.inn, n: (x.v || []).length, tag: x.tag || '', sc: x.sc || '', kind: x.kind || '', ex: x.ex ? 1 : 0, notes: (x.nt || []).map((y) => ({ by: y.by, x: y.x })) });
  if (req.method === 'GET') return out({ clips: (await load(false)).map(pub) }, 200, { 'cache-control': 'public, max-age=60' });
  if (req.method !== 'POST') return out({ error: 'GET or POST only.' }, 405);
  const o = await req.json().catch(() => null); if (!o) return out({ error: 'Send JSON.' }, 400);
  const id = Number(o.game), end = Math.round(Number(o.end));
  let len = Math.max(3, Math.min(120, Math.round(Number(o.len) || 20)));   // Dec 11: clips can be as short as 3 s (the kit opens on 8 s)
  const at0 = Math.round(Number(o.at)), ex = o.at != null && at0 >= 0 && at0 < end && end - at0 >= 2.5 * 1600 && end - at0 <= 121 * 1600;   // ✂ an exact start from the trimmer
  if (ex) len = Math.max(3, Math.min(120, Math.round((end - at0) / 1600)));
  const note = clanTxt(o.note, 200), kind = CLIP_KINDS.includes(String(o.kind || '')) ? String(o.kind) : '';
  if (!(id > 0 && id < 1e10) || !(end >= 0 && end < 6 * 3600e3)) return out({ error: 'Which game, and where in it?' }, 400);
  if (!(await clanLimit(env, req, 'clip', 30))) return out({ error: 'That\'s a lot of clips for one hour. Try again later.' }, 429);
  const club = Number(o.club) > 0 ? 'c' + Math.round(Number(o.club)) : 'a' + (await sha(req.headers.get('cf-connecting-ip') || 'x')).slice(0, 12);
  const L = await load(true), now = Date.now();
  let x = L.find((y) => y.id === id && Math.abs(y.end - end) < 25000), fresh = !x;
  const addNote = (x) => { if (!note) return; x.nt = (x.nt || []).filter((y) => y.c !== club); if (x.nt.length < 3) x.nt.push({ by: clanTxt(o.by, 40), x: note, c: club }); };
  if (!x) { x = { id, at: ex ? at0 : Math.max(0, end - len * 1600), end, len, t: now, by: clanTxt(o.by, 40), vs: clanTxt(o.vs, 80), inn: clanTxt(o.inn, 30), tag: clanTxt(o.tag, 60), sc: /^\d{1,2}-\d{1,2}$/.test(String(o.sc || '')) ? String(o.sc) : '', v: [club] }; if (ex) x.ex = 1; if (kind) x.kind = kind; addNote(x); L.push(x); }
  else if (x.v.includes(club)) { if (note) { addNote(x); await kv.put('clips', JSON.stringify(L.slice(-200)), { expirationTtl: 40 * 3600 }); } return out({ ok: true, same: true, clip: pub(x) }); }   // a second press can still add the note
  else { x.v.push(club); if (!x.tag && o.tag) x.tag = clanTxt(o.tag, 60); if (!x.kind && kind) x.kind = kind; addNote(x);
    if (ex && !x.ex) { x.at = at0; x.len = len; x.ex = 1; }   // the first exact pick wins over a plain "last N seconds"
    else if (!ex && !x.ex && len > x.len) { x.len = len; x.at = Math.max(0, x.end - len * 1600); } }
  await kv.put('clips', JSON.stringify(L.slice(-200)), { expirationTtl: 40 * 3600 });
  return out({ ok: true, fresh, clip: pub(x) });
}
const CLIP_KINDS = ['clutch', 'funny', 'defense', 'milestone', 'wild'];
// 🏆 Longest homers (Slip, Dec 15: "Longest homer can just be for games watched in twitch or community channel" … "if people
// are watching in a kit, could it auto detect and report? So it's not every game but a lot"). Every Club Kit that watches a game
// (the game page, the SBSN Community Channel, On Air) reads each homer's flight from SmallBall's own engine and reports it here.
// This is only the inbox: the Player leaders robot checks each one against SmallBall's box score (that batter really homered in
// that game) before it goes on the board (docs/players/homers.json). Stored in the Clan HQ KV, key "hrin", 10 days.
//   POST /homers/report { g: game id, l: [{ ck, n, side, ft, mph, la, peak, h, park }] }   (30 a post at most)
//   GET  /homers/raw?since=<ms>   { list: [{ g, ck, n, side, ft, mph, la, peak, h, park, t, c }] }   (c = how many kits saw it)
// ✉️ Owner messages (Slip, Dec 15: "Phone/Email ... for new messages"): when someone sends a message, the sbsn-live relay
// (smallball.club/inbox, the Club Kit's 💬 Chat → ✉️ Messages) calls this through its BOT service binding. Only that binding can
// reach it: the request's host is the bare name 'smallball-bot', which no request from the internet can have
// (Cloudflare routes those by their real host). The sender's SB Alerts sign-in (e + k) is checked again here. Tournament Central then works out who gets
// told and how (the ✉️ letter p in each address's Push / NoMail, at most one email every few hours), and sends it.
//   POST /pm/note { e, k, to, toE, from, fromName, fromOwner, x, tk, active } → { ok }
async function pmNoteRoute(req, env, ctx) {
  const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
  const url = new URL(req.url);
  if (req.method !== 'POST' || url.hostname !== 'smallball-bot') return out({ ok: false, error: 'not allowed' }, 403);
  const o = await req.json().catch(() => ({}));
  const e = pushTxt(o.e, 200).toLowerCase();
  if (!e || String(o.k || '') !== await pushKeyKey(e, env)) return out({ ok: false, error: 'bad sign-in' }, 403);
  const kv = clanKV(env);
  if (kv) {   // 40 alerts an hour per sender, whatever the relay allows
    const rk = 'pmrl:' + e, n = Number(await kv.get(rk)) || 0;
    if (n >= 40) return out({ ok: false, error: 'limit' }, 429);
    await kv.put(rk, String(n + 1), { expirationTtl: 3600 });
  }
  const cid = (x) => String(x == null ? '' : x).replace(/\D/g, '').slice(0, 12);
  const job = { via: 'pm', do: 'note', to: cid(o.to), toE: pushTxt(o.toE, 200).toLowerCase(), from: cid(o.from), fromName: pushTxt(o.fromName, 40),
    fromOwner: pushTxt(o.fromOwner, 24), x: pushTxt(o.x, 160), tk: pushTxt(o.tk, 30), active: !!o.active, sender: e };
  if (job.to.length < 3 || job.from.length < 3) return out({ ok: false, error: 'bad clubs' }, 400);
  const run = call(env, 'tourney', job);
  if (ctx && ctx.waitUntil) ctx.waitUntil(run); else await run;   // Tournament Central takes a few seconds: answer the relay now
  return out({ ok: true });
}

// 📣 "I could use some SBSN right now" (Slip, Dec 22: "folks can tell me when they want twitch to be live and it isn't").
// smallball.club/sbsn/want/ counts asks in the sbsn-live relay; when 3 people are asking at once (at most every 6 hours) the
// relay calls this over its BOT service binding (host 'smallball-bot', which nothing from the internet can have) and the bot
// posts one heads-up to SBSN_CHANNEL, else the mods' LOGO_CHANNEL. Numbers only: nobody is named.
//   POST /sbsn/want { now, today } → { ok }
async function sbsnWantRoute(req, env) {
  const out = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
  if (req.method !== 'POST' || new URL(req.url).hostname !== 'smallball-bot') return out({ ok: false, error: 'not allowed' }, 403);
  const o = await req.json().catch(() => ({})), n = Math.floor(Number(o.now)) || 0, today = Math.max(n, Math.floor(Number(o.today)) || 0), ch = env.SBSN_CHANNEL || env.LOGO_CHANNEL;
  const DOWN = { twitch: ['🚨 The SBSN stream on Twitch just went off', 'Check the StreamYard tab on the streaming computer. If you ended it on purpose, ignore this.'], onair: ['🚨 On Air stopped sending while Twitch is still live', 'The On Air tab may be frozen or closed. Reload it on the streaming computer.'] }[o.down];   // 🃏 the Rip Party runs with nobody at the desk (Dec 23)
  if (!DOWN && (n < 2 || n > 9999)) return out({ ok: false, error: 'bad count' }, 400);
  if (!ch || !env.BOT_TOKEN) return out({ ok: false, error: 'no channel' }, 503);
  if (DOWN) {
    const r = await fetch(`${API}/channels/${ch}/messages`, { method: 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN }, body: JSON.stringify({ embeds: [{ title: DOWN[0], url: 'https://www.twitch.tv/smallballsportsnetwork', color: 0xc8102e, description: DOWN[1] }], allowed_mentions: { parse: [] } }) }).catch(() => null);
    return out({ ok: !!(r && r.ok) }, r && r.ok ? 200 : 502);
  }
  const r = await fetch(`${API}/channels/${ch}/messages`, { method: 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN }, body: JSON.stringify({
    embeds: [{ title: '📣 ' + n + ' people want a live SBSN broadcast right now', url: 'https://smallball.club/sbsn/want/', color: 0x9146ff,
      description: 'They pressed the button in the last 2 hours, and Twitch is off. ' + today + ' asked today.\n[See when people ask](https://smallball.club/sbsn/want/)' }], allowed_mentions: { parse: [] } }) }).catch(() => null);
  return out({ ok: !!(r && r.ok) }, r && r.ok ? 200 : 502);
}

async function homerRoute(req, env, url) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env); if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const now = Date.now();
  const load = async (fresh) => { let v = null; try { v = JSON.parse((await kv.get('hrin', fresh ? undefined : { cacheTtl: 60 })) || '[]'); } catch (e) { v = null; }
    return (Array.isArray(v) ? v : []).filter((x) => x && now - x.t < 10 * 86400e3); };
  if (req.method === 'GET' && url.pathname === '/homers/raw') {
    const since = Number(url.searchParams.get('since')) || 0;
    return out({ now, list: (await load(false)).filter((x) => x.t >= since).map(({ w, ...x }) => Object.assign(x, { c: (w || []).length })) }, 200, { 'cache-control': 'public, max-age=60' });
  }
  if (req.method !== 'POST' || url.pathname !== '/homers/report') return out({ error: 'Not found' }, 404);
  let o = null; try { o = await req.json(); } catch (e) { o = null; }
  const g = Math.round(Number(o && o.g)), list = (o && Array.isArray(o.l) ? o.l : []).slice(0, 30);
  if (!(g > 0 && g < 1e10) || !list.length) return out({ error: 'Which game, and which homers?' }, 400);
  const num = (v, lo, hi) => { const n = Math.round(Number(v)); return n >= lo && n <= hi ? n : null; };
  const who = (await sha(req.headers.get('cf-connecting-ip') || 'x')).slice(0, 10);
  const L = await load(true); let changed = 0;
  for (const r of list) {
    const ck = num(r && r.ck, 0, 6 * 3600e3), ft = num(r && r.ft, 150, 900), n = clanTxt(r && r.n, 40), side = r && Number(r.side) === 1 ? 1 : 0;
    if (ck == null || ft == null || !n) continue;
    let x = L.find((y) => y.g === g && y.n === n && Math.abs(y.ck - ck) < 3000);
    if (!x) { x = { g, ck, n, side, ft, mph: num(r.mph, 0, 200) || 0, la: num(r.la, -90, 90) || 0, peak: num(r.peak, 0, 1000) || 0, h: clanTxt(r.h, 20), park: num(r.park, 0, 1e9) || 0, t: now, w: [who] }; L.push(x); changed++; }
    else if (!(x.w || []).includes(who) && (x.w || []).length < 5) { x.w = (x.w || []).concat(who); changed++; }
  }
  if (changed) await kv.put('hrin', JSON.stringify(L.slice(-4000)), { expirationTtl: 11 * 86400 });
  return out({ ok: true, added: changed });
}
// 🎥 Players' own clips (Dec 10, Slip: "If there was a way for folks to clip the highlight and save it from a screen record
// on their own and then submit it… we could build SB tonight off air first"). Videos go to Cloudflare R2 (binding CLIPVIDS,
// bucket smallball-clips); the list lives in the Clan HQ KV (key "vids"). Every upload waits for Slip's ✓ Approve on
// smallball.club/tonight/admin/ (shared secret) before anyone else can see it or On Air can play it. Kept 7 days.
//   POST /clips/upload?game=&club=&by=&note=&kind=&secs=   body = the video (MP4, WebM or MOV, 50 MB at most)
//   GET  /clips/videos                    { videos: [{ k, url, id, by, note, kind, secs, t, mb }], waiting }   (approved only)
//   GET  /clips/video/<k>                 the file (approved, or ?key=<secret>); supports Range for seeking
//   POST /clips/admin { key, do: list | ok | hide | del, k }
const VID_MAX = 50 * 1024 * 1024, VID_DAYS = 7, VID_TYPES = { 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov' };
// 🛡 What the video really is, read from its first bytes (not from what the sender says): MP4/MOV start with an
// "ftyp" box (MOV's brand is "qt  "), WebM with the EBML mark and a "webm" doc type. Anything else is turned away.
function vidKind(b) {
  const at = (o, t) => [...t].every((c, i) => b[o + i] === c.charCodeAt(0));
  if (b.length >= 16 && at(4, 'ftyp')) {
    const box = ((b[0] << 24) >>> 0) + (b[1] << 16) + (b[2] << 8) + b[3];
    if (box < 16 || box > 1024) return null;
    return at(8, 'qt  ') ? { type: 'video/quicktime', ext: 'mov' } : { type: 'video/mp4', ext: 'mp4' };
  }
  if (b.length >= 8 && b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) {
    for (let o = 4; o + 4 <= Math.min(b.length, 64); o++) if (at(o, 'webm')) return { type: 'video/webm', ext: 'webm' };
  }
  return null;
}
async function vidRoute(req, env, url) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env), R2 = env.CLIPVIDS, p = url.pathname;
  if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  if (!R2) return out({ error: 'Video uploads aren\'t switched on yet (the bot needs its R2 bucket).' }, 503);
  const now = Date.now();
  const load = async () => { let v = null; try { v = JSON.parse((await kv.get('vids')) || '[]'); } catch (e) { v = null; } return Array.isArray(v) ? v : []; };
  const save = (L) => kv.put('vids', JSON.stringify(L.slice(-300)));
  const tidy = async (L) => {   // past 7 days: the file and the entry go
    const old = L.filter((x) => now - x.t > VID_DAYS * 86400e3 || x.st === 'del'); if (!old.length) return L;
    for (const x of old) { try { await R2.delete('v/' + x.k); } catch (e) { /* already gone */ } }
    const keep = L.filter((x) => old.indexOf(x) < 0); await save(keep); return keep;
  };
  const pub = (x) => ({ k: x.k, url: url.origin + '/clips/video/' + x.k, id: x.id, by: x.by, note: x.note, kind: x.kind || '', secs: x.secs || 0, t: x.t, mb: Math.round(x.size / 1048576 * 10) / 10, vs: x.vs || '', st: x.st, ext: x.ext });
  if (p === '/clips/videos' && req.method === 'GET') {
    const L = await tidy(await load());
    return out({ videos: L.filter((x) => x.st === 'ok').map(pub).reverse(), waiting: L.filter((x) => x.st === 'wait').length }, 200, { 'cache-control': 'public, max-age=60' });
  }
  if (p.indexOf('/clips/video/') === 0 && (req.method === 'GET' || req.method === 'HEAD')) {
    const k = p.slice(13).replace(/[^a-z0-9]/g, ''), x = (await load()).find((y) => y.k === k);
    const boss = env.SHARED_SECRET && url.searchParams.get('key') === env.SHARED_SECRET;
    if (!x || (x.st !== 'ok' && !boss)) return new Response('Not found', { status: 404, headers: LOGO_CORS });
    const obj = await R2.get('v/' + k, { range: req.headers });
    if (!obj) return new Response('Not found', { status: 404, headers: LOGO_CORS });
    const h = new Headers(LOGO_CORS); obj.writeHttpMetadata(h); h.set('x-content-type-options', 'nosniff'); h.set('etag', obj.httpEtag); h.set('accept-ranges', 'bytes'); h.set('cache-control', 'public, max-age=3600');
    if (obj.range && req.headers.get('range')) {
      const r = obj.range, start = r.offset != null ? r.offset : obj.size - r.suffix, len = r.length != null ? r.length : obj.size - start;
      h.set('content-range', `bytes ${start}-${start + len - 1}/${obj.size}`); h.set('content-length', String(len));
      return new Response(req.method === 'HEAD' ? null : obj.body, { status: 206, headers: h });
    }
    h.set('content-length', String(obj.size));
    return new Response(req.method === 'HEAD' ? null : obj.body, { headers: h });
  }
  if (p === '/clips/upload' && req.method === 'POST') {
    const said = String(req.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (!VID_TYPES[said]) return out({ error: 'Send an MP4, WebM or MOV video.' }, 415);
    const size = Number(req.headers.get('content-length') || 0);
    if (size > VID_MAX) return out({ error: 'That video is too big. 50 MB at most: trim it shorter, or record at 720p.' }, 413);
    const id = Number(url.searchParams.get('game')) || 0, club = Number(url.searchParams.get('club')) || 0;
    if (!(id > 0 && id < 1e10)) return out({ error: 'Which game is it from? Paste the game\'s link or number.' }, 400);
    if (!(await clanLimit(env, req, 'vid', 6))) return out({ error: 'That\'s a lot of uploads for one hour. Try again later.' }, 429);
    const who = club > 0 ? 'c' + club : 'a' + (await sha(req.headers.get('cf-connecting-ip') || 'x')).slice(0, 12);
    let L = await tidy(await load());
    if (L.filter((x) => x.who === who && now - x.t < 86400e3).length >= 5) return out({ error: 'Five clips a day per club. Thanks for sending so many! Try again tomorrow.' }, 429);
    if (L.some((x) => x.who === who && x.id === id && x.st !== 'del')) return out({ error: 'You already sent a clip from that game.' }, 409);
    const buf = await req.arrayBuffer();
    if (!buf.byteLength) return out({ error: 'The video was empty.' }, 400);
    if (buf.byteLength > VID_MAX) return out({ error: 'That video is too big. 50 MB at most.' }, 413);
    const vk = vidKind(new Uint8Array(buf.slice(0, 64)));
    if (!vk) return out({ error: 'That doesn\'t look like a video file. Send an MP4, WebM or MOV video.' }, 415);
    const type = vk.type, ext = vk.ext;   // stored and served as what the file really is
    const k = [...crypto.getRandomValues(new Uint8Array(9))].map((v) => v.toString(36).padStart(2, '0')).join('').slice(0, 14);
    await R2.put('v/' + k, buf, { httpMetadata: { contentType: type } });
    const secs = Math.max(0, Math.min(600, Math.round(Number(url.searchParams.get('secs')) || 0)));
    const kind = CLIP_KINDS.includes(String(url.searchParams.get('kind') || '')) ? String(url.searchParams.get('kind')) : '';
    const x = { k, id, who, by: clanTxt(url.searchParams.get('by'), 40), vs: clanTxt(url.searchParams.get('vs'), 80), note: clanTxt(url.searchParams.get('note'), 200), kind, secs, size: buf.byteLength, ext, t: now, st: 'wait' };
    L.push(x); await save(L);
    return out({ ok: true, k });
  }
  if (p === '/clips/admin' && req.method === 'POST') {
    const o = await req.json().catch(() => ({}));
    if (!env.SHARED_SECRET || o.key !== env.SHARED_SECRET) { await clanLimit(env, req, 'admin', 20); return out({ error: 'Wrong admin key.' }, 403); }
    let L = await tidy(await load());
    if (o.do === 'list') return out({ ok: true, now, videos: L.slice().reverse().map((x) => Object.assign(pub(x), { file: url.origin + '/clips/video/' + x.k + '?key=' + encodeURIComponent(o.key) })) });
    const x = L.find((y) => y.k === String(o.k || '')); if (!x) return out({ error: 'No clip by that name (it may have run out).' }, 404);
    if (o.do === 'ok') x.st = 'ok'; else if (o.do === 'hide') x.st = 'wait'; else if (o.do === 'del') x.st = 'del'; else return out({ error: 'list, ok, hide or del' }, 400);
    await save(L); if (x.st === 'del') L = await tidy(L);
    return out({ ok: true });
  }
  return out({ error: 'Not found.' }, 404);
}
// 🌐 SBSN recaps on the web (Dec 13, Slip's show rebuild phase 3: "clips that will be uploaded to league pages, team pages").
// Slip presses 🌐 Publish on a made recap (private kit desk); the video goes to the same R2 bucket as players' clips (CLIPVIDS,
// under r/) and its label to the Clan HQ KV (key "recaps", newest 300, kept 45 days). Pages ask for the ones about them: the
// Club Kit's club page (club=), bracket pages (tour=<slug>), the Hill page (hill=1). A club can keep itself out
// (POST /recaps/optout from the Club Kit's switch): its recaps stop listing at once, and new ones can't be published.
//   POST /recaps/publish?key=<secret>&game=&a=&h=&tour=&hill=&fmt=&title=&ctx=&shape=&secs=&rid=   body = the MP4/WebM
//   GET  /recaps?club=|tour=|hill=1|game=&n=   { recaps: [{ k, url, game, a, h, tour, hill, fmt, title, ctx, shape, secs, t, plays }] }
//   GET  /recaps/v/<k>                        the video (Range for seeking)
//   POST /recaps/play { k }                   one play (counted once per address per video per day)
//   POST /recaps/optout { clubs: [ids], out: true|false }
//   POST /recaps/admin { key, do: list | del | out, k }   (out = the opted-out club list)
// 📰 Phase 5 (Dec 13): written packages too, no video: ⛰️ Hill Report (hill), 🏆 Tournament Rundown (tour=<slug>),
// 🗂️ League Update (lg=<league>, and on the club pages of the clubs in it). A newer card on the same topic replaces the old one.
//   POST /recaps/card?key=<secret>   { fmt: hill|tour|league, title, sub, lines: [≤5], rows: [[…]] (≤10), tour, hill, lg, clubs: [ids], rid }
//   GET  /recaps?…&cards=1 (videos + cards) or cards=only. Without it, videos only (older pages and kits draw only videos).
const RC_MAX = 60 * 1024 * 1024, RC_DAYS = 45;
async function recapRoute(req, env, url) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  const kv = clanKV(env), R2 = env.CLIPVIDS, p = url.pathname, now = Date.now();
  if (!kv) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  if (!R2) return out({ error: 'Videos aren\'t switched on yet (the bot needs its R2 bucket).' }, 503);
  const load = async (k, d) => { let v = null; try { v = JSON.parse((await kv.get(k)) || 'null'); } catch (e) { v = null; } return v == null ? d : v; };
  const L0 = async () => { const L = await load('recaps', []); return Array.isArray(L) ? L : []; };
  const save = (L) => kv.put('recaps', JSON.stringify(L.slice(-300)));
  const optOut = async () => { const o = await load('recapOut', []); return new Set((Array.isArray(o) ? o : []).map(String)); };
  const tidy = async (L) => { const old = L.filter((x) => now - x.t > RC_DAYS * 86400e3 || x.st === 'del'); if (!old.length) return L;
    for (const x of old) { try { await R2.delete('r/' + x.k); } catch (e) { /* gone */ } } const keep = L.filter((x) => old.indexOf(x) < 0); await save(keep); return keep; };
  const pub = (x) => x.type === 'card' ? { k: x.k, type: 'card', fmt: x.fmt, title: x.title, sub: x.sub || '', lines: x.lines || [], rows: x.rows || [], tour: x.tour || '', hill: !!x.hill, lg: x.lg == null ? null : x.lg, clubs: x.clubs || [], t: x.t } : ({ k: x.k, type: 'video', url: url.origin + '/recaps/v/' + x.k, game: x.game, a: x.a, h: x.h, tour: x.tour || '', hill: !!x.hill, fmt: x.fmt || 'recap', title: x.title, ctx: x.ctx, shape: x.shape, secs: x.secs, t: x.t, plays: x.plays || 0 });
  const boss = () => env.SHARED_SECRET && url.searchParams.get('key') === env.SHARED_SECRET;
  if (p === '/recaps' && req.method === 'GET') {
    const L = await tidy(await L0()), O = await optOut(), q = url.searchParams, n = Math.max(1, Math.min(30, Number(q.get('n')) || 8));
    const club = String(q.get('club') || '').replace(/\D/g, ''), tour = String(q.get('tour') || '').toLowerCase().replace(/[^a-z0-9-]/g, ''), game = Number(q.get('game')) || 0, hill = q.get('hill') === '1';
    const cards = q.get('cards'), lg = q.has('lg') ? Number(q.get('lg')) : null;
    const R = L.filter((x) => x.st === 'ok' && (x.type === 'card'
      ? cards && (club ? (x.clubs || []).indexOf(club) >= 0 && !O.has(club) : true) && (tour ? x.tour === tour : true) && !game && (hill ? x.hill : true) && (lg != null ? x.lg === lg : true)
      : cards !== 'only' && lg == null && !O.has(String(x.a)) && !O.has(String(x.h))
      && (club ? String(x.a) === club || String(x.h) === club : true) && (tour ? x.tour === tour : true) && (game ? x.game === game : true) && (hill ? x.hill : true)));
    return out({ recaps: R.slice(-n).reverse().map(pub) }, 200, { 'cache-control': 'public, max-age=120' });
  }
  if (p.indexOf('/recaps/v/') === 0 && (req.method === 'GET' || req.method === 'HEAD')) {
    const k = p.slice(10).replace(/[^a-z0-9]/g, ''), x = (await L0()).find((y) => y.k === k);
    if (!x || x.st !== 'ok') return new Response('Not found', { status: 404, headers: LOGO_CORS });
    const O = await optOut(); if (O.has(String(x.a)) || O.has(String(x.h))) return new Response('Not found', { status: 404, headers: LOGO_CORS });
    const obj = await R2.get('r/' + k, { range: req.headers });
    if (!obj) return new Response('Not found', { status: 404, headers: LOGO_CORS });
    const h = new Headers(LOGO_CORS); obj.writeHttpMetadata(h); h.set('etag', obj.httpEtag); h.set('accept-ranges', 'bytes'); h.set('cache-control', 'public, max-age=86400');
    if (obj.range && req.headers.get('range')) {
      const r = obj.range, start = r.offset != null ? r.offset : obj.size - r.suffix, len = r.length != null ? r.length : obj.size - start;
      h.set('content-range', `bytes ${start}-${start + len - 1}/${obj.size}`); h.set('content-length', String(len));
      return new Response(req.method === 'HEAD' ? null : obj.body, { status: 206, headers: h });
    }
    h.set('content-length', String(obj.size));
    return new Response(req.method === 'HEAD' ? null : obj.body, { headers: h });
  }
  if (p === '/recaps/play' && req.method === 'POST') {
    const o = await req.json().catch(() => ({})), k = String(o.k || '').replace(/[^a-z0-9]/g, '');
    const who = 'rp:' + k + ':' + (await sha((req.headers.get('cf-connecting-ip') || 'x') + new Date().toISOString().slice(0, 10))).slice(0, 12);
    if (!k || await kv.get(who)) return out({ ok: true });
    await kv.put(who, '1', { expirationTtl: 2 * 86400 });
    const L = await L0(), x = L.find((y) => y.k === k); if (!x) return out({ ok: true });
    x.plays = (x.plays || 0) + 1; await save(L); return out({ ok: true, plays: x.plays });
  }
  if (p === '/recaps/optout' && req.method === 'POST') {
    if (!(await clanLimit(env, req, 'rcout', 20))) return out({ error: 'Too many changes for one hour. Try again later.' }, 429);
    const o = await req.json().catch(() => ({})), ids = clanIds(o.clubs).slice(0, 40); if (!ids.length) return out({ error: 'Which clubs?' }, 400);
    const O = await optOut(); for (const id of ids) { if (o.out === false) O.delete(id); else O.add(id); }
    await kv.put('recapOut', JSON.stringify([...O].slice(-5000))); return out({ ok: true, out: o.out !== false });
  }
  if (p === '/recaps/publish' && req.method === 'POST') {
    if (!boss()) { await clanLimit(env, req, 'admin', 20); return out({ error: 'Wrong admin key.' }, 403); }
    const type = String(req.headers.get('content-type') || '').split(';')[0].trim().toLowerCase(), ext = VID_TYPES[type];
    if (!ext) return out({ error: 'Send an MP4 or WebM video.' }, 415);
    const q = url.searchParams, game = Number(q.get('game')) || 0, a = String(q.get('a') || '').replace(/\D/g, '').slice(0, 9), h = String(q.get('h') || '').replace(/\D/g, '').slice(0, 9);
    if (!(game > 0)) return out({ error: 'Which game is it?' }, 400);
    const O = await optOut(); if (O.has(a) || O.has(h)) return out({ error: 'One of these clubs asked to be left out of SBSN videos, so this one stays off the website.' }, 409);
    const buf = await req.arrayBuffer(); if (!buf.byteLength) return out({ error: 'The video was empty.' }, 400);
    if (buf.byteLength > RC_MAX) return out({ error: 'That video is too big (60 MB at most).' }, 413);
    let L = await tidy(await L0()); const shape = q.get('shape') === 'tall' ? 'tall' : 'wide';
    const old = L.find((x) => x.game === game && x.shape === shape && x.st === 'ok'); if (old) old.st = 'del';   // a new cut replaces the old one
    const k = [...crypto.getRandomValues(new Uint8Array(9))].map((v) => v.toString(36).padStart(2, '0')).join('').slice(0, 14);
    await R2.put('r/' + k, buf, { httpMetadata: { contentType: type } });
    const x = { k, game, a, h, tour: String(q.get('tour') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 80), hill: q.get('hill') === '1', fmt: clanTxt(q.get('fmt'), 20) || 'recap',
      title: clanTxt(q.get('title'), 120), ctx: clanTxt(q.get('ctx'), 120), shape, secs: Math.max(0, Math.min(600, Math.round(Number(q.get('secs')) || 0))), rid: clanTxt(q.get('rid'), 20), size: buf.byteLength, t: now, st: 'ok', plays: 0 };
    L.push(x); await save(L); L = await tidy(L);
    return out({ ok: true, k, url: url.origin + '/recaps/v/' + k });
  }
  if (p === '/recaps/card' && req.method === 'POST') {
    if (!boss()) { await clanLimit(env, req, 'admin', 20); return out({ error: 'Wrong admin key.' }, 403); }
    const o = await req.json().catch(() => null); if (!o) return out({ error: 'Send the card as JSON.' }, 400);
    const fmt = ['hill', 'tour', 'league'].indexOf(o.fmt) >= 0 ? o.fmt : '';
    if (!fmt) return out({ error: 'Which kind: hill, tour or league?' }, 400);
    const lines = (Array.isArray(o.lines) ? o.lines : []).map((t) => clanTxt(t, 300)).filter(Boolean).slice(0, 5);
    if (!lines.length) return out({ error: 'The card has no words.' }, 400);
    const rows = (Array.isArray(o.rows) ? o.rows : []).slice(0, 10).map((r) => (Array.isArray(r) ? r : []).slice(0, 4).map((c) => clanTxt(c, 48)));
    const tour = String(o.tour || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 80), hill = !!o.hill, lg = o.lg == null || o.lg === '' ? null : Math.max(0, Math.min(99, Math.round(Number(o.lg)) || 0));
    if (fmt === 'tour' && !tour) return out({ error: 'Which tournament?' }, 400);
    let L = await tidy(await L0());
    for (const y of L) if (y.type === 'card' && y.st === 'ok' && y.fmt === fmt && y.tour === tour && !!y.hill === hill && y.lg === lg) y.st = 'del';   // the newest card on a topic replaces the old one
    const k = 'c' + [...crypto.getRandomValues(new Uint8Array(9))].map((v) => v.toString(36).padStart(2, '0')).join('').slice(0, 13);
    const x = { k, type: 'card', fmt, title: clanTxt(o.title, 120) || 'From SBSN', sub: clanTxt(o.sub, 160), lines, rows, tour, hill, lg, clubs: clanIds(o.clubs).slice(0, 40), rid: clanTxt(o.rid, 30), t: now, st: 'ok', plays: 0 };
    L.push(x); await save(L); await tidy(L);
    return out({ ok: true, k });
  }
  if (p === '/recaps/admin' && req.method === 'POST') {
    const o = await req.json().catch(() => ({}));
    if (!env.SHARED_SECRET || o.key !== env.SHARED_SECRET) { await clanLimit(env, req, 'admin', 20); return out({ error: 'Wrong admin key.' }, 403); }
    let L = await tidy(await L0());
    if (o.do === 'list') return out({ ok: true, recaps: L.filter((x) => x.st === 'ok').reverse().map((x) => Object.assign(pub(x), { rid: x.rid || '', clubs: x.clubs || undefined })) });
    if (o.do === 'out') return out({ ok: true, out: [...(await optOut())] });
    const x = L.find((y) => y.k === String(o.k || '')); if (!x) return out({ error: 'No recap by that name.' }, 404);
    if (o.do === 'del') { x.st = 'del'; await save(L); await tidy(L); return out({ ok: true }); }
    return out({ error: 'list, del or out' }, 400);
  }
  return out({ error: 'Not found.' }, 404);
}
const clanSlug = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12);
const clanTxt = (s, n, multi) => {
  let t = String(s == null ? '' : s).replace(/\r/g, '').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, '');
  t = multi ? t.replace(/\n{3,}/g, '\n\n') : t.replace(/\s+/g, ' ');
  return t.trim().slice(0, n);
};
const clanColor = (c, d) => (/^#[0-9a-f]{6}$/i.test(String(c || '')) ? String(c).toLowerCase() : d);
const clanUrl = (u) => { const s = String(u || '').trim(); return /^https:\/\/[^\s"'<>]{4,200}$/.test(s) ? s : ''; };
const clanTag = (t) => clanTxt(t, 10).replace(/[^A-Za-z0-9\-()[\]._! ]/g, '');
async function sha(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(s))); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); }
function newClanKey(slug) {
  const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = crypto.getRandomValues(new Uint8Array(15));
  let k = ''; r.forEach((v, i) => { k += A[v % A.length] + (i % 5 === 4 && i < 14 ? '-' : ''); });
  return slug.toUpperCase().slice(0, 6) + '-' + k;
}
// 🔗 A member who joined from the Club Kit: `all` = every club SmallBall lists for the owner, `ex` = the clubs they left
// out (their choice, from the kit), `hid` = clubs the clan's leaders hid. The page shows all − ex − hid.
const clanIds = (L) => (Array.isArray(L) ? L : []).map((x) => String(x).replace(/\D/g, '')).filter(Boolean).slice(0, 60);
function linkMember(out, prev, hid) {
  out.all = prev.all; out.ex = prev.ex || []; out.mt = prev.mt; out.linked = prev.linked;
  out.hid = clanIds(hid).filter((id) => out.all.some((c) => c.id === id));
  out.clubs = out.all.filter((c) => out.ex.indexOf(c.id) < 0 && out.hid.indexOf(c.id) < 0).slice(0, 20);
  if (!out.name) out.name = prev.name;
  return out;
}
const cleanClubs = (L) => (Array.isArray(L) ? L : []).slice(0, 60).map((c) => ({ id: String((c && c.id) || '').replace(/\D/g, '').slice(0, 9), name: clanTxt(c && c.name, 40) })).filter((c) => c.id);
// What a clan looks like to the public (no tokens, no left-out clubs); leaders also get each linked member's pick list.
function publicClan(c, forEditor) {
  const o = Object.assign({}, c); delete o.dc;
  o.members = (c.members || []).map((m) => {
    const x = { name: m.name, owner: m.owner, rank: m.rank, clubs: m.clubs || [] };
    if (m.ev) x.ev = 1;   // ✉️ email verified (the address itself is never public)
    if (m.all) { x.linked = m.linked || 1; if (forEditor) { x.pick = m.all.filter((cl) => (m.ex || []).indexOf(cl.id) < 0); x.hid = m.hid || []; } }
    return x;
  });
  return o;
}
// Clean a clan as a leader (or the seed) sent it. Keeps only known fields with limits.
function cleanClan(o, old) {
  old = old || {}; o = o || {};
  const prevBy = {}, prevEm = {}; (old.members || []).forEach((m) => { if (m.owner && m.all) prevBy[m.owner] = m; if (m.eh) prevEm[m.owner || 'n:' + m.name] = m; });
  const members = (Array.isArray(o.members) ? o.members : old.members || []).slice(0, 50).map((m) => {
    const owner = String((m && m.owner) || '').replace(/\D/g, '').slice(0, 9), prev = owner && prevBy[owner];
    const out = { name: clanTxt(m && m.name, 30), owner, rank: CLAN_RANKS.indexOf(m && m.rank) >= 0 ? m.rank : 'Member',
      clubs: (Array.isArray(m && m.clubs) ? m.clubs : []).slice(0, 10).map((c) => ({ id: String((c && c.id) || '').replace(/\D/g, '').slice(0, 9), name: clanTxt(c && c.name, 40) })).filter((c) => c.id || c.name) };
    if (prev) linkMember(out, prev, Array.isArray(m && m.hid) ? m.hid : prev.hid);   // joined from the Club Kit: clubs come from SmallBall
    const pe = prevEm[owner || 'n:' + clanTxt(m && m.name, 30)]; if (pe) { out.eh = pe.eh; out.ev = pe.ev; if (!out.mt && pe.mt) out.mt = pe.mt; }   // ✉️ keeps its email sign-in
    return out;
  }).filter((m) => m.name);
  return {
    slug: old.slug, tag: old.tag, status: old.status || 'open', featured: old.featured || '', created: old.created || Date.now(),
    revived: old.revived || 0, emblem: old.emblem || 0, dc: old.dc || undefined,
    name: clanTxt(o.name != null ? o.name : old.name, 40) || old.tag,
    since: clanTxt(o.since != null ? o.since : old.since, 12),
    motto: clanTxt(o.motto != null ? o.motto : old.motto, 90),
    about: clanTxt(o.about != null ? o.about : old.about, 2000, true),
    c1: clanColor(o.c1, old.c1 || '#17213a'), c2: clanColor(o.c2, old.c2 || '#facc15'),
    style: ['stripes', 'solid', 'diamond', 'pinstripe'].indexOf(o.style) >= 0 ? o.style : (old.style || 'stripes'),
    discord: /^https:\/\/(discord\.gg|discord\.com\/invite)\/[\w-]{2,40}$/.test(String(o.discord || '')) ? o.discord : (o.discord === '' ? '' : old.discord || ''),
    recruiting: o.recruiting != null ? !!o.recruiting : !!old.recruiting,
    recruitNote: clanTxt(o.recruitNote != null ? o.recruitNote : old.recruitNote, 160),
    sections: (Array.isArray(o.sections) ? o.sections : old.sections || []).slice(0, 6).map((s) => ({ title: clanTxt(s && s.title, 60), text: clanTxt(s && s.text, 1500, true) })).filter((s) => s.title || s.text),
    links: (Array.isArray(o.links) ? o.links : old.links || []).slice(0, 4).map((l) => ({ label: clanTxt(l && l.label, 30), url: clanUrl(l && l.url) })).filter((l) => l.label && l.url),
    history: (Array.isArray(o.history) ? o.history : old.history || []).slice(0, 25).map((h) => ({ when: clanTxt(h && h.when, 20), text: clanTxt(h && h.text, 300) })).filter((h) => h.text),
    members, updated: Date.now(),
  };
}
const clanSummary = (c) => ({ slug: c.slug, tag: c.tag, name: c.name, status: c.status, since: c.since, motto: c.motto, c1: c.c1, c2: c.c2, style: c.style || 'stripes',
  members: c.status === 'open' ? (c.members || []).length : 0, ver: c.status === 'open' ? (c.members || []).filter((m) => m.linked || m.ev).length : 0, ev: c.status === 'open' ? (c.members || []).filter((m) => m.ev && !m.linked).length : 0, emblem: c.emblem || 0, dch: c.dc && c.dc.channel ? 1 : 0, featured: c.featured || '', recruiting: !!c.recruiting, updated: c.updated });
const CLAN_SEED_V = '6';   // bump to add or refresh heritage spots on the live Worker (open clans are never touched)
async function clanIndex(env) {
  const kv = clanKV(env), raw = await kv.get('clans:index');
  if (raw) { const idx = JSON.parse(raw); return (await kv.get('clans:seedv')) === CLAN_SEED_V ? idx : clanSeedUp(env, idx); }
  const idx = {};   // first visit: build the heritage spots and XsT
  for (const s of CLAN_SEED) {
    const slug = clanSlug(s.tag), c = cleanClan(s, { slug, tag: s.tag, status: s.status || 'heritage', featured: s.featured || '', created: Date.now(), revived: s.status === 'open' ? Date.now() : 0 });
    if (c.status !== 'open') c.members = [];
    await kv.put('clan:' + slug, JSON.stringify(c)); idx[slug] = clanSummary(c);
  }
  await kv.put('clans:index', JSON.stringify(idx)); await kv.put('clans:seedv', CLAN_SEED_V);
  return idx;
}
// Adds new heritage spots and refreshes the text of ones still waiting to be claimed. "SB Devils" became SBD (its real tag).
async function clanSeedUp(env, idx) {
  const kv = clanKV(env);
  if (idx.sbdevils && idx.sbdevils.status === 'heritage' && !idx.sbd) { delete idx.sbdevils; await kv.delete('clan:sbdevils'); }
  for (const s of CLAN_SEED) {
    const slug = clanSlug(s.tag);
    if (s.was) { const ws = clanSlug(s.was); if (idx[ws] && idx[ws].status === 'heritage' && !idx[slug]) { delete idx[ws]; await kv.delete('clan:' + ws); } }   // a renamed clan (TkO → SBS)
    const cur = idx[slug];
    if (cur && cur.status !== 'heritage') continue;
    const old = cur ? (await getClan(env, slug)) || {} : {};
    const c = cleanClan(s, Object.assign({}, old, { slug, tag: s.tag, status: 'heritage', created: old.created || Date.now() }));
    c.members = []; await kv.put('clan:' + slug, JSON.stringify(c)); idx[slug] = clanSummary(c);
  }
  await kv.put('clans:index', JSON.stringify(idx)); await kv.put('clans:seedv', CLAN_SEED_V);
  return idx;
}
async function getClan(env, slug) { const r = await clanKV(env).get('clan:' + slug); return r ? JSON.parse(r) : null; }
async function putClan(env, c) {
  const kv = clanKV(env), idx = await clanIndex(env);
  await kv.put('clan:' + c.slug, JSON.stringify(c)); idx[c.slug] = clanSummary(c);
  await kv.put('clans:index', JSON.stringify(idx));
  await clanOwnersSet(env, c.slug, c.status === 'open' ? (c.members || []).map((m) => m.owner).filter(Boolean) : []);
  await clanVerSet(env, c.slug, c.status === 'open' ? (c.members || []).filter((m) => (m.linked || m.ev) && m.owner).map((m) => m.owner) : []);   // ✉️ email joiners count as verified (Slip, Dec 17)
  await clanEmSet(env, c.slug, c.status === 'open' ? (c.members || []).filter((m) => m.eh).map((m) => m.eh) : []);
}
// ✓ Club Kit verified owners (joined with the kit, which read their own signed-in SmallBall owner page): owner ID → clan slug.
async function clanVer(env) { try { return JSON.parse((await clanKV(env).get('clanver')) || '{}'); } catch (e) { return {}; } }
async function clanVerSet(env, slug, owners) {
  const map = await clanVer(env); let ch = false;
  Object.keys(map).forEach((k) => { if (map[k] === slug && owners.indexOf(k) < 0) { delete map[k]; ch = true; } });
  owners.forEach((k) => { if (map[k] !== slug) { map[k] = slug; ch = true; } });
  if (ch) await clanKV(env).put('clanver', JSON.stringify(map));
}
// owner ID → clan slug, for "one clan per owner" and the Club Kit's tags.
async function clanOwners(env) { try { return JSON.parse((await clanKV(env).get('clanowners')) || '{}'); } catch (e) { return {}; } }
async function clanOwnersSet(env, slug, owners) {
  const map = await clanOwners(env); let ch = false;
  Object.keys(map).forEach((k) => { if (map[k] === slug && owners.indexOf(k) < 0) { delete map[k]; ch = true; } });
  owners.forEach((k) => { if (!map[k]) { map[k] = slug; ch = true; } });
  if (ch) await clanKV(env).put('clanowners', JSON.stringify(map));
}
// 🎟️ Invite codes: one per clan, shown to its leaders, changed or turned off any time. clancodes = { CODE: slug }.
async function clanCode(env, slug) { try { return (JSON.parse((await clanKV(env).get('clanpriv:' + slug)) || '{}').code) || ''; } catch (e) { return ''; } }
async function setClanCode(env, slug, tag, off) {
  const kv = clanKV(env); let codes = {}; try { codes = JSON.parse((await kv.get('clancodes')) || '{}'); } catch (e) { codes = {}; }
  Object.keys(codes).forEach((k) => { if (codes[k] === slug) delete codes[k]; });
  let code = '';
  if (!off) {
    const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = crypto.getRandomValues(new Uint8Array(5));
    code = (String(tag).replace(/[^A-Za-z0-9]/g, '').slice(0, 5) || 'CLAN') + '-' + [...r].map((v) => A[v % A.length]).join('');
    codes[code.toUpperCase()] = slug;
  }
  await kv.put('clancodes', JSON.stringify(codes)); await kv.put('clanpriv:' + slug, JSON.stringify({ code }));
  return code;
}
async function clanKeys(env, slug) { try { return JSON.parse((await clanKV(env).get('clankeys:' + slug)) || '[]'); } catch (e) { return []; } }
async function clanAuth(env, slug, key) {
  if (!slug || !key) return null;
  const h = await sha(String(key).trim().toUpperCase());
  return (await clanKeys(env, slug)).find((k) => k.h === h) || null;
}
// ✉️ Clan HQ email sign-in: k = sha256(email|secret|clan), the same recipe as Tournament Central's lgKey_(email, 'clan').
async function clanMailK(env, email) {
  const d = await crypto.subtle.digest('SHA-256', utf8(String(email).trim().toLowerCase() + '|' + String(env.SHARED_SECRET || '').trim() + '|clan'));
  return b64u(d).slice(0, 22);
}
async function clanMail(env, em, k) {   // → the checked address, or '' if the sign-in isn't right
  const e = String(em || '').trim().toLowerCase().slice(0, 160);
  if (!e || !k || !env.SHARED_SECRET || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return '';
  return (await clanMailK(env, e)) === String(k).trim() ? e : '';
}
const clanEh = (e) => sha('clanmail|' + e);
async function clanEmMap(env) { try { return JSON.parse((await clanKV(env).get('clanem')) || '{}'); } catch (e) { return {}; } }
async function clanEmSet(env, slug, hashes) {
  const map = await clanEmMap(env); let ch = false;
  Object.keys(map).forEach((k) => { if (map[k] === slug && hashes.indexOf(k) < 0) { delete map[k]; ch = true; } });
  hashes.forEach((k) => { if (map[k] !== slug) { map[k] = slug; ch = true; } });
  if (ch) await clanKV(env).put('clanem', JSON.stringify(map));
}
// A leader or organizer: their key, or an email that was linked to their key.
async function clanWho(env, slug, o) {
  if (o.key) return clanAuth(env, slug, o.key);
  const em = await clanMail(env, o.email, o.k); if (!slug || !em) return null;
  const eh = await clanEh(em);
  return (await clanKeys(env, slug)).find((k) => k.eh === eh) || null;
}
async function clanLimit(env, req, what, max) {
  const kv = clanKV(env), k = 'clanrl:' + what + ':' + (req.headers.get('cf-connecting-ip') || 'unknown'), n = Number(await kv.get(k)) || 0;
  if (n >= max) return false;
  await kv.put(k, String(n + 1), { expirationTtl: 3600 }).catch(() => {}); return true;   // KV refuses a 2nd write to a key within a second: still let the request through
}
// Open a clan for a new leader: a fresh leader key replaces every old key. Returns the key (shown once).
async function openClan(env, app) {
  const slug = app.slug, old = await getClan(env, slug);
  const leader = { name: clanTxt(app.leader, 30) || 'Leader', owner: String(app.owner || '').replace(/\D/g, '').slice(0, 9) };
  const clubs = String(app.clubs || '').match(/\d{2,9}/g) || [];
  const base = old || { slug, tag: app.tag, status: 'open', created: Date.now() };
  const c = cleanClan({ name: old ? old.name : app.name, about: old && old.about ? old.about : app.about, members: [{ name: leader.name, owner: leader.owner, rank: 'Leader', clubs: clubs.slice(0, 10).map((id) => ({ id, name: '' })) }] }, base);
  if (app.eh && c.members[0]) { c.members[0].eh = app.eh; c.members[0].ev = app.at || Date.now(); }   // ✉️ checked on the apply form
  c.status = 'open'; c.revived = old && old.status === 'heritage' ? Date.now() : (old ? old.revived : 0);
  if (old && old.status === 'heritage') c.history = (c.history || []).concat([{ when: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }), text: c.tag + (c.was ? ' (formerly ' + c.was + ')' : '') + ' opens on Clan HQ.' }]).slice(0, 25);
  await putClan(env, c);
  const key = newClanKey(slug);
  await clanKV(env).put('clankeys:' + slug, JSON.stringify([{ id: 'L' + Date.now().toString(36), h: await sha(key), role: 'leader', label: leader.name, at: Date.now(), eh: app.eh || undefined }]));
  return { key, clan: c };
}
async function clanApps(env) { try { return JSON.parse((await clanKV(env).get('clanapps')) || '[]'); } catch (e) { return []; } }
async function decideApp(env, id, ok, who) {
  const kv = clanKV(env), apps = await clanApps(env), a = apps.find((x) => x.id === id);
  if (!a) return { error: 'That application is already done or gone.' };
  if (a.state !== 'pending') return { error: 'Already ' + a.state + '.' };
  let res = {};
  if (ok) {
    const cur = await getClan(env, a.slug);
    if (cur && cur.status === 'open') return { error: cur.tag + ' is already open. Use the admin page to hand it to a new leader.' };
    res = await openClan(env, a);
    res.invite = await setClanCode(env, a.slug, a.tag);
    res.discord = await clanDiscord(env, a.slug);
  }
  a.state = ok ? 'approved' : 'rejected'; a.by = who || ''; a.done = Date.now();
  await kv.put('clanapps', JSON.stringify(apps.filter((x) => x.state === 'pending' || Date.now() - (x.done || 0) < 30 * 86400000).slice(-200)));
  return Object.assign({ ok: true, app: a }, res);
}
const clanKeyNote = (a, key, invite, dsc) => (a.eh ? '✉️ **' + (a.contact || a.leader) + '** checked their email (' + (a.mail || 'on the form') + '), so they can sign in on the edit page with an email code; no need to send the key unless they ask.\n' : '') +
  'Send this to **' + (a.contact || a.leader) + '** (the key works like a password; only you can see it here):\n```\nLeader key: ' + key + (invite ? '\nInvite code: ' + invite : '') + '\n```\nEdit page: <' + CLAN_SITE + 'edit/?c=' + a.slug + '>' + (dsc ? '\n' + dsc : '');

async function clanRoute(req, env, ctx, url) {
  const p = url.pathname, H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  if (!clanKV(env)) return out({ error: 'Clan HQ storage isn\'t connected to the bot yet.' }, 503);
  if (req.method === 'GET' && p === '/clans/index.json') return out(await clanIndex(env), 200, { 'cache-control': 'public, max-age=30' });
  let m = /^\/clans\/([a-z0-9]{1,12})\.json$/.exec(p);
  if (req.method === 'GET' && p === '/clans/owners.json') {   // { owner ID: [slug, tag] } for the Club Kit
    const map = await clanOwners(env), ver = await clanVer(env), idx = await clanIndex(env), o2 = {};
    Object.keys(map).forEach((k) => { const c = idx[map[k]]; if (c && c.status === 'open') o2[k] = [c.slug, c.tag, c.c1, c.c2, ver[k] === map[k] ? 1 : 0]; });
    return out(o2, 200, { 'cache-control': 'public, max-age=300' });
  }
  if (req.method === 'GET' && m) { await clanIndex(env); const c = await getClan(env, m[1]); return c ? out(publicClan(c), 200, { 'cache-control': 'public, max-age=30' }) : out({ error: 'No clan by that name.' }, 404); }
  m = /^\/clans\/([a-z0-9]{1,12})\.png$/.exec(p);
  if (req.method === 'GET' && m) {
    const buf = await clanKV(env).get('clanimg:' + m[1], 'arrayBuffer');
    return buf ? new Response(buf, { headers: { ...LOGO_CORS, ...NOSNIFF, 'content-type': 'image/png', 'cache-control': 'public, max-age=86400' } }) : new Response('no emblem', { status: 404, headers: LOGO_CORS });
  }
  if (req.method !== 'POST') return out({ error: 'Not found' }, 404);
  const o = await req.json().catch(() => ({}));

  if (p === '/clans/apply') {
    const kind = o.kind === 'claim' ? 'claim' : 'new', idx = await clanIndex(env);
    const tag = kind === 'claim' ? ((idx[clanSlug(o.slug)] || {}).tag || '') : clanTag(o.tag), slug = clanSlug(tag);
    if (slug === 'index') return out({ error: 'Pick another tag.' }, 400);
    if (slug.length < 2) return out({ error: kind === 'claim' ? 'Which clan are you claiming?' : 'Pick a tag with at least 2 letters or numbers.' }, 400);
    const cur = idx[slug];
    if (kind === 'claim' && (!cur || cur.status !== 'heritage')) return out({ error: 'That clan isn\'t waiting to be claimed.' }, 400);
    if (kind === 'new' && cur) return out({ error: cur.status === 'heritage' ? tag + ' is an old clan waiting to be claimed. Use Claim on its card instead.' : 'The tag ' + cur.tag + ' is taken.' }, 409);
    const a = { id: 'A' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), kind, slug, tag, state: 'pending', at: Date.now(),
      name: clanTxt(o.name, 40) || tag, leader: clanTxt(o.leader, 30), owner: String(o.owner || '').replace(/\D/g, '').slice(0, 9),
      contact: clanTxt(o.contact, 40), clubs: (String(o.clubs || '').match(/\d{2,9}/g) || []).slice(0, 10).join(' '),
      size: clanTxt(o.size, 20), about: clanTxt(o.about, 600, true), proof: clanTxt(o.proof, 600, true) };
    if (o.email) {   // ✉️ a checked email: the leader can sign in with email codes once approved
      const em = await clanMail(env, o.email, o.k);
      if (!em) return out({ error: 'Your email check ran out. Get a new code and try again.' }, 403);
      a.eh = await clanEh(em); a.mail = em.replace(/^(.).*?(@.*)$/, '$1…$2');
    }
    if (!a.leader || (!a.contact && !a.eh)) return out({ error: 'Add your name, and your Discord or a checked email so Slip can reach you.' }, 400);
    const apps = await clanApps(env);
    if (apps.some((x) => x.state === 'pending' && x.slug === slug)) return out({ error: 'Someone already applied for ' + tag + '. Slip will sort it out; ask in Discord if that was you.' }, 409);
    if (!(await clanLimit(env, req, 'apply', 3))) return out({ error: 'That\'s a lot of applications for one hour. Try again later.' }, 429);
    apps.push(a); await clanKV(env).put('clanapps', JSON.stringify(apps.slice(-200)));
    const ch = env.CLAN_CHANNEL || env.LOGO_CHANNEL;
    if (ch && env.BOT_TOKEN) {
      const f = (n, v) => (v ? { name: n, value: String(v).slice(0, 1024), inline: n.length < 14 } : null);
      ctx.waitUntil(fetch(`${API}/channels/${ch}/messages`, { method: 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN }, body: JSON.stringify({
        embeds: [{ title: (kind === 'claim' ? '🏛️ Claim request: ' : '🛡️ New clan: ') + '[' + tag + ']' + (a.name !== tag ? ' ' + a.name : ''), url: CLAN_SITE + 'admin/', color: kind === 'claim' ? 0xd4af37 : 0x2f6bf0,
          fields: [f('Leader', a.leader + (a.owner ? ' · owner ' + a.owner : '')), f('Discord', a.contact), f('Email', a.eh ? '✉️ checked: ' + a.mail : ''), f('Size', a.size), f('Clubs', a.clubs), f('About', a.about), f(kind === 'claim' ? 'Why it\'s theirs' : 'Notes', a.proof)].filter(Boolean),
          footer: { text: 'Approve makes a leader key, shown only to you.' } }],
        components: [{ type: 1, components: [{ type: 2, style: 3, label: 'Approve', emoji: { name: '✅' }, custom_id: 'clan_ok:' + a.id }, { type: 2, style: 4, label: 'Reject', emoji: { name: '✖️' }, custom_id: 'clan_no:' + a.id },
          { type: 2, style: 5, label: 'Clan HQ admin', url: CLAN_SITE + 'admin/' }] }], allowed_mentions: { parse: [] } }) }).catch(() => {}));
    }
    return out({ ok: true, id: a.id });
  }

  // 🔗 From the Club Kit: join with an invite code, re-sync once a day, or leave. The kit sends the owner's own clubs
  // (read from SmallBall while they're signed in) and the ones they left out; a member token proves it's them later.
  // ✉️ Join without the Club Kit (Slip, Dec 17): invite code + a checked email + the owner number and clubs typed in.
  // Slip (Dec 17): email joiners count as ✓ Verified, same as kit joiners (the hover title says which way).
  if (p === '/clans/join' && o.email && !o.clubs) {
    if (!(await clanLimit(env, req, 'join', 20))) return out({ error: 'Too many tries. Wait an hour.' }, 429);
    const em = await clanMail(env, o.email, o.k);
    if (!em) return out({ error: 'Your email check ran out. Get a new code and try again.', mail: true }, 403);
    const owner = String(o.owner || '').replace(/\D/g, '').slice(0, 9), nick = clanTxt(o.nick, 30);
    if (!owner) return out({ error: 'Type your SmallBall owner number (on your SmallBall profile page).' }, 400);
    if (!nick) return out({ error: 'Type the name the clan knows you by.' }, 400);
    let codes = {}; try { codes = JSON.parse((await clanKV(env).get('clancodes')) || '{}'); } catch (e) { codes = {}; }
    const s2 = codes[String(o.code || '').trim().toUpperCase().replace(/\s+/g, '')];
    if (!s2) return out({ error: 'That invite code doesn\'t work. Ask your clan leader for the current one.' }, 404);
    const c = await getClan(env, s2);
    if (!c || c.status !== 'open') return out({ error: 'That clan isn\'t open.' }, 400);
    const eh = await clanEh(em), inEm = (await clanEmMap(env))[eh], other = (await clanOwners(env))[owner];
    if (inEm && inEm !== s2) return out({ error: 'That email is already on another clan\'s roster. Leave it first in My Clan.' }, 409);
    if (other && other !== s2) { const oc = await getClan(env, other); return out({ error: 'That owner number is listed in [' + ((oc && oc.tag) || other) + ']. Leave it first, or ask its leader to take you off.' }, 409); }
    let mem = (c.members || []).find((x) => x.owner === owner);
    if (mem && mem.eh && mem.eh !== eh) return out({ error: 'That owner number is already on the roster with a different email. Sign in to My Clan with that email, or ask your leader.' }, 409);
    if (mem && mem.all && !mem.eh) return out({ error: 'That owner number already joined with the Club Kit. Open My Clan from the kit (⚙ → 🛡️ Clan) and add your email there.' }, 409);
    const typed = (String(o.clubIds || '').match(/\d{2,9}/g) || []).filter((x, i, A) => A.indexOf(x) === i).slice(0, 10).map((id) => ({ id, name: '' }));
    if (!mem) {
      if ((c.members || []).length >= 50) return out({ error: 'This clan is full (50 members).' }, 400);
      mem = { name: nick, owner, rank: 'Member', clubs: typed }; c.members = (c.members || []).concat([mem]);
    } else if (typed.length) { const have = (mem.clubs || []).map((x) => x.id); mem.clubs = (mem.clubs || []).concat(typed.filter((x) => have.indexOf(x.id) < 0)).slice(0, 10); }
    mem.eh = eh; mem.ev = Date.now();
    await putClan(env, c);
    return out({ ok: true, slug: c.slug, tag: c.tag, name: c.name });
  }
  if (p === '/clans/join' || p === '/clans/sync' || p === '/clans/leave') {
    const owner = String(o.owner || '').replace(/\D/g, '').slice(0, 9);
    if (!owner) return out({ error: 'The kit couldn\'t find your SmallBall owner number. Open one of your club pages and try again.' }, 400);
    const all = cleanClubs(o.clubs), ex = clanIds(o.ex).filter((id) => all.some((c) => c.id === id)), nick = clanTxt(o.nick, 30) || 'Owner ' + owner;
    let c, mem;
    if (p === '/clans/join') {
      if (!(await clanLimit(env, req, 'join', 20))) return out({ error: 'Too many tries. Wait an hour.' }, 429);
      let codes = {}; try { codes = JSON.parse((await clanKV(env).get('clancodes')) || '{}'); } catch (e) { codes = {}; }
      const s2 = codes[String(o.code || '').trim().toUpperCase().replace(/\s+/g, '')];
      if (!s2) return out({ error: 'That invite code doesn\'t work. Ask your clan leader for the current one.' }, 404);
      c = await getClan(env, s2);
      if (!c || c.status !== 'open') return out({ error: 'That clan isn\'t open.' }, 400);
      const other = (await clanOwners(env))[owner];
      if (other && other !== s2) { const oc = await getClan(env, other); return out({ error: 'You\'re listed in [' + ((oc && oc.tag) || other) + ']. Leave it first (⚙ → 🛡️ Clan), or ask its leader to take you off.' }, 409); }
      mem = (c.members || []).find((x) => x.owner === owner);
      if (!mem) { if ((c.members || []).length >= 50) return out({ error: 'This clan is full (50 members).' }, 400); mem = { name: nick, owner, rank: 'Member', clubs: [] }; c.members = (c.members || []).concat([mem]); }
      const mt = newClanKey('M'); mem.mt = await sha(mt); mem.linked = Date.now(); mem.all = all; mem.ex = ex;
      linkMember(mem, mem, mem.hid);
      await putClan(env, c);
      return out({ ok: true, slug: c.slug, tag: c.tag, name: c.name, c1: c.c1, c2: c.c2, mt, clubs: mem.clubs.length });
    }
    c = await getClan(env, clanSlug(o.slug)); mem = c && (c.members || []).find((x) => x.owner === owner);
    if (!c || c.status !== 'open' || !mem) return out({ error: 'You\'re not in this clan any more.', gone: true }, 404);
    if (!mem.mt || mem.mt !== (await sha(String(o.mt || '')))) return out({ error: 'This device isn\'t linked to your clan spot. Join again with the invite code.', gone: true }, 403);
    if (p === '/clans/leave') { c.members = c.members.filter((x) => x !== mem); await putClan(env, c); return out({ ok: true }); }
    mem.all = all; mem.ex = ex; mem.linked = Date.now(); linkMember(mem, mem, mem.hid);
    await putClan(env, c);
    return out({ ok: true, slug: c.slug, tag: c.tag, name: c.name, c1: c.c1, c2: c.c2, clubs: mem.clubs.length });
  }

  // 🪪 My Clan (website): the member token the Club Kit got when they joined proves it's them. View your spot,
  // pick which of your clubs show, or leave. New clubs still come in through the kit (it reads SmallBall signed in).
  if (p === '/clans/me') {
    if (!(await clanLimit(env, req, 'me', 120))) return out({ error: 'Too many tries. Wait an hour.' }, 429);
    // ✉️ Signed in by email (any device), or by the member token the kit made (the kit's 🪪 My Clan link)
    const em = o.email ? await clanMail(env, o.email, o.k) : '', eh = em ? await clanEh(em) : '';
    if (o.email && !em) return out({ error: 'Your email sign-in ran out. Get a new code.', gone: true, mail: true }, 403);
    const c = await getClan(env, eh ? (await clanEmMap(env))[eh] || '' : clanSlug(o.slug)), th = !eh && o.mt ? await sha(String(o.mt)) : '';
    if (eh && !c) return out({ error: 'No clan roster has that email yet. Join a clan with its invite code (on its clan page), or add your email from My Clan via the Club Kit.', gone: true, none: true }, 404);
    // the owner number is optional: the kit's menu link may not know it yet, and the member token alone finds the spot
    const owner = String(o.owner || '').replace(/\D/g, '').slice(0, 9);
    const mem = c && (eh ? (c.members || []).find((x) => x.eh === eh) : th && (c.members || []).find((x) => (owner ? x.owner === owner : true) && x.mt === th));
    if (!c || c.status !== 'open') return out({ error: 'You\'re not on this clan\'s roster any more.', gone: true }, 404);
    if (!mem) return out({ error: eh || (owner && !(c.members || []).some((x) => x.owner === owner)) ? 'You\'re not on this clan\'s roster any more.' : 'This link isn\'t current. Open My Clan from the Club Kit again (⚙ → 🛡️ Clan).', gone: true }, 403);
    if (o.do === 'leave') { c.members = c.members.filter((x) => x !== mem); await putClan(env, c); return out({ ok: true, left: true }); }
    if (o.do === 'clubs') { mem.ex = clanIds(o.ex).filter((id) => (mem.all || []).some((cl) => cl.id === id)); linkMember(mem, mem, mem.hid); await putClan(env, c); }
    if (o.do === 'mail' || o.do === 'unmail') {   // ✉️ add (or take off) an email so My Clan opens on any device
      if (o.do === 'unmail') { delete mem.eh; delete mem.ev; }
      else {
        const em2 = await clanMail(env, o.lemail, o.lk); if (!em2) return out({ error: 'Your email check ran out. Get a new code and try again.' }, 403);
        const eh2 = await clanEh(em2), at = (await clanEmMap(env))[eh2];
        if (at && at !== c.slug) return out({ error: 'That email is already on another clan\'s roster.' }, 409);
        if ((c.members || []).some((x) => x !== mem && x.eh === eh2)) return out({ error: 'That email is already on this roster for someone else.' }, 409);
        mem.eh = eh2; mem.ev = Date.now();
      }
      await putClan(env, c);
    }
    const pub = publicClan(c);
    return out({ ok: true, clan: { slug: c.slug, tag: c.tag, name: c.name, motto: c.motto, c1: c.c1, c2: c.c2, style: c.style, emblem: c.emblem || 0, featured: c.featured || '', recruiting: !!c.recruiting,
      discord: c.discord || '', members: pub.members.length, ver: pub.members.filter((x) => x.linked || x.ev).length, ev: pub.members.filter((x) => x.ev && !x.linked).length, roster: pub.members.map((x) => ({ name: x.name, rank: x.rank, v: x.linked ? 1 : 0, e: x.ev ? 1 : 0 })) },
      me: { name: mem.name, rank: mem.rank, owner: mem.owner, linked: mem.linked || 0, ev: mem.ev || 0, all: mem.all || [], ex: mem.ex || [], hid: mem.hid || [], clubs: mem.all ? [] : (mem.clubs || []), shown: (mem.clubs || []).length, lead: mem.rank === 'Leader' || mem.rank === 'Co-leader' } });
  }
  // 💬 Feedback about Clan HQ: kept for the admin page and posted to the clan channel.
  if (p === '/clans/feedback') {
    const text = clanTxt(o.text, 1500, true);
    if (!text || text.length < 4) return out({ error: 'Write a few words first.' }, 400);
    if (String(o.hp || '')) return out({ ok: true });   // a form robot filled the hidden box
    if (!(await clanLimit(env, req, 'feedback', 6))) return out({ error: 'That\'s a lot of feedback for one hour. Thank you! Try again later.' }, 429);
    const kinds = { idea: '💡 Idea', problem: '🛠️ Problem', clan: '🛡️ About my clan', other: '💬 Other' };
    const f = { id: 'F' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), at: Date.now(), kind: kinds[o.kind] ? o.kind : 'other', text,
      name: clanTxt(o.name, 30), contact: clanTxt(o.contact, 40), clan: clanTxt(o.clan, 20), page: clanTxt(o.page, 60), done: 0 };
    const kv = clanKV(env); let all = []; try { all = JSON.parse((await kv.get('clanfeedback')) || '[]'); } catch (e) { all = []; }
    all.push(f); await kv.put('clanfeedback', JSON.stringify(all.slice(-300)));
    const ch = env.CLAN_CHANNEL || env.LOGO_CHANNEL;
    if (ch && env.BOT_TOKEN) {
      const fld = (n, v) => (v ? { name: n, value: String(v).slice(0, 1024), inline: true } : null);
      ctx.waitUntil(fetch(`${API}/channels/${ch}/messages`, { method: 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN }, body: JSON.stringify({
        embeds: [{ title: kinds[f.kind] + ' · Clan HQ feedback', description: text.slice(0, 3900), color: 0x8b5cf6, url: CLAN_SITE + 'admin/',
          fields: [fld('From', f.name), fld('Discord', f.contact), fld('Clan', f.clan), fld('Page', f.page)].filter(Boolean) }], allowed_mentions: { parse: [] } }) }).catch(() => {}));
    }
    return out({ ok: true });
  }

  const slug = clanSlug(o.slug);
  if (p === '/clans/check' || p === '/clans/edit' || p === '/clans/keys' || p === '/clans/invite') {
    if (!(await clanLimit(env, req, 'try', 120))) return out({ error: 'Too many tries. Wait an hour.' }, 429);
    const who = await clanWho(env, slug, o);
    if (!who) return out(o.key ? { error: 'That key doesn\'t open this clan.' } : { error: 'That email isn\'t linked to a key for this clan. Sign in with your key once and link your email under Keys.', mail: true }, 403);
    const c = await getClan(env, slug);
    if (!c || c.status !== 'open') return out({ error: 'This clan isn\'t open.' }, 400);
    if (p === '/clans/check') return out({ ok: true, role: who.role, label: who.label, mail: who.eh ? 1 : 0, clan: publicClan(c, true), invite: await clanCode(env, slug) });
    if (p === '/clans/invite') return out({ ok: true, invite: await setClanCode(env, slug, c.tag, o.do === 'off') });
    if (p === '/clans/edit') {
      const n = cleanClan(o.clan, c);
      if (o.emblem === null) { await clanKV(env).delete('clanimg:' + slug); n.emblem = 0; }
      else if (o.emblem) {
        let bytes; try { bytes = Uint8Array.from(atob(String(o.emblem).replace(/^data:image\/png;base64,/, '')), (x) => x.charCodeAt(0)); } catch (e) { return out({ error: 'That emblem could not be read.' }, 400); }
        if (bytes.length > LOGO_MAX || !isPng256(bytes)) return out({ error: 'The emblem must be a 256×256 PNG under 200 KB (the page makes one for you).' }, 400);
        await clanKV(env).put('clanimg:' + slug, bytes.buffer); n.emblem = Date.now();
      }
      await putClan(env, n);
      return out({ ok: true, clan: publicClan(n, true) });
    }
    const keys = await clanKeys(env, slug);   // /clans/keys: list, add or remove organizer keys, link or unlink your email
    if (o.do === 'mail' || o.do === 'unmail') {
      const mine = keys.find((x) => x.id === who.id); if (!mine) return out({ error: 'Sign in again.' }, 403);
      if (o.do === 'unmail') delete mine.eh;
      else { const em2 = await clanMail(env, o.lemail, o.lk); if (!em2) return out({ error: 'Your email check ran out. Get a new code and try again.' }, 403); mine.eh = await clanEh(em2); }
      await clanKV(env).put('clankeys:' + slug, JSON.stringify(keys));
    }
    if (o.do === 'add') {
      if (keys.length >= 6) return out({ error: 'Six keys at most. Remove one first.' }, 400);
      const k = newClanKey(slug); keys.push({ id: 'O' + Date.now().toString(36), h: await sha(k), role: 'organizer', label: clanTxt(o.label, 30) || 'Organizer', at: Date.now() });
      await clanKV(env).put('clankeys:' + slug, JSON.stringify(keys));
      return out({ ok: true, key: k, keys: keys.map((x) => ({ id: x.id, role: x.role, label: x.label, at: x.at, me: x.h === who.h, mail: x.eh ? 1 : 0 })) });
    }
    if (o.do === 'remove') {
      const t = keys.find((x) => x.id === o.id);
      if (!t) return out({ error: 'No such key.' }, 404);
      if (t.role === 'leader') return out({ error: 'The leader key can\'t be removed here. Ask Slip for a new one.' }, 400);
      if (who.role !== 'leader' && t.h !== who.h) return out({ error: 'Only the leader can remove other organizers\' keys.' }, 403);
      await clanKV(env).put('clankeys:' + slug, JSON.stringify(keys.filter((x) => x.id !== o.id)));
    }
    return out({ ok: true, keys: (await clanKeys(env, slug)).map((x) => ({ id: x.id, role: x.role, label: x.label, at: x.at, me: x.h === who.h, mail: x.eh ? 1 : 0 })) });
  }

  if (p === '/clans/admin') {
    if (!env.SHARED_SECRET || o.key !== env.SHARED_SECRET) {
      await clanLimit(env, req, 'admin', 20);
      return out({ error: 'Wrong admin key.' }, 403);
    }
    if (o.do === 'list') return out({ ok: true, apps: (await clanApps(env)).slice().reverse(), clans: await clanIndex(env) });
    if (o.do === 'feedback' || o.do === 'fbdone') {
      const kv = clanKV(env); let all = []; try { all = JSON.parse((await kv.get('clanfeedback')) || '[]'); } catch (e) { all = []; }
      if (o.do === 'fbdone') { const f = all.find((x) => x.id === String(o.id || '')); if (f) { f.done = f.done ? 0 : Date.now(); await kv.put('clanfeedback', JSON.stringify(all)); } }
      return out({ ok: true, feedback: all.slice().reverse() });
    }
    if (o.do === 'approve' || o.do === 'reject') return out(await decideApp(env, String(o.id || ''), o.do === 'approve', 'admin page'));
    const c = slug ? await getClan(env, slug) : null;
    if (o.do === 'newkey') {   // hand a clan to someone (also opens a heritage spot)
      if (!c) return out({ error: 'No clan by that name.' }, 404);
      if (c.status === 'heritage' && !o.leader) return out({ error: 'Add the new leader\'s name to open a heritage clan.' }, 400);
      if (c.status === 'heritage') { const r = await openClan(env, { slug, tag: c.tag, leader: o.leader, owner: o.owner, clubs: o.clubs || '' }); r.invite = await setClanCode(env, slug, c.tag); r.discord = await clanDiscord(env, slug); return out(Object.assign({ ok: true }, r)); }
      const k = newClanKey(slug), keys = (await clanKeys(env, slug)).filter((x) => x.role !== 'leader');
      keys.unshift({ id: 'L' + Date.now().toString(36), h: await sha(k), role: 'leader', label: clanTxt(o.leader, 30) || 'Leader', at: Date.now() });
      await clanKV(env).put('clankeys:' + slug, JSON.stringify(keys));
      return out({ ok: true, key: k });
    }
    if (o.do === 'discord') { if (!c || c.status !== 'open') return out({ error: 'Only open clans get a channel.' }, 400); return out(Object.assign({ ok: true }, await clanDiscord(env, slug))); }
    if (o.do === 'feature') { if (!c) return out({ error: 'No clan by that name.' }, 404); c.featured = clanTxt(o.label, 30); await putClan(env, c); return out({ ok: true }); }
    if (o.do === 'heritage') {   // add an old clan spot (or put an open clan back to waiting)
      const tag = c ? c.tag : clanTag(o.tag), s = clanSlug(tag);
      if (s.length < 2) return out({ error: 'Which tag?' }, 400);
      const n = cleanClan({ name: o.name || (c ? undefined : tag), since: o.since, about: o.about, c1: o.c1, c2: o.c2, members: [] }, c || { slug: s, tag, created: Date.now() });
      await clanDiscordDrop(env, c); n.dc = undefined;
      n.status = 'heritage'; n.members = []; await putClan(env, n); await clanKV(env).delete('clankeys:' + s); await setClanCode(env, s, '', true);
      return out({ ok: true, clan: n });
    }
    if (o.do === 'remove') {
      if (!c) return out({ error: 'No clan by that name.' }, 404);
      await clanDiscordDrop(env, c);
      const kv = clanKV(env), idx = await clanIndex(env); delete idx[slug];
      await kv.put('clans:index', JSON.stringify(idx)); await kv.delete('clan:' + slug); await kv.delete('clankeys:' + slug); await kv.delete('clanimg:' + slug);
      await clanOwnersSet(env, slug, []); await setClanCode(env, slug, '', true);
      return out({ ok: true });
    }
    return out({ error: 'Unknown admin action.' }, 400);
  }
  return out({ error: 'Not found' }, 404);
}

// 🏠 A clan's private Discord channel: a role in the clan's trim color and a channel under the 🛡️ Clans category that
// only that role (plus the bot and server admins) can see. Made when a clan is approved or opened; members unlock it
// with /clan code:<invite code>. Needs the bot to have Manage Roles + Manage Channels. Returns { ok, note }.
const DSC_VIEW = 1024n, DSC_SEND = 2048n, DSC_HIST = 65536n, DSC_LINKS = 16384n, DSC_FILES = 32768n, DSC_REACT = 64n, DSC_THREAD = 34359738368n;
async function dsc(env, method, path, body) {
  const r = await fetch(API + path, { method, headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN }, body: body ? JSON.stringify(body) : undefined });
  const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { j = null; }
  if (!r.ok) { const e = new Error((j && j.message) || ('Discord said ' + r.status)); e.status = r.status; throw e; }
  return j;
}
async function clanDiscord(env, slug) {
  if (!env.BOT_TOKEN || !env.GUILD_ID) return { ok: false, note: 'No Discord channel: the bot has no server set up.' };
  const c = await getClan(env, slug); if (!c || c.status !== 'open') return { ok: false, note: 'No Discord channel: the clan isn\'t open.' };
  const g = env.GUILD_ID, dc = Object.assign({}, c.dc || {});
  try {
    const color = parseInt(String(c.c2 || '#facc15').slice(1), 16) || 0xfacc15;
    if (dc.role) { try { await dsc(env, 'PATCH', '/guilds/' + g + '/roles/' + dc.role, { name: c.tag, color }); } catch (e) { if (e.status === 404) dc.role = ''; else throw e; } }
    if (!dc.role) dc.role = (await dsc(env, 'POST', '/guilds/' + g + '/roles', { name: c.tag, color, hoist: false, mentionable: false, permissions: '0' })).id;
    const me = (await dsc(env, 'GET', '/users/@me')).id;   // the bot's own user, so it can still post in the private channel
    const chans = await dsc(env, 'GET', '/guilds/' + g + '/channels');
    let cat = chans.find((x) => x.type === 4 && /clans/i.test(x.name || ''));
    if (!cat) cat = await dsc(env, 'POST', '/guilds/' + g + '/channels', { name: '🛡️ Clans', type: 4, permission_overwrites: [{ id: g, type: 0, deny: String(DSC_VIEW) }, { id: me, type: 1, allow: String(DSC_VIEW | DSC_SEND) }] });
    const allow = String(DSC_VIEW | DSC_SEND | DSC_HIST | DSC_LINKS | DSC_FILES | DSC_REACT | DSC_THREAD);
    const over = [{ id: g, type: 0, deny: String(DSC_VIEW) }, { id: dc.role, type: 0, allow }, { id: me, type: 1, allow: String(DSC_VIEW | DSC_SEND | DSC_HIST) }];
    const name = (String(c.tag).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || c.slug).slice(0, 40);
    const topic = '[' + c.tag + '] clan channel · page: ' + CLAN_SITE + 'clan/?c=' + c.slug;
    let made = false;
    if (dc.channel && chans.some((x) => x.id === dc.channel)) await dsc(env, 'PATCH', '/channels/' + dc.channel, { parent_id: cat.id, permission_overwrites: over });
    else { dc.channel = (await dsc(env, 'POST', '/guilds/' + g + '/channels', { name, type: 0, parent_id: cat.id, topic, permission_overwrites: over })).id; made = true; }
    c.dc = dc; await putClan(env, c);
    if (made) await dsc(env, 'POST', '/channels/' + dc.channel + '/messages', { content: '## 🛡️ Welcome to [' + c.tag + ']\nThis channel is only for ' + c.tag + ' (and the server admins). Clanmates get in with `/clan code:<your invite code>`; leaders find the code on their [edit page](<' + CLAN_SITE + 'edit/?c=' + c.slug + '>).\nClan page: <' + CLAN_SITE + 'clan/?c=' + c.slug + '>', allowed_mentions: { parse: [] } }).catch(() => {});
    return { ok: true, note: '🏠 Private channel <#' + dc.channel + '> and role **' + c.tag + '** are ready. Members get in with `/clan code:<invite code>`.' };
  } catch (e) {
    if (Object.keys(dc).length) { c.dc = dc; await putClan(env, c).catch(() => {}); }
    return { ok: false, note: '⚠️ Couldn\'t make the Discord channel (' + e.message + '). Give the bot **Manage Roles** and **Manage Channels**, then press 🏠 on the Clan HQ admin page.' };
  }
}
async function clanDiscordDrop(env, c) {   // the clan closed: its role goes (the channel stays for admins to delete or keep)
  if (!c || !c.dc || !c.dc.role || !env.BOT_TOKEN || !env.GUILD_ID) return;
  await dsc(env, 'DELETE', '/guilds/' + env.GUILD_ID + '/roles/' + c.dc.role).catch(() => {});
  try { const m = await clanDiscMap(env); Object.keys(m).forEach((k) => { if (m[k] === c.slug) delete m[k]; }); await clanKV(env).put('clandisc', JSON.stringify(m)); } catch (e) { }
}
async function clanDiscMap(env) { try { return JSON.parse((await clanKV(env).get('clandisc')) || '{}'); } catch (e) { return {}; } }
// /clan: join with an invite code (gives the clan's role, so its channel shows up), leave, or show.
async function clanCommand(env, base, o) {
  const say = (t) => patch(base, t);
  if (!clanKV(env)) return say('Clan HQ storage isn\'t connected to the bot yet.');
  const uid = base.user.id, map = await clanDiscMap(env), cur = map[uid], act = o.do || (o.code ? 'join' : 'show');
  const g = env.GUILD_ID;
  if (act === 'show') {
    const c = cur && (await getClan(env, cur));
    return say(c ? '🛡️ You\'re in **[' + c.tag + ']**' + (c.dc && c.dc.channel ? ' · <#' + c.dc.channel + '>' : '') + ' · <' + CLAN_SITE + 'clan/?c=' + c.slug + '>' : 'You\'re not in a clan channel. Ask your clan leader for the invite code, then `/clan code:<code>`.\nAll clans: <' + CLAN_SITE + '>');
  }
  if (act === 'leave') {
    if (!cur) return say('You\'re not in a clan channel.');
    const c = await getClan(env, cur);
    if (c && c.dc && c.dc.role) await dsc(env, 'DELETE', '/guilds/' + g + '/members/' + uid + '/roles/' + c.dc.role).catch(() => {});
    delete map[uid]; await clanKV(env).put('clandisc', JSON.stringify(map));
    return say('👋 You left **[' + ((c && c.tag) || cur) + ']**\'s channel.');
  }
  let codes = {}; try { codes = JSON.parse((await clanKV(env).get('clancodes')) || '{}'); } catch (e) { codes = {}; }
  const slug = codes[String(o.code || '').trim().toUpperCase().replace(/\s+/g, '')];
  if (!slug) return say('That invite code doesn\'t work. Ask your clan leader for the current one.');
  if (cur && cur !== slug) { const oc = await getClan(env, cur); return say('You\'re in **[' + ((oc && oc.tag) || cur) + ']**\'s channel. Leave it first: `/clan do:Leave`.'); }
  let c = await getClan(env, slug);
  if (!c || c.status !== 'open') return say('That clan isn\'t open.');
  if (!c.dc || !c.dc.role) { const r = await clanDiscord(env, slug); if (!r.ok) return say(r.note); c = await getClan(env, slug); }
  try { await dsc(env, 'PUT', '/guilds/' + g + '/members/' + uid + '/roles/' + c.dc.role); }
  catch (e) { return say('⚠️ Couldn\'t give you the ' + c.tag + ' role (' + e.message + '). Tell a server admin: the bot needs Manage Roles, and its role must sit above the clan roles.'); }
  map[uid] = slug; await clanKV(env).put('clandisc', JSON.stringify(map));
  return say('🛡️ Welcome to **[' + c.tag + ']**! Your clan channel: <#' + c.dc.channel + '>\n-# Owners: join on Clan HQ too, from the Club Kit (⚙ → 🛡️ Clan, same code), so your clubs show on the clan page.');
}

// ✅ / ✖️ on a clan application post. Admins only; the leader key comes back privately.
async function clanButton(i, env, id) {
  const say = (t) => json({ type: 4, data: { flags: EPHEMERAL, content: t, allowed_mentions: { parse: [] } } });
  let perms = 0n; try { perms = BigInt((i.member && i.member.permissions) || '0'); } catch (e) { perms = 0n; }
  if (!(perms & CLAN_ADMIN_BITS)) return say('Only server admins can approve clans.');
  if (!clanKV(env)) return say('Clan HQ storage isn\'t connected to the bot yet.');
  const [act, appId] = id.split(':'), u = (i.member && i.member.user) || {}, who = u.global_name || u.username || 'an admin';
  const r = await decideApp(env, appId, act === 'clan_ok', who);
  if (r.error) return say(r.error);
  const e = ((i.message && i.message.embeds) || [])[0] || {};
  await fetch(`${API}/channels/${i.channel_id}/messages/${i.message.id}`, { method: 'PATCH', headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN },
    body: JSON.stringify({ embeds: [Object.assign({}, e, { color: act === 'clan_ok' ? 0x16a34a : 0x64748b, footer: { text: (act === 'clan_ok' ? '✅ Approved by ' : '✖️ Rejected by ') + who } })], components: [] }) }).catch(() => {});
  return say(act === 'clan_ok' ? '✅ **[' + r.app.tag + ']** is open: <' + CLAN_SITE + 'clan/?c=' + r.app.slug + '>\n' + clanKeyNote(r.app, r.key, r.invite, r.discord && r.discord.note) : '✖️ Rejected [' + r.app.tag + '].');
}

// 🌐 Featured listings: tournaments and leagues run outside SBTC/the Hill, submitted on the website
// (docs/featured/submit/), approved by Slip on docs/featured/admin/ with an expiration date and self-moderation
// options. The person who submits gets an edit key (shown once, stored as a hash) to update, renew or take it down.
// Stored in the same KV as Clan HQ under 'feat:list'.
const FEAT_SITE = SITE + 'featured/';
const FEAT_DAY = 86400000;
const featOpts = (o) => ({ edits: o && o.edits === 'review' ? 'review' : 'live', reports: Math.max(0, Math.min(20, Math.round(Number(o && o.reports != null ? o.reports : 3)) || 0)),
  renew: Math.max(0, Math.min(90, Math.round(Number(o && o.renew != null ? o.renew : 30)) || 0)) });
const featUrl = (s, n) => { const t = clanTxt(s, n || 300); return /^https:\/\/[^\s<>"']+\.[^\s<>"']+$/i.test(t) ? t : ''; };
const featDate = (s) => (/^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) ? String(s) : '');
function featFields(o) {
  return { name: clanTxt(o.name, 60), org: clanTxt(o.org, 40), link: featUrl(o.link), discord: featUrl(o.discord), when: clanTxt(o.when, 80),
    starts: featDate(o.starts), ends: featDate(o.ends), stars: clanTxt(o.stars, 30), entry: clanTxt(o.entry, 80), about: clanTxt(o.about, 600, true), logo: featUrl(o.logo) };
}
// The picture shown for a listing: an uploaded one (kept by the bot), else the link they gave, else one the bot found.
const featPic = (l, origin) => (l.img ? origin + '/featured/' + l.id + '.png?v=' + l.img : l.logo || l.logoAuto || '');
const featPublic = (l, origin) => ({ id: l.id, kind: l.kind, name: l.name, org: l.org, link: l.link, discord: l.discord, when: l.when, starts: l.starts, ends: l.ends,
  stars: l.stars, entry: l.entry, about: l.about, exp: l.exp, since: l.live || l.at, nav: !!l.nav, pic: featPic(l, origin || '') });
const featOwner = (l, origin) => Object.assign(featPublic(l, origin), { logo: l.logo || '', logoAuto: l.logoAuto || '', img: l.img || 0, state: l.state, opts: l.opts, change: l.change || null, reports: (l.reports || []).length, hid: l.hid || '', contact: l.contact });
async function featAll(env) { try { return JSON.parse((await clanKV(env).get('feat:list')) || '[]'); } catch (e) { return []; } }
async function featSave(env, all) {
  const now = Date.now();
  all = all.filter((l) => !((l.state === 'removed' || l.state === 'rejected') && now - (l.done || l.at) > 30 * FEAT_DAY) && !(l.exp && now - l.exp > 60 * FEAT_DAY));
  await clanKV(env).put('feat:list', JSON.stringify(all.slice(-300)));
}
function featPing(env, ctx, title, l, color) {
  const ch = env.CLAN_CHANNEL || env.LOGO_CHANNEL;
  if (!ch || !env.BOT_TOKEN) return;
  const f = (n, v) => (v ? { name: n, value: String(v).slice(0, 1024), inline: n.length < 10 } : null);
  ctx.waitUntil(fetch(`${API}/channels/${ch}/messages`, { method: 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN }, body: JSON.stringify({
    embeds: [{ title: title + ': ' + l.name, url: FEAT_SITE + 'admin/', color: color || 0x2f6bf0,
      fields: [f('Kind', l.kind === 'league' ? 'League' : 'Tournament'), f('Run by', l.org), f('Contact', l.contact), f('When', l.when), f('Stars', l.stars), f('Link', l.link), f('About', l.about)].filter(Boolean),
      footer: { text: 'Approve or change it on the Featured admin page.' } }], allowed_mentions: { parse: [] } }) }).catch(() => {}));
}

async function featRoute(req, env, ctx, url) {
  const p = url.pathname, H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  if (!clanKV(env)) return out({ error: 'Storage isn\'t connected to the bot yet.' }, 503);
  const now = Date.now();
  if (req.method === 'GET' && p === '/featured/list.json') {
    const live = (await featAll(env)).filter((l) => l.state === 'live' && (!l.exp || l.exp > now)).map((l) => featPublic(l, url.origin));
    return out({ tournament: live.filter((l) => l.kind === 'tournament'), league: live.filter((l) => l.kind === 'league') }, 200, { 'cache-control': 'public, max-age=60' });
  }
  const im = /^\/featured\/(F[a-z0-9]{4,20})\.png$/.exec(p);
  if (req.method === 'GET' && im) {
    const buf = await clanKV(env).get('featimg:' + im[1], 'arrayBuffer');
    return buf ? new Response(buf, { headers: { ...LOGO_CORS, ...NOSNIFF, 'content-type': 'image/png', 'cache-control': 'public, max-age=86400' } }) : new Response('no picture', { status: 404, headers: LOGO_CORS });
  }
  if (req.method !== 'POST') return out({ error: 'Not found' }, 404);
  const o = await req.json().catch(() => ({}));
  const all = await featAll(env), l = all.find((x) => x.id === String(o.id || ''));
  // An uploaded picture (the page makes a 256×256 PNG). null takes it off. Returns an error text or ''.
  const setImg = async (x, data) => {
    if (data === null) { await clanKV(env).delete('featimg:' + x.id); x.img = 0; return ''; }
    if (!data) return '';
    let bytes; try { bytes = Uint8Array.from(atob(String(data).replace(/^data:image\/png;base64,/, '')), (c) => c.charCodeAt(0)); } catch (e) { return 'That picture could not be read.'; }
    if (bytes.length > LOGO_MAX || !isPng256(bytes)) return 'The picture must be a 256×256 PNG under 200 KB (the page makes one for you).';
    await clanKV(env).put('featimg:' + x.id, bytes.buffer); x.img = Date.now(); return '';
  };

  if (p === '/featured/submit') {
    const kind = o.kind === 'league' ? 'league' : 'tournament', fl = featFields(o), contact = clanTxt(o.contact, 40);
    if (!fl.name) return out({ error: 'Give it a name.' }, 400);
    if (!fl.link && !fl.discord) return out({ error: 'Add a link (https://…) where people can sign up or learn more.' }, 400);
    if (!contact) return out({ error: 'Add your Discord username so Slip can reach you.' }, 400);
    if (all.some((x) => x.state === 'pending' && x.name.toLowerCase() === fl.name.toLowerCase())) return out({ error: 'That one is already waiting for Slip.' }, 409);
    if (!(await clanLimit(env, req, 'feat', 3))) return out({ error: 'That\'s a lot for one hour. Try again later.' }, 429);
    const key = newClanKey('SB'), n = Object.assign({ id: 'F' + now.toString(36) + Math.random().toString(36).slice(2, 6), kind, state: 'pending', at: now, contact,
      h: await sha(key), opts: featOpts({}), reports: [] }, fl);
    const ie = await setImg(n, o.image); if (ie) return out({ error: ie }, 400);
    if (!n.img && !n.logo) n.logoAuto = await featFindLogo(n);
    all.push(n); await featSave(env, all);
    featPing(env, ctx, kind === 'league' ? '🌐 New league to feature' : '🌐 New tournament to feature', n);
    return out({ ok: true, id: n.id, key });
  }

  // The owner's own listing: sign in with the edit key.
  if (p === '/featured/mine' || p === '/featured/edit' || p === '/featured/renew' || p === '/featured/remove') {
    if (!l || l.state === 'removed' || !o.key || (await sha(String(o.key).trim().toUpperCase())) !== l.h) {
      await clanLimit(env, req, 'featkey', 30);
      return out({ error: 'That listing number and key don\'t match.' }, 403);
    }
    if (p === '/featured/edit') {
      const fl = featFields(Object.assign({}, l, o.fields || {}));
      if (!fl.name || (!fl.link && !fl.discord)) return out({ error: 'It needs a name and a link.' }, 400);
      if (o.fields && o.fields.contact) l.contact = clanTxt(o.fields.contact, 40) || l.contact;
      if (o.image !== undefined) {
        if (l.state !== 'pending' && l.opts.edits !== 'live') return out({ error: 'Slip checks changes to this listing, so a new picture has to go through him: send it to him on Discord, or paste a link to it in the logo box.' }, 400);
        const ie = await setImg(l, o.image); if (ie) return out({ error: ie }, 400);
      }
      if (l.state === 'pending' || l.opts.edits === 'live') { Object.assign(l, fl); delete l.change; l.upd = now; }
      else { l.change = Object.assign(fl, { at: now }); featPing(env, ctx, '✏️ Edit waiting for you', Object.assign({}, l, fl), 0xd4af37); }
    }
    if (p === '/featured/renew') {
      if (l.state !== 'live') return out({ error: 'Only a live listing can be renewed.' }, 400);
      if (!l.opts.renew) return out({ error: 'Slip set this one so it can\'t be renewed. Ask him in Discord.' }, 400);
      if (l.exp && l.exp - now > 7 * FEAT_DAY) return out({ error: 'You can renew in the last week before it runs out.' }, 400);
      l.exp = Math.max(l.exp || 0, now + l.opts.renew * FEAT_DAY); l.upd = now;
    }
    if (p === '/featured/remove') { l.state = 'removed'; l.done = now; }
    if (p !== '/featured/mine') await featSave(env, all);
    return out({ ok: true, listing: featOwner(l, url.origin) });
  }

  if (p === '/featured/report') {
    if (!l || l.state !== 'live') return out({ ok: true });
    if (!(await clanLimit(env, req, 'featrep', 5))) return out({ error: 'Thanks, we\'ve got your reports.' }, 429);
    const who = (await sha('r' + (req.headers.get('cf-connecting-ip') || 'x') + l.id)).slice(0, 16);
    l.reports = l.reports || [];
    if (l.reports.indexOf(who) < 0) {
      l.reports.push(who); l.why = clanTxt(o.why, 200) || l.why;
      if (l.opts.reports && l.reports.length >= l.opts.reports) { l.state = 'hidden'; l.hid = 'reports'; featPing(env, ctx, '🚩 Hidden after reports', l, 0xc8102e); }
      await featSave(env, all);
    }
    return out({ ok: true });
  }

  if (p === '/featured/admin') {
    if (!env.SHARED_SECRET || o.key !== env.SHARED_SECRET) { await clanLimit(env, req, 'admin', 20); return out({ error: 'Wrong admin key.' }, 403); }
    if (o.do === 'list') return out({ ok: true, now, listings: all.slice().reverse().map((x) => Object.assign(featOwner(x, url.origin), { why: x.why || '' })) });
    if (!l) return out({ error: 'No listing by that number.' }, 404);
    if (o.exp != null) { const e = Number(o.exp); if (!(e > now)) return out({ error: 'Pick an expiration date in the future.' }, 400); l.exp = e; }
    if (o.opts) l.opts = featOpts(o.opts);
    if (o.fields) Object.assign(l, featFields(Object.assign({}, l, o.fields)));
    if (o.nav != null) l.nav = !!o.nav;
    if (o.image !== undefined) { const ie = await setImg(l, o.image); if (ie) return out({ error: ie }, 400); }
    if (o.do === 'findlogo' || (o.do === 'approve' && !l.img && !l.logo && !l.logoAuto)) l.logoAuto = await featFindLogo(l);
    if (o.do === 'findlogo') { /* saved below */ } else if (o.do === 'approve' || o.do === 'show') {
      if (!l.exp || l.exp <= now) return out({ error: 'Set an expiration date first.' }, 400);
      l.state = 'live'; l.live = l.live || now; l.hid = ''; if (o.do === 'show') l.reports = [];
    } else if (o.do === 'reject') { l.state = 'rejected'; l.done = now; }
    else if (o.do === 'hide') { l.state = 'hidden'; l.hid = 'admin'; }
    else if (o.do === 'remove') { l.state = 'removed'; l.done = now; }
    else if (o.do === 'takechange') { if (l.change) { const c = l.change; delete c.at; Object.assign(l, c); delete l.change; l.upd = now; } }
    else if (o.do === 'dropchange') delete l.change;
    else if (o.do === 'clearreports') { l.reports = []; l.why = ''; }
    else if (o.do !== 'save') return out({ error: 'Unknown admin action.' }, 400);
    await featSave(env, all);
    return out({ ok: true, listing: featOwner(l, url.origin) });
  }
  return out({ error: 'Not found' }, 404);
}

// Find a picture for a listing that didn't bring one: the Discord server's icon (from its invite), else the
// page's og:image / apple-touch-icon / icon. Only https pictures. '' when nothing turns up.
async function featFindLogo(l) {
  const inv = /^https:\/\/(?:www\.)?(?:discord\.gg|discord(?:app)?\.com\/invite)\/([\w-]{2,40})/i;
  for (const u of [l.discord, l.link]) {
    const m = inv.exec(u || ''); if (!m) continue;
    try {
      const r = await fetch(API + '/invites/' + m[1], { signal: AbortSignal.timeout(3000) });
      const j = r.ok ? await r.json() : null;
      if (j && j.guild && j.guild.icon) return 'https://cdn.discordapp.com/icons/' + j.guild.id + '/' + j.guild.icon + '.png?size=128';
    } catch (e) { /* try the next one */ }
  }
  for (const u of [l.link]) {
    if (!u || inv.test(u)) continue;
    try {
      const r = await fetch(u, { headers: { accept: 'text/html', 'user-agent': 'SmallBallClubBot/1.0' }, redirect: 'follow', signal: AbortSignal.timeout(3500) });
      if (!r.ok || !/html/i.test(r.headers.get('content-type') || '')) continue;
      const html = (await r.text()).slice(0, 300000), base = r.url || u;
      const tags = html.match(/<(meta|link)\b[^>]*>/gi) || [];
      const attr = (t, a) => { const m = new RegExp('\\b' + a + '\\s*=\\s*["\']([^"\']*)["\']', 'i').exec(t); return m ? m[1] : ''; };
      const pick = (test, a) => { for (const t of tags) if (test(t)) { const v = attr(t, a); if (v) return v; } return ''; };
      const found = pick((t) => /^<meta/i.test(t) && /^(og:image|og:image:url|twitter:image)$/i.test(attr(t, 'property') || attr(t, 'name')), 'content')
        || pick((t) => /^<link/i.test(t) && /apple-touch-icon/i.test(attr(t, 'rel')), 'href')
        || pick((t) => /^<link/i.test(t) && /(^|\s)icon(\s|$)/i.test(attr(t, 'rel')), 'href');
      if (!found) continue;
      const abs = new URL(found.replace(/&amp;/g, '&'), base).href;
      if (/^https:\/\//i.test(abs) && abs.length <= 400) return abs;
    } catch (e) { /* no picture */ }
  }
  return '';
}

// ── 🃏 Club cards and matchup graphics (Slip, Dec 22) ──────────────────────────────────────────────────────────
// "Bring team logos and owner into the announcements as separate cards" / "Let folks modify how they look and what they
// say" / "matchup details … easy to read graphics". The Hill asks for the pictures just before it posts; if anything
// here fails the Hill posts plain text, as it always did.
//   POST /art { secret, match?, clubs: [{ id, club, owner, did, farm, pose, when }] } → { ok, ms, match, clubs: [{ url, color, say }] }
// Tournaments ask with { secret, slug?, pics: [{ k: 'club' | 'board' | 'field' | 'teams' | 'champ' | 'strip', …, clubs }] } → { ok, ms, pics: [{ url, color, clubs: [{ color, say }] }] }
// (the shapes are in draw.mjs; a club there is { id, club, owner, did, seed, st, when }).
// 🎰 The Sportsbook asks with { secret, odds | ticket | receipt: { … } } → { ok, ms, url } (the shapes are in book.mjs).
//   GET  /art/<key>.png       a drawn picture (R2 under art/, else KV). Same card = same address, so it's drawn once.
// Kept in LOGOS: cc:<club> { by, look, stk, w? } (how that club's card looks, and its own words if it has any), cc:u:<Discord ID> { w: { cry, charge, … } } (the
// owner's approved words, on all their clubs), cc:pend:<Discord ID> (words waiting), cc:block:<Discord ID>,
// cc:own:<Discord ID> (what the Hill said is theirs: clubs, bought upgrades, Club Bucks; for an hour).
// Who owns a club: the Hill's own list, by the Discord account linked to that Hill spot (the same link /charge uses).
// A card's look counts only while the club is still that Discord account's.
// 📣 Everyone gets one battle cry. 🛒 More lines (for a charge, a defense, a win, a loss), stickers and special looks cost Club
// Bucks and are kept for good; the Hill script sells them (cardBuy_) and holds the list of who bought what.
// Words go through ccCheck (automatic), then a mod's Approve. The posts go to CARD_CHANNEL, else LOGO_CHANNEL. Drawing: discord-bot/art/draw.mjs.
const CC_WHEN = { cry: '📣 Battle cry', charge: '⚔️ When I charge', defend: '🛡️ When I get charged', win: '✅ When I win', lose: '❌ When I lose' };
const CC_MAX = 60, CC_PER_HOUR = 6;
let ART_KIT = null;
async function artKit(env) {
  if (ART_KIT) return ART_KIT;
  const [D, R, f] = await Promise.all([import('./art/draw.mjs'), import('./art/resvg.mjs'), env.ART_FILES || import('./art/files.mjs').then((m) => m.default)]);
  const u8 = (b) => new Uint8Array(b);
  try { await R.initWasm(f.wasm); } catch (e) { if (!/Already initialized/i.test(String(e))) throw e; }
  const fonts = [u8(f.slab), u8(f.cond)]; D.setFonts(fonts[0], fonts[1]);
  const men = {}; Object.keys(f).forEach((k) => { if (!/^(wasm|slab|cond)$/.test(k)) men[k] = pngUri(u8(f[k])); });
  ART_KIT = { D, men, png(svg) {
    const r = new R.Resvg(svg, { fitTo: { mode: 'width', value: 900 }, font: { fontBuffers: fonts, loadSystemFonts: false } });
    try { const im = r.render(), out = im.asPng(); im.free(); return out; } finally { r.free(); } } };
  return ART_KIT;
}
function pngUri(u8) { let s = ''; for (let k = 0; k < u8.length; k += 8192) s += String.fromCharCode.apply(null, u8.subarray(k, k + 8192)); return 'data:image/png;base64,' + btoa(s); }
// 🏅 Every club's tournament record, from the bracket pages' own files: { <slug>: { <club ID>: [match wins, losses, champion, runner-up] } }.
// A finished bracket never changes, so it's read once; a running one is read again every 10 minutes. Byes don't count.
// A Scramble win counts for both clubs on the team. Kept in LOGOS as cc:trec. If GitHub doesn't answer, the last copy is used.
const TREC_MS = 10 * 60000;
let TREC = null;   // { at, p }: this copy of the bot reads the records once a minute at most, also when GitHub is down
function tourneyRecs(env) {
  if (!TREC || Date.now() - TREC.at > 60000) TREC = { at: Date.now(), p: readRecs(env) };
  return TREC.p;
}
async function readRecs(env) {
  const old = (await ccGet(env, 'cc:trec')) || { at: 0, by: {}, fin: {} }; if (Date.now() - old.at < TREC_MS) return old.by;
  try {
    const get = async (p) => { const r = await fetch(RAW + p, { cf: { cacheTtl: 300 } }); if (!r.ok) throw new Error(p + ' ' + r.status); return r.json(); };
    const list = ((await get('tournaments/index.json')).list || []).filter((t) => t.slug && /^[\w-]+$/.test(t.slug)), by = {}, fin = {};
    await Promise.all(list.map(async (t) => {
      const done = t.status === 'done' && Number(t.finished) || 0;
      if (done && old.fin[t.slug] === done && old.by[t.slug]) { by[t.slug] = old.by[t.slug]; fin[t.slug] = done; return; }
      try { by[t.slug] = bracketRec(await get('t/' + t.slug + '/bracket.json')); if (done) fin[t.slug] = done; } catch (e) { if (old.by[t.slug]) by[t.slug] = old.by[t.slug]; }
    }));
    Object.keys(old.fin).forEach((k) => { if (!by[k]) { by[k] = old.by[k]; fin[k] = old.fin[k]; } });   // a finished one that left the list still counts
    await env.LOGOS.put('cc:trec', JSON.stringify({ at: Date.now(), by, fin })); return by;
  } catch (e) { console.log('tournament records', String(e)); return old.by; }
}
function bracketRec(b) {
  const R = {}, ids = (x) => (!x ? [] : x.clubs ? x.clubs.map((c) => c.id) : [x.id]).filter((n) => n > 0), add = (x, i) => ids(x).forEach((n) => { (R[n] = R[n] || [0, 0, 0, 0])[i]++; });
  if (!Array.isArray(b.matches) || !b.matches.length) return R;
  (b.seeds || []).forEach((x) => ids(x).forEach((n) => { R[n] = R[n] || [0, 0, 0, 0]; }));
  b.matches.forEach((m) => { if (m.bye || m.v || !m.w || !m.a || !m.z) return; add(m.w === m.a.id ? m.a : m.z, 0); add(m.w === m.a.id ? m.z : m.a, 1); });
  if (b.done) { add(b.champ, 2); add(b.runner, 3); }
  return R;
}
// One club's totals. `now` = { slug, w, l, c, r }: a result so new that its page isn't saved yet.
function clubRec(by, id, now) {
  const o = { w: 0, l: 0, c: 0, r: 0, t: 0 }, put = (x) => { o.w += x[0]; o.l += x[1]; o.c += x[2]; o.r += x[3]; o.t++; };
  Object.keys(by || {}).forEach((k) => { if (by[k][id] && !(now && now.slug === k)) put(by[k][id]); });
  if (now && now.slug) put([now.w | 0, now.l | 0, now.c | 0, now.r | 0]);
  return o.t ? o : null;
}
const ccGet = async (env, k) => { try { return JSON.parse((await env.LOGOS.get(k)) || 'null'); } catch (e) { return null; } };
const artUrl = (key) => 'https://smallball-bot.bamafan425.workers.dev/art/' + key + '.png';
// Draw it unless that exact picture is already saved. Returns its address.
async function artSave(env, spec, svg) {
  const kit = await artKit(env), key = (await sha(JSON.stringify([kit.D.ART_V, spec]))).slice(0, 24), R2 = env.CLIPVIDS;
  if (R2 ? await R2.head('art/' + key + '.png') : await env.LOGOS.get('art:' + key, 'arrayBuffer')) return artUrl(key);
  const png = kit.png(await svg(kit));
  if (R2) await R2.put('art/' + key + '.png', png, { httpMetadata: { contentType: 'image/png' } }); else await env.LOGOS.put('art:' + key, png.slice().buffer, { expirationTtl: 180 * 86400 });
  return artUrl(key);
}
// One club's card: { url, color, say }. `c.look` wins over the saved one (the /card preview).
async function clubCard(env, c, idx) {
  const kit = await artKit(env), p = await clubSpec(env, kit, c, idx), spec = Object.assign({ t: 'club' }, p.spec, { farm: c.farm ? 1 : 0, pose: c.pose === 'windup' ? 'windup' : 'swing' });
  const url = await artSave(env, spec, async (k) => k.D.clubSvg(Object.assign({}, spec, { logo: await clubLogo(env, spec), man: k.men[spec.pose] })));
  return { url, color: p.color, say: p.say, look: spec.look, stk: spec.stk };
}
const clubLogo = async (env, spec) => { const buf = spec.lg ? await env.LOGOS.get('img:' + spec.id, 'arrayBuffer') : null; return buf ? pngUri(new Uint8Array(buf)) : ''; };
// What a club looks like and says right now. Its record and medals come from the brackets.
async function clubSpec(env, kit, c, idx, small) {
  const id = String(c.id || '').replace(/\D/g, '').slice(0, 12), rec = await ccGet(env, 'cc:' + id), uid = String(c.did || '').replace(/\D/g, '');
  // 🎨 A club's own look goes first, then its owner's (My Look). A look saved on the website by email (by 'e…') counts until the
  // club's Discord owner has saved one. Words only ever come from the Discord owner.
  const mine = rec && rec.by && rec.by === uid ? rec : null, me1 = uid ? await ccGet(env, 'cc:o:' + uid) : null, web = !mine && !me1 && rec && /^e/.test(String(rec.by)) ? rec : null, pick = mine || web;
  const own1 = me1 || (web ? await ccGet(env, 'cc:o:' + web.by) : null), look = kit.D.lookOf((pick && pick.look) || (own1 && own1.look), id || 0), stk = pick && pick.stk != null ? pick.stk : own1 && own1.stk;
  const spec = { id, club: String(c.club || '').slice(0, 60), owner: String(c.owner || '').slice(0, 40), look, lg: (idx && idx[id]) || 0 };
  if (small) { spec.seed = Number(c.seed) || 0; spec.st = c.st === '' || c.st == null ? '' : String(c.st).slice(0, 4); }
  else { spec.stk = kit.D.STICKERS[stk] ? stk : ''; const tg = own1 && own1.clan ? (((await looksMap(env)).clubs || {})[id] || {}).c : null; if (tg) spec.tag = { t: tg[1], a: tg[2], b: tg[3] }; const rec = clubRec(await tourneyRecs(env), id, c.now); if (rec) spec.rec = rec; if (c.tour) spec.tour = 1; }
  const u = uid && !(await env.LOGOS.get('cc:block:' + uid)) ? await ccGet(env, 'cc:u:' + uid) : null, w = Object.assign({}, u && u.w, u && mine && mine.w);   // a club's own words (tournament team cards) go ahead of its owner's
  return { spec, color: parseInt(kit.D.themeOf(look).edge.slice(1), 16), say: w[c.when] || w.cry || '', own: !!w[c.when] };
}
// 🏆 One tournament picture. Clubs keep their own look and logo in every one of them.
async function tourneyPic(env, p, idx) {
  const kit = await artKit(env), str = (x, n) => String(x == null ? '' : x).slice(0, n || 80), k = p.k;
  if (k === 'club') { const c = await clubCard(env, (p.clubs || [])[0] || {}, idx); return { url: c.url, color: c.color, clubs: [{ color: c.color, say: c.say }] }; }
  const pack = async (list, n, small) => { const out = []; for (const c of (Array.isArray(list) ? list : []).slice(0, n)) out.push(await clubSpec(env, kit, c, idx, small)); return out; };
  const withLogos = (specs) => Promise.all(specs.map(async (x) => Object.assign({}, x, { logo: await clubLogo(env, x) })));
  let spec, got = [], svg;
  if (k === 'board') {
    got = await pack(p.clubs, 2, true); if (got.length !== 2) throw new Error('a board needs two clubs');
    const rows = got.map((g, i) => Object.assign({}, g.spec, { cells: (Array.isArray(p.clubs[i].cells) ? p.clubs[i].cells : []).slice(0, 3).map((v) => (v === '' || v == null ? '' : str(v, 3))) }));
    spec = { br: str(p.br, 1), title: str(p.title), chip: str(p.chip, 24), tone: str(p.tone, 5), cols: (p.cols || []).slice(0, 3).map((x) => str(x, 40)), rows, foot: str(p.foot, 120), ids: (Array.isArray(p.ids) ? p.ids : []).slice(0, 4).map((x) => str(x, 12)), win: p.win === 0 || p.win === 1 ? p.win : -1 };
    svg = async () => kit.D.boardSvg(Object.assign({}, spec, { rows: await withLogos(rows) }));
  } else if (k === 'golf') {   // ⛳ a Scramble match: two teams of two on the same scoreboard
    const rows = []; for (const t of (p.teams || []).slice(0, 2)) { const g = await pack(t.clubs, 2, true); if (!g.length) break; got.push(...g); rows.push({ seed: Number(t.seed) || 0, cells: (Array.isArray(t.cells) ? t.cells : []).slice(0, 3).map((v) => (v === '' || v == null ? '' : str(v, 3))), clubs: g.map((x) => x.spec) }); }
    if (rows.length !== 2) throw new Error('a board needs two teams');
    spec = { br: str(p.br, 1), title: str(p.title), chip: str(p.chip, 24), tone: str(p.tone, 5), cols: (p.cols || []).slice(0, 3).map((x) => str(x, 40)), rows, foot: str(p.foot, 120), ids: (Array.isArray(p.ids) ? p.ids : []).slice(0, 4).map((x) => str(x, 12)), win: p.win === 0 || p.win === 1 ? p.win : -1 };
    svg = async () => kit.D.boardSvg(Object.assign({}, spec, { rows: await Promise.all(rows.map(async (r) => Object.assign({}, r, { clubs: await withLogos(r.clubs) }))) }));
  } else if (k === 'news') return { url: await newsPic(env, p.v || {}), clubs: [] };
  else if (k === 'field') {
    got = await pack(p.clubs, 64, true); spec = { title: str(p.title, 24), sub: str(p.sub), clubs: got.map((g) => g.spec) };
    svg = async () => kit.D.fieldSvg(Object.assign({}, spec, { clubs: await withLogos(spec.clubs) }));
  } else if (k === 'teams') {
    const teams = []; for (const t of (p.teams || []).slice(0, 24)) teams.push({ seed: Number(t.seed) || 0, clubs: (await pack(t.clubs, 2, true)).map((g) => g.spec) });
    spec = { title: str(p.title, 24), sub: str(p.sub), teams };
    svg = async () => kit.D.teamsSvg(Object.assign({}, spec, { teams: await Promise.all(teams.map(async (t) => Object.assign({}, t, { clubs: await withLogos(t.clubs) }))) }));
  } else if (k === 'champ') {
    got = await pack(p.clubs, 2); if (!got.length) throw new Error('no champion'); spec = { name: str(p.name), foot: str(p.foot, 120), clubs: got.map((g) => g.spec) };
    svg = async () => kit.D.champSvg(Object.assign({}, spec, { clubs: (await withLogos(spec.clubs)).map((c) => Object.assign(c, { man: kit.men.swing })) }));
  } else if (k === 'zone') {   // 🪜 one zone of the Hill's ladder
    const zone = async (q) => { const g0 = await pack(q.clubs, 16, true); if (!got.length) got = g0;
      const rows = g0.map((g, i) => { const c = q.clubs[i], r = Object.assign({}, g.spec, { rank: str(c.rank, 3), wl: str(c.wl, 9), tag: str(c.tag, 40) }); delete r.seed; delete r.st; return r; });
      return { z: str(q.z, 6), title: str(q.title, 30), sub: str(q.sub, 60), farm: q.farm ? 1 : 0, tags: (Array.isArray(q.tags) ? q.tags : []).slice(0, 3).map((x) => str(x, 24)), rows }; };
    const full = async (z) => Object.assign({}, z, { rows: await withLogos(z.rows), man: kit.men.windup });
    spec = await zone(p); if (p.under && typeof p.under === 'object') spec.under = await zone(p.under);   // the Ace, with whoever can charge underneath
    svg = async () => (spec.under ? kit.D.zonesSvg([await full(spec), await full(spec.under)]) : kit.D.zoneSvg(await full(spec)));
  } else if (k === 'result') {   // ⚾ one Hill game, all in one picture: a result, a game that was just found, or a new charge. Each club's own words come along.
    got = await pack(p.clubs, 2, true); if (got.length !== 2) throw new Error('a result needs two clubs');
    const rows = got.map((g, i) => { const c = p.clubs[i], r = Object.assign({}, g.spec, { rank: str(c.rank, 4), score: str(c.score, 3), pay: str(c.pay, 10), odds: str(c.odds, 7), say: g.say }); delete r.seed; return r; });
    spec = { gold: p.gold || p.big === 'gold' || p.big === 'fire' ? 1 : 0, title: str(p.title, 30), right: str(p.right, 24), chip: str(p.chip, 16), farm: p.farm ? 1 : 0, head: str(p.head, 60), note: str(p.note, 110), win: p.win === 0 ? 0 : -1, rows,
      props: (Array.isArray(p.props) ? p.props : []).slice(0, 6).map((x) => ({ n: str(x && x.n, 40), k: str(x && x.k, 30), o: str(x && x.o, 7) })) };
    svg = async () => kit.D.resultSvg(Object.assign({}, spec, { rows: await withLogos(rows) }));
  } else if (k === 'strip') { spec = { big: str(p.big, 24), small: str(p.small) }; svg = () => kit.D.stripSvg(Object.assign({}, spec, { man: kit.men.sprint })); }
  else throw new Error('no such picture');
  return { url: await artSave(env, Object.assign({ t: k }, spec), svg), clubs: got.map((g) => ({ color: g.color, say: g.say, own: g.own })) };
}
// 🎰 One Sportsbook picture: the day's odds board, a ticket or a receipt.
// The Ace at midnight picks come with their club ({ id, club, owner, did }): it is drawn as a mini owner card, in the look its owner picked.
async function bookPic(env, kind, v0, idx) {
  const B = await import('./art/book.mjs'), kit = await artKit(env), isClub = (c) => !!(c && typeof c === 'object' && c.id);
  const swap = async (v, f) => {   // runs f on every club in the picture
    const o = Object.assign({}, v); if (isClub(o.card)) o.card = await f(o.card); else delete o.card;
    if (kind === 'odds' && Array.isArray(o.ace)) o.ace = await Promise.all(o.ace.slice(0, 6).filter(Array.isArray).map(async (r) => (isClub(r[3]) ? Object.assign(r.slice(), { 3: await f(r[3]) }) : r)));
    return o;
  };
  const v = await swap(v0, async (c) => { const { spec } = await clubSpec(env, kit, c, idx, true); delete spec.seed; delete spec.st; return spec; });
  return artSave(env, { t: 'book-' + kind, v }, async (k) => {
    const p = await swap(v, async (c) => Object.assign({}, c, { logo: await clubLogo(env, c) }));
    return kind === 'odds' ? B.oddsSvg(p) : kind === 'receipt' ? B.receiptSvg(p) : B.ticketSvg(Object.assign(p, { man: k.men[B.manFor(p.kind)] }));
  });
}
// 📰 One picture of Hill news: a result, the Prop of the Hour, the day's twist, the nightly wrap, the awards.
async function newsPic(env, v) {
  const N = await import('./art/news.mjs');
  return artSave(env, { t: 'news', v }, (k) => N.newsSvg(Object.assign({}, v, { man: k.men[N.newsMan(v.kind)] })));
}
const ART_TEST = { ticket: { kind: 'long', no: 'Ticket 0', who: 'Home Nine', pick: 'This is a test picture', odds: '+1000', stake: '₵100', win: '₵1,000' },
   match: { ch: 'Home Nine', df: 'Road Nine', rch: '#2', rdf: '#1', sch: 9, sdf: 9, need: 2, why: 'This is a test picture', farm: 0, line: ['−110', '−110'], props: ['One', 'Two', 'Three', 'Four'].map((n) => ({ n, k: 'Homers', o: '+250' })) },
  clubs: [{ id: '0', club: 'Test Club', owner: 'Home Nine', pose: 'swing', when: 'charge' }, { id: '0', club: 'Farm Test', owner: 'Road Nine', farm: true, pose: 'windup', when: 'defend' }] };
async function artRoute(req, env, ctx, url) {
  const m = /^\/art\/([0-9a-f]{24})\.png$/.exec(url.pathname);
  if (req.method === 'GET' && m) {
    const cache = typeof caches !== 'undefined' ? caches.default : null, hit = cache && (await cache.match(req)); if (hit) return hit;
    const o = env.CLIPVIDS ? await env.CLIPVIDS.get('art/' + m[1] + '.png') : null, buf = o ? await o.arrayBuffer() : env.LOGOS ? await env.LOGOS.get('art:' + m[1], 'arrayBuffer') : null;
    if (!buf) return new Response('no picture', { status: 404 });
    const res = new Response(buf, { headers: { ...LOGO_CORS, ...NOSNIFF, 'content-type': 'image/png', 'cache-control': 'public, max-age=31536000, immutable' } });
    if (cache) ctx.waitUntil(cache.put(req, res.clone()));
    return res;
  }
  const test = req.method === 'GET' && url.pathname === '/art/test';   // a health check anyone can open: one fixed sample, drawn once per ART_V
  if (!test && (req.method !== 'POST' || url.pathname !== '/art')) return new Response('not found', { status: 404 });
  const o = test ? ART_TEST : await req.json().catch(() => ({})), out = (x, status = 200) => new Response(JSON.stringify(x), { status, headers: { 'content-type': 'application/json' } });
  if (!test && (!o.secret || !env.SHARED_SECRET || o.secret !== env.SHARED_SECRET)) return out({ ok: false, error: 'not allowed' }, 403);
  if (!env.LOGOS) return out({ ok: false, error: 'no storage' }, 503);
  const t0 = Date.now();
  try {
    const book = test ? 'ticket' : ['odds', 'ticket', 'receipt'].find((k) => o[k] && typeof o[k] === 'object'), idx = (await ccGet(env, 'index')) || {}, bookUrl = book ? await bookPic(env, book, o[book], idx) : undefined;
    if (book && !test) return out({ ok: true, ms: Date.now() - t0, url: bookUrl });
    if (o.news && typeof o.news === 'object') return out({ ok: true, ms: Date.now() - t0, url: await newsPic(env, o.news) });
    const clubs = [];
    if (Array.isArray(o.pics)) { const pics = []; for (const p of o.pics.slice(0, 6)) pics.push(await tourneyPic(env, p || {}, idx)); return out({ ok: true, ms: Date.now() - t0, pics }); }
    for (const c of (Array.isArray(o.clubs) ? o.clubs : []).slice(0, 2)) clubs.push(await clubCard(env, c, idx));
    const M = o.match && typeof o.match === 'object' ? o.match : null;
    const match = M ? await artSave(env, { t: 'match', m: M }, (k) => k.D.matchSvg(Object.assign({}, M, { man: k.men.swing }))) : '';
    return out({ ok: true, ms: Date.now() - t0, match, clubs, book: bookUrl });
  } catch (e) { console.log('art failed', String((e && e.stack) || e)); return out({ ok: false, error: String((e && e.message) || e).slice(0, 200) }, 500); }
}

// ── 🎨 My Look (Slip, Dec 22) ─────────────────────────────────────────────────────────────────────────────────
// "Give users a dashboard to control their card colors and look across places. Consistent owner name look and team name look."
// "Include adding clan tags for clan members that wanna rep. Free and encourages clan joining"
//   GET  /looks → { at, themes: { <look>: [a, b, board, words, edge, pattern, shine, rainbow] }, clubs: { <club ID>: { o: owner's look, t: team's look, s: sticker, c: [clan slug, tag, color, color] } } }
//   POST /looks { do: 'me' | 'save' | 'buy', email, k, … }   signed in with the SB Alerts email code (key checked here, see pushKeyKey)
// Same store as /card (LOGOS): cc:o:<who> { look, stk, clan: { slug, eh | mt }, clubs: [IDs], at } = the owner's look on all their clubs;
// cc:<club> { by, look?, stk?, w? } = one club's own. <who> = the Discord ID the Hill has for that email (so /card and the page are one
// and the same), else 'e' + a fingerprint of the email. Clubs typed into SB Alerts aren't proof of owning them: a club that is a Hill
// player's, or already someone else's card, is left alone, and its Discord owner's /card always wins over an email.
// The public list is kept whole in cc:map: patched on every save, and rebuilt from the records every 10 minutes (that also drops
// the tag of anyone who left their clan).
const LOOKS_MS = 10 * 60000, LOOK_CLUBS = 25;
let LOOKS_MEM = null;
async function looksMap(env, ctx) {
  if (!LOOKS_MEM || Date.now() - LOOKS_MEM.at > 60000) LOOKS_MEM = { at: Date.now(), d: (await ccGet(env, 'cc:map')) || { at: 0, themes: {}, clubs: {} } };
  if (Date.now() - LOOKS_MEM.d.at > LOOKS_MS) { const go = looksBuild(env).catch((e) => console.log('looks', String(e))); if (ctx) ctx.waitUntil(go); else await go; }
  return LOOKS_MEM.d;
}
// Reads every record and writes the public list. `fresh` = records saved a moment ago (KV can still answer with the old copy).
async function looksBuild(env, fresh) {
  const kv = env.LOGOS; if (!kv || !kv.list) return null;
  const D = await import('./art/draw.mjs'), rec = {}; let cursor;
  do {
    const L = await kv.list({ prefix: 'cc:', cursor }), names = L.keys.map((k) => k.name).filter((n) => /^cc:(\d+|o:\w+)$/.test(n));
    for (let i = 0; i < names.length; i += 40) await Promise.all(names.slice(i, i + 40).map(async (n) => { const r = await ccGet(env, n); if (r) rec[n] = r; }));
    cursor = L.list_complete ? null : L.cursor;
  } while (cursor);
  Object.assign(rec, fresh || {});
  const clubs = {}, themes = {}, tags = {}, idx = Object.keys(rec).some((n) => rec[n].clan) ? await clanIndex(env) : {};
  const tagOf = async (o) => {
    const c = o.clan, hit = c && idx[c.slug]; if (!hit || hit.status !== 'open') return null;
    if (!tags[c.slug]) tags[c.slug] = getClan(env, c.slug);
    const full = await tags[c.slug]; return full && looksMember(full, c) ? [hit.slug, hit.tag, hit.c1, hit.c2] : null;
  };
  const theme = (k) => { const t = k && D.themeOf(k); if (t && !themes[k]) themes[k] = [t.a, t.b, t.pn, t.lit, t.edge, t.tex, t.shine ? 1 : 0, t.rainbow ? 1 : 0]; return t ? k : ''; };
  const owners = Object.keys(rec).filter((n) => /^cc:o:/.test(n)).sort((a, b) => (/^cc:o:e/.test(a) ? 0 : 1) - (/^cc:o:e/.test(b) ? 0 : 1));   // Discord owners last: they win
  for (const n of owners) {
    const who = n.slice(5), o = rec[n], c = await tagOf(o), look = theme(o.look);
    (o.clubs || []).forEach((id) => { const r = rec['cc:' + id]; if (r && r.by && r.by !== who) return; const e = {}; if (look) { e.o = look; e.t = look; } if (D.STICKERS[o.stk]) e.s = o.stk; if (c) e.c = c; clubs[id] = e; });
  }
  Object.keys(rec).forEach((n) => {
    const m = /^cc:(\d+)$/.exec(n), r = rec[n]; if (!m || !r.by) return;
    const e = clubs[m[1]] = clubs[m[1]] || {}, t = theme(r.look); if (t) { e.t = t; if (!e.o) e.o = t; }
    if (r.stk != null) { if (D.STICKERS[r.stk]) e.s = r.stk; else delete e.s; }
  });
  Object.keys(clubs).forEach((id) => { if (!Object.keys(clubs[id]).length) delete clubs[id]; });
  const d = { at: Date.now(), themes, clubs };
  await kv.put('cc:map', JSON.stringify(d)); LOOKS_MEM = { at: Date.now(), d }; return d;
}
const looksMember = (clan, c) => (clan.members || []).find((m) => (c.eh && m.eh === c.eh) || (c.mt && m.mt === c.mt)) || null;
// Which clan is this? By the email on their clan spot, else by the Club Kit's member link this browser has kept for My Clan.
async function looksClan(env, eh, kit) {
  const by = async (slug, c) => { const f = slug && (await getClan(env, slug)), m = f && f.status === 'open' ? looksMember(f, c) : null; return m ? { slug: f.slug, tag: f.tag, name: f.name, c1: f.c1, c2: f.c2, me: m.name, key: Object.assign({ slug: f.slug }, c) } : null; };
  return (await by((await clanEmMap(env))[eh], { eh })) || (kit && kit.s && kit.t ? await by(clanSlug(String(kit.s)), { mt: await sha(String(kit.t)) }) : null);
}
async function looksRoute(req, env, ctx) {
  const H = { ...LOGO_CORS, 'content-type': 'application/json' };
  const out = (o, status = 200, extra) => new Response(JSON.stringify(o), { status, headers: Object.assign({}, H, extra || {}) });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: LOGO_CORS });
  if (!env.LOGOS) return out({ ok: false, error: 'Card storage isn\'t connected to the bot yet.' }, 503);
  if (req.method === 'GET') return out(await looksMap(env, ctx), 200, { 'cache-control': 'public, max-age=60' });
  if (req.method !== 'POST') return out({ ok: false, error: 'GET or POST only.' }, 405);
  const b = (await req.json().catch(() => null)) || {}, email = String(b.email || '').trim().toLowerCase().slice(0, 160), kv = env.LOGOS;
  if (!(await clanLimit(env, req, 'looks', 120))) return out({ ok: false, error: 'Too many changes from here. Wait an hour.' }, 429);
  if (!env.SHARED_SECRET || !email || String(b.k || '') !== (await pushKeyKey(email, env))) return out({ ok: false, signin: true, error: 'Sign in again.' }, 403);
  const D = await import('./art/draw.mjs'), eh = await clanEh(email), sk = 'cc:web:' + eh.slice(0, 24), doing = String(b.do || 'me');
  const stkOf = (S, o, recs) => (o ? o.stk || '' : (S.clubs.map((c) => recs[c.id]).find((x) => x && x.by === S.who && x.stk) || {}).stk || '');   // first time here: the sticker they picked with /card
  const show = async (S, o, recs) => ({ ok: true, name: S.name, discord: S.hill ? 1 : 0, clubs: S.clubs, busy: S.busy, own: S.own, bank: S.bank, price: S.price, shop: S.shop, clan: S.clan && { slug: S.clan.slug, tag: S.clan.tag, name: S.clan.name, c1: S.clan.c1, c2: S.clan.c2 },
    look: (o && o.look) || '', stk: stkOf(S, o, recs), rep: o && o.clan && S.clan && o.clan.slug === S.clan.slug ? 1 : 0, teams: S.clubs.reduce((t, c) => { const r = recs[c.id]; if (r && r.by === S.who && D.themeOf(r.look)) t[c.id] = r.look; return t; }, {}) });
  const teamRecs = async (S) => { const r = {}; await Promise.all(S.clubs.map(async (c) => { r[c.id] = await ccGet(env, 'cc:' + c.id); })); return r; };
  // Who they are and what they have (asks both scripts, so it's kept for an hour and a save doesn't wait for them)
  const load = async (buy) => {
    const me = await call(env, 'tourney', { do: 'me', city: 'alerts:', email, k: String(b.k), via: 'web' }); if (!me || !me.ok) return { error: (me && me.error) || 'SmallBall.club didn\'t answer. Try again in a minute.' };
    const typed = (me.clubs || []).map((x) => String(x).replace(/\D/g, '')).filter(Boolean).slice(0, LOOK_CLUBS);
    const h = await call(env, 'hill', Object.assign({ via: 'alerts', action: 'cardme', email, tc: typed, no_reply: true }, buy ? { action: 'cardbuy', key: buy.key, kind: buy.kind, name: buy.name } : {})), hd = h && h.data && Array.isArray(h.data.cards) ? h.data : null;
    if (!hd) return { error: String((h && h.content) || 'The Hill didn\'t answer. Try again in a minute.').replace(/^❌\s*/, '') };   // without its list we can't tell whose club is whose
    const did = /^\d{15,21}$/.test(String(hd.did || '')) ? String(hd.did) : '', who = did || 'e' + eh.slice(0, 20), clubs = hd.cards.map((c) => ({ id: String(c.id), n: c.club || '', farm: c.farm ? 1 : 0, hill: c.farm ? 0 : 1 })), busy = [];
    if (did) { const t = await call(env, 'tourney', { action: 'cardclubs', user: { id: did }, no_reply: true }); ((t && t.data && t.data.cards) || []).forEach((c) => { if (!clubs.some((x) => x.id === String(c.id)) && (hd.taken || []).map(String).indexOf(String(c.id)) < 0) clubs.push({ id: String(c.id), n: c.club || '', tour: 1 }); }); }
    for (const id of typed) {
      if (clubs.some((x) => x.id === id)) continue;
      const r = await ccGet(env, 'cc:' + id);
      if ((hd.taken || []).map(String).indexOf(id) >= 0 || (r && r.by && r.by !== who && r.by !== 'e' + eh.slice(0, 20))) busy.push(id); else clubs.push({ id, n: '' });
    }
    const clan = await looksClan(env, eh, b.clan);
    const S = { who, hill: !!hd.cards.length, name: (hd.cards[0] || {}).owner || (clan && clan.me) || '', clubs: clubs.slice(0, LOOK_CLUBS), busy, own: hd.own || [], bank: Number(hd.bank) || 0, price: hd.price || {}, shop: !!(hd.shop && did), clan };
    await kv.put(sk, JSON.stringify(S), { expirationTtl: 3600 }); return Object.assign({ said: h.content }, S);
  };
  if (doing === 'me') { const S = await load(); if (S.error) return out({ ok: false, error: S.error }); return out(await show(S, await ccGet(env, 'cc:o:' + S.who), await teamRecs(S))); }
  if (doing === 'buy') {
    const it = ccStock({ D })[String(b.key || '')]; if (!it || it.kind === 'line') return out({ ok: false, error: 'That isn\'t for sale here.' }, 400);
    const S = await load({ key: String(b.key), kind: it.kind, name: it.name }); if (S.error) return out({ ok: false, error: S.error });
    return out(Object.assign(await show(S, await ccGet(env, 'cc:o:' + S.who), await teamRecs(S)), { ok: S.own.indexOf(String(b.key)) >= 0, content: S.said }));
  }
  if (doing !== 'save') return out({ ok: false, error: 'Unknown step.' }, 400);
  const S = (await ccGet(env, sk)) || (await load()); if (S.error) return out({ ok: false, error: S.error });
  const may = (l) => { const L = Object.hasOwn(D.LOOKS, l) && D.LOOKS[l]; return L ? !L.buy || S.own.indexOf('look:' + l) >= 0 : !!D.ownLook(l); };
  const look = String(b.look || ''), stk = String(b.stk || ''); if (look && !may(look)) return out({ ok: false, error: 'You don\'t own that look yet.' }, 400);
  if (stk && !(D.STICKERS[stk] && S.own.indexOf('stk:' + stk) >= 0)) return out({ ok: false, error: 'You don\'t own that sticker yet.' }, 400);
  let clan = null; if (b.rep) { clan = await looksClan(env, eh, b.clan); if (!clan) return out({ ok: false, error: 'You\'re not on a clan\'s roster yet, so there\'s no tag to wear.' }, 400); }
  const recs = await teamRecs(S), newStk = stk !== stkOf(S, await ccGet(env, 'cc:o:' + S.who), recs), fresh = {}, puts = [], T = b.teams && typeof b.teams === 'object' ? b.teams : {};
  for (const c of S.clubs) {
    const r = recs[c.id], ours = r && r.by && (r.by === S.who || r.by === 'e' + eh.slice(0, 20)); if (r && r.by && !ours && /^e/.test(S.who)) continue;   // taken since
    const next = Object.assign({}, ours ? r : {}, { by: S.who }), t = String(T[c.id] || ''); if (t && !may(t)) return out({ ok: false, error: 'You don\'t own that look yet.' }, 400);
    if (t) next.look = t; else delete next.look; if (newStk) delete next.stk;   // a sticker picked here goes on every team; one picked for a single team with /card stays until then
    recs[c.id] = next; if (JSON.stringify(next) !== JSON.stringify(r)) { fresh['cc:' + c.id] = next; puts.push(kv.put('cc:' + c.id, JSON.stringify(next))); }
  }
  const o = { look, stk, clubs: S.clubs.map((c) => c.id).filter((id) => recs[id] && recs[id].by === S.who), at: Date.now() }; if (clan) o.clan = clan.key; S.clan = clan || S.clan;
  fresh['cc:o:' + S.who] = o; puts.push(kv.put('cc:o:' + S.who, JSON.stringify(o)));
  if (/^\d/.test(S.who)) { const ek = 'cc:o:e' + eh.slice(0, 20); if (await kv.get(ek)) { puts.push(kv.delete(ek)); fresh[ek] = {}; } }   // they joined the Hill since: one record per owner
  await Promise.all(puts); const map = await looksBuild(env, fresh);
  const mine = {}; o.clubs.forEach((id) => { if (map && map.clubs[id]) mine[id] = map.clubs[id]; });
  return out(Object.assign(await show(S, o, recs), { map: { themes: (map && map.themes) || {}, clubs: mine } }));
}

// /card: the private editor. Shows one of your Hill, Farm or tournament clubs, menus for its look and sticker, your words and the upgrades.
async function cardPatch(base, data) {
  await fetch(`${API}/webhooks/${base.app_id}/${base.token}/messages/@original`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ content: '', embeds: [], components: [], allowed_mentions: { parse: [] } }, data)) });
}
// Your cards: tournament teams (Tournament Central's list: whoever first signed the team up) and Hill or Farm clubs. The Hill is
// told the tournament teams, so it can leave out one that's another Hill player's club, and so an owner who isn't on the
// Hill can spend the tournament winnings it's holding for them. Answers { cards: [{ id, club, owner, farm, tour }], own: [keys], bank, price: { line, sticker, look }, shop }
async function ccAsk(env, base, extra) {
  const t = await call(env, 'tourney', Object.assign({}, base, { action: 'cardclubs', no_reply: true })), tc = (t && t.data && t.data.cards) || [];
  const r = await call(env, 'hill', Object.assign({}, base, { action: 'cardclubs', no_reply: true, tc: tc.map((x) => String(x.id)) }, extra || {})), hill = r && r.data && r.data.cards ? r.data : null;
  const me = hill || (tc.length && !(r && r.content) ? { cards: [], own: [], shop: false } : null);   // the Hill is down: looks and words still work
  if (me) { const skip = new Set(me.cards.map((x) => String(x.id)).concat((me.taken || []).map(String))); me.cards = me.cards.concat(tc.filter((x) => !skip.has(String(x.id))).map((x) => Object.assign({}, x, { tour: 1 }))).slice(0, 25); }
  if (me && me.cards.length) await env.LOGOS.put('cc:own:' + base.user.id, JSON.stringify(me), { expirationTtl: 3600 });
  return { me, content: r && r.content };
}
async function cardCommand(env, base) {
  if (!env.LOGOS) return cardPatch(base, { content: 'Club cards aren\'t set up on the bot yet.' });
  const { me, content } = await ccAsk(env, base);
  if (!me || !me.cards.length) return cardPatch(base, { content: me ? '🃏 You don\'t have a card yet. Sign a team up for a tournament, or join the Hill, and it gets one.' : content || '❌ The Hill didn\'t answer. Try `/card` again in a minute.' });
  return cardShow(env, base, me, me.cards[0].id);
}
// Everything for sale: key → { name, price kind }. look:<k> and stk:<k> come from the drawing kit, line:<k> from CC_WHEN.
function ccStock(kit) {
  const out = {};
  Object.keys(CC_WHEN).filter((q) => q !== 'cry').forEach((q) => { out['line:' + q] = { name: CC_WHEN[q] + ' line', kind: 'line' }; });
  Object.keys(kit.D.STICKERS).forEach((q) => { out['stk:' + q] = { name: '🏷️ ' + kit.D.STICKERS[q] + ' sticker', kind: 'sticker' }; });
  Object.keys(kit.D.LOOKS).filter((q) => kit.D.LOOKS[q].buy).forEach((q) => { out['look:' + q] = { name: kit.D.LOOKS[q].name + ' look', kind: 'look' }; });
  return out;
}
const ccBucks = (n) => '₵' + (Number(n) || 0).toLocaleString('en-US');
const ccHas = (me, k) => (me.own || []).indexOf(k) >= 0;
const ccMenu = (custom_id, placeholder, options) => ({ type: 1, components: [{ type: 3, custom_id, placeholder, options: options.slice(0, 25) }] });
async function cardShow(env, base, me, club, note) {
  const c = me.cards.find((x) => String(x.id) === String(club)); if (!c) return cardPatch(base, { content: 'Type `/card` again: that club isn\'t on your list.' });
  try {
    const kit = await artKit(env), idx = (await ccGet(env, 'index')) || {}, uid = String(base.user.id), D = kit.D;
    const k = await clubCard(env, Object.assign({}, c, { did: uid }), idx), w = ((await ccGet(env, 'cc:u:' + uid)) || {}).w || {};
    const pend = await ccGet(env, 'cc:pend:' + uid), blocked = await env.LOGOS.get('cc:block:' + uid);
    const lines = Object.keys(CC_WHEN).filter((q) => q === 'cry' || ccHas(me, 'line:' + q)).map((q) => '**' + CC_WHEN[q] + ':** ' + (w[q] ? '“' + w[q] + '”' : '*nothing yet*'));
    const state = blocked ? '\n\n🚫 The mods turned off your own words. Your look still works.' : pend ? '\n\n⏳ Your new words are waiting for a mod to approve them.' : '';
    const comps = [];
    if (me.cards.length > 1) comps.push(ccMenu('cc_club', 'Another club…', me.cards.map((x) => ({ label: cut40((x.tour ? '🏆 ' : x.farm ? '🌱 ' : '⛰️ ') + x.club + ' · ' + x.id), value: String(x.id), default: x === c }))));
    comps.push(ccMenu('cc_pick:' + c.id, '🎨 Pick a look…', Object.keys(D.LOOKS).filter((q) => !D.LOOKS[q].buy || ccHas(me, 'look:' + q)).map((q) => ({ label: D.LOOKS[q].name, value: q, default: q === k.look })).concat(D.ownLook(k.look) ? [{ label: '🎨 My own colors', value: k.look, default: true }] : [])));
    const stk = Object.keys(D.STICKERS).filter((q) => ccHas(me, 'stk:' + q));
    if (stk.length) comps.push(ccMenu('cc_stk:' + c.id, '🏷️ Sticker…', [{ label: 'No sticker', value: '-', default: !k.stk }].concat(stk.map((q) => ({ label: D.STICKERS[q], value: q, default: q === k.stk })))));
    const btns = blocked ? [] : [{ type: 2, style: 1, label: 'Change my words', emoji: { name: '📣' }, custom_id: 'cc_words:' + c.id }];
    if (me.shop) btns.push({ type: 2, style: 3, label: 'Upgrades', emoji: { name: '🛒' }, custom_id: 'cc_shop:' + c.id });
    btns.push({ type: 2, style: 5, label: 'My Look: any colors, clan tag', emoji: { name: '🎨' }, url: 'https://smallball.club/look/' });
    comps.push({ type: 1, components: btns });
    await cardPatch(base, { content: note || '', embeds: [{ title: '🃏 Your club card', color: k.color, image: { url: k.url },
      description: lines.join('\n') + state + (idx[c.id] ? '' : '\n\n🖼 No logo yet: set one in the Club Kit and tap **Share with everyone**.'), footer: { text: 'It shows in posts about this club. Your words go with all your clubs. Medals are won in tournaments.' } }], components: comps });
  } catch (e) { console.log('card failed', String((e && e.stack) || e)); await cardPatch(base, { content: '❌ Couldn\'t draw your card just now. Try `/card` again in a minute.' }); }
}
async function cardShop(env, base, me, club, pick) {
  const kit = await artKit(env), stock = ccStock(kit), price = (k) => Number((me.price || {})[stock[k].kind]) || 0, back = { type: 2, style: 2, label: 'Back to my card', custom_id: 'cc_back:' + club };
  if (pick && stock[pick] && !ccHas(me, pick)) return cardPatch(base, { content: '🛒 **' + stock[pick].name + '** for **' + ccBucks(price(pick)) + '**? You have ' + ccBucks(me.bank) + '. It\'s yours for good, on all your clubs.', components: [{ type: 1, components: [{ type: 2, style: 3, label: 'Buy it', custom_id: 'cc_buy:' + club + ':' + pick }, back] }] });
  const left = Object.keys(stock).filter((k) => !ccHas(me, k));
  if (!left.length) return cardPatch(base, { content: '🏆 You own every card upgrade.', components: [{ type: 1, components: [back] }] });
  return cardPatch(base, { content: '🛒 **Card upgrades** · you have **' + ccBucks(me.bank) + '**\nExtra lines take over from your battle cry at the right moment. Everything you buy is yours for good.', components: [
    ccMenu('cc_want:' + club, 'Pick an upgrade…', left.map((k) => ({ label: cut40(stock[k].name + ' · ' + ccBucks(price(k))), value: k }))), { type: 1, components: [back] }] });
}
// 🚧 The automatic check on anything an owner types, before a mod ever sees it (Slip, Dec 22: "Put some guardrails on what they can
// type for a battle cry initially before it even gets to me"). Returns { t } (the clean line) or { why }.
// The blocked words are stored scrambled (base64) only so this public file doesn't print them. ANY = blocked inside any word,
// WORD = blocked as a whole word (so "class" and "Scunthorpe" are fine). Mild words like "damn" still go to a mod.
const CC_ANY = atob('ZnVjayBmdWsgc2hpdCBuaWdnIGZhZ2dvdCB3aG9yZSBiaXRjaCBhc3Nob2xlIHJhcGlzdCBwdXNzeSBkaWxkbyBwb3JuIHdhbmsgaml6eiBibG93am9iIGhhbmRqb2IgaGl0bGVyIG5hemkga2lrZSB3ZXRiYWNrIGNoaW5rIHRyYW5ueSByZXRhcmQgcGVkb3BoIG1vdGhlcmYgY29ja3N1Y2sgZGlja2hlYWQgcGVuaXMgdmFnaW5h').split(' '), CC_WORD = new Set(atob('YXNzIGFyc2UgZmFnIGR5a2UgY29vbiBzcGljIGdvb2sgcGFraSB0aXQgdGl0dGllcyBib29iIGN1bSBjb2NrIGRpY2sgc2x1dCByYXBlIHJhcGVkIHJhcGluZyBzZXggc2V4eSBudWRlIGFuYWwgYW51cyBra2sga3lzIGhlaWwgamloYWQgaXNpcyBuaWdnYSBuaWdhIG5pZ2dlciBuaWdlciBwZWRvIG1vbGVzdCB0d2F0IHByaWNrIGJhc3RhcmQgaG9lIGhvZXMgdGhvdCBmdWMgZnVxIGZjayBwaHVjayBwaHVrIGJ0Y2ggYmlhdGNoIHNodCB3dGYgc3RmdSBtaWxmIHN1aWNpZGUgbWV0aCBoZXJvaW4gY29jYWluZSB0ZXJyb3Jpc3QgaG9sb2NhdXN0IGx5bmNoIGdlc3RhcG8gc3dhc3Rpa2EgY3VudCBjdW50eQ==').split(' ')), CC_PHRASE = atob('a2lsbCB5b3Vyc2VsZnxraWxsIHlvdXIgc2VsZnxraWxsIHVyc2VsZnxoYW5nIHlvdXJzZWxmfGdvIGRpZXxkaWUgaW4gYSBmaXJlfG5lY2sgeW91cnNlbGZ8ZW5kIHlvdXIgbGlmZXx3aGl0ZSBwb3dlcnxoZWlsfGdhcyB0aGV8Z28gYmFjayB0byB5b3VyIGNvdW50cnl8aSB3aWxsIGtpbGx8Z29ubmEga2lsbCB5b3V8a2lsbCB5b3V8a2lsbCB5b3VyIGZhbWlseXx5b3VyIG1vbXx5b3VyIG1vdGhlcnx5b3VyIHdpZmV8eW91ciBzaXN0ZXJ8eW91ciBkYXVnaHRlcnx5b3VyIGtpZHN8Ym9tYiB0aHJlYXR8c2hvb3QgdXA=').split('|');
const CC_LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', 8: 'b', 9: 'g', $: 's', '!': 'i', '+': 't' };
function ccCheck(raw, max = CC_MAX) {
  const t = String(raw || '').normalize('NFKC').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
  if (!t) return { t: '' };
  if (t.length > max) return { why: 'keep it to ' + max + ' characters' };
  if (/https?:|www\.|discord\s*\.|\b[a-z0-9-]+\s?\.\s?(?:com|net|org|gg|io|club|tv|co|me|ly|xyz|link|app|dev)\b/i.test(t)) return { why: 'no links' };
  if (/[@#<>`*_~|\\[\]{}]/.test(t)) return { why: 'no tags, pings or formatting signs' };
  if (!/^[\p{Script=Latin}\p{N} .,!?¡¿'"&%$+:;()\/=-]+$/u.test(t)) return { why: 'plain letters, numbers and punctuation only' };
  if ((t.match(/\p{L}/gu) || []).length < 2) return { why: 'use some words' };
  if (/(?:\d[\s().-]*){7,}/.test(t)) return { why: 'no phone or long numbers' };
  if (/(.)\1{4,}/iu.test(t) || /([!?.,])\1{3,}/.test(t)) return { why: 'too many repeated letters or signs' };
  const flat = t.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  // read it a few ways: as typed, with number-for-letter swaps, with doubled letters squeezed, and with s p a c e d letters joined
  const forms = new Set();
  [flat.replace(/[^a-z]+/g, ' '), flat.replace(/[01345789$!+]/g, (c) => CC_LEET[c] || c).replace(/[^a-z ]+/g, '')].forEach((f) => {
    const j = f.replace(/\b(?:[a-z] ){2,}[a-z]\b/g, (m) => m.replace(/ /g, ''));
    [f, j, f.replace(/(.)\1+/g, '$1'), j.replace(/(.)\1+/g, '$1')].forEach((x) => forms.add(x.replace(/\s+/g, ' ').trim()));
  });
  for (const f of forms) {
    const words = f.split(' ');
    if (words.some((x) => CC_WORD.has(x) || CC_WORD.has(x.replace(/s$/, '')) || CC_ANY.some((b) => x.indexOf(b) >= 0)) || CC_PHRASE.some((b) => (' ' + f + ' ').indexOf(' ' + b + ' ') >= 0)) return { why: 'keep it clean and friendly' };
  }
  return { t };
}
async function cardButton(i, env, ctx, id, base) {
  const say = (t) => json({ type: 4, data: { flags: EPHEMERAL, content: t } }), uid = String(base.user.id);
  if (!env.LOGOS) return say('Club cards aren\'t set up on the bot yet.');
  const part = id.split(':'), act = part[0], club = part[1], at = part[2], pick = String((i.data.values || [])[0] || '');
  if (/^cc_(club|pick|stk|words|shop|want|buy|back)$/.test(act)) {
    const me = await ccGet(env, 'cc:own:' + uid), c = me && me.cards.find((x) => String(x.id) === (act === 'cc_club' ? pick : club));
    if (!c) return say('This card has been open a while. Type `/card` for a fresh one.');
    if (act === 'cc_words') {
      if (await env.LOGOS.get('cc:block:' + uid)) return say('🚫 The mods turned off your own words. Your look still works.');
      const rec = await ccGet(env, 'cc:u:' + uid), pend = await ccGet(env, 'cc:pend:' + uid), w = Object.assign({}, rec && rec.w, pend && pend.w);
      return json({ type: 9, data: { custom_id: 'cc_say:' + c.id, title: '📣 Your words', components: Object.keys(CC_WHEN).filter((q) => q === 'cry' || ccHas(me, 'line:' + q)).map((q) => box(q, CC_WHEN[q], Object.assign({ max_length: CC_MAX, placeholder: q === 'cry' ? 'Clean, friendly, no links' : 'Blank = use my battle cry' }, w[q] ? { value: w[q] } : {}))) } });
    }
    ctx.waitUntil((async () => {
      try {
        if (act === 'cc_shop') return await cardShop(env, base, me, c.id);
        if (act === 'cc_want') return await cardShop(env, base, me, c.id, pick);
        if (act === 'cc_buy') {
          const k = part.slice(2).join(':'), kit = await artKit(env), it = ccStock(kit)[k]; if (!it) return await cardShow(env, base, me, c.id);
          await cardPatch(base, { content: '⏳ Buying…' });
          const r = await ccAsk(env, base, { action: 'cardbuy', key: k, kind: it.kind, name: it.name });
          return await cardShow(env, base, r.me && r.me.cards.length ? r.me : me, c.id, r.content || '❌ The Hill didn\'t answer. Type `/card` in a minute to see if it went through.');
        }
        if (act === 'cc_pick' || act === 'cc_stk') {
          const kit = await artKit(env), rec = await ccGet(env, 'cc:' + c.id), next = Object.assign({}, rec && rec.by === uid ? rec : {}, { by: uid });
          if (act === 'cc_pick') { const L = kit.D.LOOKS[pick]; if (L && (!L.buy || ccHas(me, 'look:' + pick))) next.look = pick; }
          else if (pick === '-') next.stk = ''; else if (kit.D.STICKERS[pick] && ccHas(me, 'stk:' + pick)) next.stk = pick;
          await env.LOGOS.put('cc:' + c.id, JSON.stringify(next)); await looksBuild(env, { ['cc:' + c.id]: next });
          // KV can read back the old copy for a moment, so draw from what was just saved
          return await cardShow(Object.assign({}, env, { LOGOS: ccFresh(env.LOGOS, 'cc:' + c.id, JSON.stringify(next)) }), base, me, c.id);
        }
        return await cardShow(env, base, me, c.id);
      } catch (e) { console.log('card button failed', String((e && e.stack) || e)); await cardPatch(base, { content: '❌ That didn\'t work. Try `/card` again in a minute.' }); }
    })());
    return json({ type: 6 });
  }
  // the mods' buttons
  let perms = 0n; try { perms = BigInt((i.member && i.member.permissions) || '0'); } catch (e) { perms = 0n; }
  if (!(perms & LOGO_MOD_BITS)) return say('Only mods can do that.');
  const who = base.user.global_name || base.user.username || 'a mod', e = ((i.message && i.message.embeds) || [])[0] || {}, owner = club;
  const done = (line, color, comps) => json({ type: 7, data: { embeds: [{ title: e.title, url: e.url, description: e.description, color, footer: { text: line } }], components: comps || [] } });
  if (!/^\d{15,21}$/.test(String(owner))) return say('That button is out of date.');
  if (act === 'cc_unblock') { await env.LOGOS.delete('cc:block:' + owner); return done('✅ Unblocked by ' + who + '. Their approved words show again.', 0x64748b); }
  if (act === 'cc_block') {
    await env.LOGOS.put('cc:block:' + owner, '1'); await env.LOGOS.delete('cc:pend:' + owner);
    return done('🚫 Blocked by ' + who + '. None of their words show.', 0xc8102e, [{ type: 1, components: [{ type: 2, style: 2, label: 'Unblock', custom_id: 'cc_unblock:' + owner }] }]);
  }
  const pend = await ccGet(env, 'cc:pend:' + owner);
  if (!pend || String(pend.at) !== String(at)) return done('Out of date: they changed or cleared these words since.', 0x64748b);
  if (act === 'cc_ok') {
    if (await env.LOGOS.get('cc:block:' + owner)) return done('🚫 This owner\'s words are blocked. Nothing changed.', 0x64748b);
    await env.LOGOS.put('cc:u:' + owner, JSON.stringify({ w: pend.w })); await env.LOGOS.delete('cc:pend:' + owner);
    return done('✅ Approved by ' + who, 0x16a34a, [{ type: 1, components: [{ type: 2, style: 4, label: 'Block their words', custom_id: 'cc_block:' + owner }] }]);
  }
  if (act === 'cc_no') { await env.LOGOS.delete('cc:pend:' + owner); return done('✖️ Rejected by ' + who + '. Their earlier words, if any, stay.', 0x64748b); }
  return say('That button is out of date.');
}
const ccFresh = (kv, key, val) => ({ get: (k, t) => (k === key ? Promise.resolve(val) : kv.get(k, t)), put: (...a) => kv.put(...a), delete: (k) => kv.delete(k) });
async function cardWords(i, env, base, club, v) {
  const uid = String(base.user.id), me = await ccGet(env, 'cc:own:' + uid), c = me && me.cards.find((x) => String(x.id) === String(club));
  if (!c) return cardPatch(base, { content: 'This card has been open a while. Type `/card` for a fresh one.' });
  if (await env.LOGOS.get('cc:block:' + uid)) return cardShow(env, base, me, c.id);
  const old = ((await ccGet(env, 'cc:u:' + uid)) || {}).w || {}, w = {}, bad = [];
  Object.keys(CC_WHEN).filter((q) => q === 'cry' || ccHas(me, 'line:' + q)).forEach((q) => { const r = ccCheck(v[q]); if (r.why) bad.push('**' + CC_WHEN[q] + ':** ' + r.why); else if (r.t) w[q] = r.t; });
  if (bad.length) return cardShow(env, base, me, c.id, '✋ Nothing was sent. Fix this and try again:\n' + bad.join('\n'));
  const fresh = Object.keys(w).filter((q) => w[q] !== old[q]), rk = 'cc:rl:' + uid, n = Number(await env.LOGOS.get(rk)) || 0, ch = env.CARD_CHANNEL || env.LOGO_CHANNEL;
  if (fresh.length && n >= CC_PER_HOUR) return cardShow(env, base, me, c.id, 'That\'s a lot of changes for one hour. Try again later.');
  if (fresh.length && (!ch || !env.BOT_TOKEN)) return cardShow(env, base, me, c.id, '❌ New words can\'t be checked right now, so they weren\'t saved.');
  // a line they cleared stops showing now; a changed one keeps the old words until a mod says yes
  const keep = {}; Object.keys(w).forEach((q) => { if (old[q]) keep[q] = old[q]; });
  await env.LOGOS.put('cc:u:' + uid, JSON.stringify({ w: keep }));
  if (!fresh.length) { await env.LOGOS.delete('cc:pend:' + uid); return cardShow(env, base, me, c.id, '✅ Saved.'); }
  await env.LOGOS.put(rk, String(n + 1), { expirationTtl: 3600 });
  const at = Date.now(); await env.LOGOS.put('cc:pend:' + uid, JSON.stringify({ w, at }));
  const btn = (style, label, k) => ({ type: 2, style, label, custom_id: k });
  const r = await fetch(`${API}/channels/${ch}/messages`, { method: 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN }, body: JSON.stringify({
    embeds: [{ title: ('📣 New words from ' + (c.owner || base.user.username) + ' · ' + c.id).slice(0, 250), url: 'https://play.smallball.com/#/team/' + c.id, color: 0xf2b705, description: fresh.map((q) => '**' + CC_WHEN[q] + ':** “' + w[q] + '”').join('\n') + '\n\nPassed the automatic check. Nothing new shows until you approve it.' }],
    components: [{ type: 1, components: [btn(3, 'Approve', 'cc_ok:' + uid + ':' + at), btn(4, 'Reject', 'cc_no:' + uid + ':' + at), btn(2, 'Block their words', 'cc_block:' + uid)] }], allowed_mentions: { parse: [] } }) }).catch(() => null);
  if (!r || !r.ok) { await env.LOGOS.delete('cc:pend:' + uid); return cardShow(env, base, me, c.id, '❌ New words can\'t be checked right now, so they weren\'t saved.'); }
  return cardShow(env, base, me, c.id, '✅ Sent. A mod checks new words before they show.');
}

// ⚾🃏 SBMLB team cards (Slip, Dec 22: "League Central for MLB cards… Clubhouses can trick out theirs together"; he picked "Yes, all three").
// One card per MLB team, shared by its squad: they vote on the pattern, suggest a motto (the captain picks one, a mod approves it in
// CARD_CHANNEL, like battle cries), and chip Club Bucks into a squad pot that unlocks shinier levels and sticker slots. Kept in LOGOS:
// mlb:<city> { look, votes: { <rep club>: look }, motto, mpend: { t, at, sid }, sugg: [{ id, t, by, likes: [club], at }], pot, chips: { club: n }, stk: [k] }
// and mlb:all (the public part of every card, for the pages). Reps prove who they are with the League Central sign-in (Tournament Central do:'me').
//   GET  /mlbcard                 → { ok, cards: { <city>: { look, lvl, pot, motto, stk } }, looks, levels, stickers }
//   POST /mlbcard { do, email, k, city, … }  mine | vote {look} | suggest {t} | like {sid} | pick {sid} (captain) | stk {k} (captain) | bank | chip {n, rid}
// The site draws the card itself (docs/league/teamcard.js); nothing here is a Discord picture, so the calm everyday Discord look is untouched.
const MLB_LOOKS = { pin: 'Pinstripes', diag: 'Road stripes', tri: 'Pennants', net: 'Backstop net', scan: 'Scoreboard lights' };
const MLB_LEVELS = [{ at: 0, name: 'Base', stk: 0 }, { at: 1000, name: 'Stitched', stk: 1 }, { at: 2500, name: 'Gold foil', stk: 2 }, { at: 5000, name: 'Holo', stk: 3 }];
const MLB_STK = { ball: 'Baseball', bats: 'Crossed bats', fire: 'On fire', bolt: 'Lightning', crown: 'Crown', plate: 'Home plate' };
const MLB_CHIPS = [100, 250, 500];
const mlbLvl = (pot) => MLB_LEVELS.reduce((a, L, i) => (pot >= L.at ? i : a), 0);
const mlbPub = (c) => ({ look: c.look || 'pin', lvl: mlbLvl(c.pot || 0), pot: c.pot || 0, motto: c.motto || '', stk: (c.stk || []).slice(0, MLB_LEVELS[mlbLvl(c.pot || 0)].stk) });
async function mlbSave(env, city, c) {
  await env.LOGOS.put('mlb:' + city, JSON.stringify(c));
  const all = (await ccGet(env, 'mlb:all')) || {}; all[city] = mlbPub(c); await env.LOGOS.put('mlb:all', JSON.stringify(all));
}
async function mlbCardRoute(req, env) {
  const H = Object.assign({ 'content-type': 'application/json' }, LOGO_CORS), out = (o, s) => new Response(JSON.stringify(o), { status: s || 200, headers: H });
  if (req.method === 'OPTIONS') return new Response(null, { headers: LOGO_CORS });
  if (!env.LOGOS) return out({ ok: false, error: 'Team cards aren\'t set up yet.' });
  const meta = { looks: MLB_LOOKS, levels: MLB_LEVELS, stickers: MLB_STK, sizes: MLB_CHIPS };
  const sk = /^\/mlbcard\/stk\/(\w+)\.svg$/.exec(new URL(req.url).pathname);   // the stickers, drawn by the same kit as /card's
  if (sk && MLB_STK[sk[1]]) { const kit = await artKit(env); return new Response(kit.D.stickerSvg(sk[1]), { headers: { 'content-type': 'image/svg+xml', 'cache-control': 'public, max-age=86400', 'access-control-allow-origin': '*' } }); }
  if (req.method === 'GET') return new Response(JSON.stringify(Object.assign({ ok: true, cards: (await ccGet(env, 'mlb:all')) || {} }, meta)), { headers: Object.assign({ 'cache-control': 'public, max-age=60' }, H) });
  if (req.method !== 'POST') return out({ ok: false, error: 'GET or POST' }, 405);
  let b = {}; try { b = await req.json(); } catch (e) { }
  if (!(await clanLimit(env, req, 'mlbcard', 120))) return out({ ok: false, error: 'Too many tries from here. Wait an hour.' }, 429);
  const me = await call(env, 'tourney', { do: 'me', email: String(b.email || '').slice(0, 160), k: String(b.k || '').slice(0, 160), via: 'web' });
  if (!me || !me.ok) return out({ ok: false, out: 1, error: (me && me.error) || 'Sign in again.' });
  const city = String(b.city || '').slice(0, 40), rep = (me.reps || []).find((r) => r.city === city);
  if (!rep) return out({ ok: false, notRep: 1, error: 'Only this team\'s reps can change its card.' });
  const key = String(rep.id), cap = !!rep.cap, c = (await ccGet(env, 'mlb:' + city)) || { look: 'pin', votes: {}, sugg: [], pot: 0, chips: {}, stk: [] };
  c.votes = c.votes || {}; c.sugg = c.sugg || []; c.chips = c.chips || {}; c.stk = c.stk || [];
  const view = (note) => { const n = {}; Object.keys(c.votes).forEach((v) => { n[c.votes[v]] = (n[c.votes[v]] || 0) + 1; });
    return out(Object.assign({ ok: true, note: note || '', me: { club: key, cap }, card: mlbPub(c), votes: n, myVote: c.votes[key] || '', pend: c.mpend ? c.mpend.t : '',
      sugg: c.sugg.map((s) => ({ id: s.id, t: s.t, by: s.by, n: (s.likes || []).length, mine: (s.likes || []).indexOf(key) >= 0 })).sort((x, y) => y.n - x.n), chips: c.chips }, meta)); };
  const d = String(b.do || 'mine');
  if (d === 'mine') return view();
  if (d === 'vote') {
    const L = String(b.look || ''); if (!MLB_LOOKS[L]) return out({ ok: false, error: 'Pick a look.' });
    c.votes[key] = L; const n = {}; Object.keys(c.votes).forEach((v) => { n[c.votes[v]] = (n[c.votes[v]] || 0) + 1; });
    c.look = Object.keys(n).sort((x, y) => n[y] - n[x] || (x === c.look ? -1 : y === c.look ? 1 : 0))[0];   // most votes wins now; a tie keeps the current look
    await mlbSave(env, city, c); return view('✅ Vote counted.');
  }
  if (d === 'suggest') {
    const r = ccCheck(b.t, CC_MAX); if (r.why) return out({ ok: false, error: 'Nothing was sent: ' + r.why + '.' }); if (!r.t) return out({ ok: false, error: 'Type a motto first.' });
    if (c.sugg.filter((s) => s.by === key).length >= 3) return out({ ok: false, error: 'You have 3 ideas up already. A new one can go up once the captain picks.' });
    c.sugg = c.sugg.concat({ id: Date.now().toString(36), t: r.t, by: key, likes: [key], at: Date.now() }).slice(-12);
    await env.LOGOS.put('mlb:' + city, JSON.stringify(c)); return view('✅ Your idea is up for the squad. The captain picks one, then a mod checks it.');
  }
  if (d === 'like') {
    const s = c.sugg.find((x) => x.id === String(b.sid)); if (!s) return view('That idea is gone.');
    s.likes = s.likes || []; const i = s.likes.indexOf(key); if (i >= 0) s.likes.splice(i, 1); else s.likes.push(key);
    await env.LOGOS.put('mlb:' + city, JSON.stringify(c)); return view();
  }
  if (d === 'pick') {
    if (!cap) return out({ ok: false, error: 'Only the captain (🧢) picks the motto.' });
    const s = c.sugg.find((x) => x.id === String(b.sid)); if (!s) return view('That idea is gone.');
    const ch = env.CARD_CHANNEL || env.LOGO_CHANNEL; if (!ch || !env.BOT_TOKEN) return out({ ok: false, error: 'Mottos can\'t be checked right now. Try later.' });
    const at = Date.now(), btn = (style, label, k) => ({ type: 2, style, label, custom_id: k });
    const r = await fetch(`${API}/channels/${ch}/messages`, { method: 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN }, body: JSON.stringify({
      embeds: [{ title: ('⚾ New team motto: ' + city).slice(0, 250), url: 'https://smallball.club/league/club/', color: 0xf2b705, description: '“' + s.t + '”\n\nPicked by the captain (club ' + key + ') from the squad\'s ideas. Passed the automatic check. It shows on the team card only after you approve it.' }],
      components: [{ type: 1, components: [btn(3, 'Approve', 'mlb_ok:' + at + ':' + city), btn(4, 'Reject', 'mlb_no:' + at + ':' + city)] }], allowed_mentions: { parse: [] } }) }).catch(() => null);
    if (!r || !r.ok) return out({ ok: false, error: 'Mottos can\'t be checked right now. Try later.' });
    c.mpend = { t: s.t, at, sid: s.id }; await env.LOGOS.put('mlb:' + city, JSON.stringify(c)); return view('✅ Sent. It shows on the card once a mod approves it.');
  }
  if (d === 'stk') {
    if (!cap) return out({ ok: false, error: 'Only the captain (🧢) places stickers.' });
    const k = String(b.k || ''), slots = MLB_LEVELS[mlbLvl(c.pot || 0)].stk;
    if (k === '-') c.stk = []; else { if (!MLB_STK[k]) return out({ ok: false, error: 'Pick a sticker.' }); if (!slots) return out({ ok: false, error: 'Stickers start at the Stitched level.' });
      c.stk = c.stk.filter((x) => x !== k).concat(k).slice(-slots); }
    await mlbSave(env, city, c); return view('✅ Sticker placed.');
  }
  if (d === 'bank' || d === 'chip') {
    const chip = d === 'chip', n = Number(b.n);
    if (chip && MLB_CHIPS.indexOf(n) < 0) return out({ ok: false, error: 'Pick 100, 250 or 500.' });
    const h = await call(env, 'hill', { via: 'alerts', action: chip ? 'mlbchip' : 'mlbme', email: me.email, n: String(n || ''), rid: String(b.rid || '').slice(0, 40), team: city, no_reply: true });
    const content = String((h && h.content) || '❌ The Hill didn\'t answer. Try again in a minute.'), bank = h && h.data ? h.data : null;
    if (chip && /^✅/.test(content) && !/Already/.test(content)) { c.pot = (c.pot || 0) + n; c.chips[key] = (c.chips[key] || 0) + n; await mlbSave(env, city, c); }
    const v = await view(/^✅/.test(content) ? content : ''); const o = JSON.parse(await v.text()); o.bank = bank; if (!/^✅/.test(content)) o.error = content.replace(/^❌\s*/, ''); return out(o);
  }
  return out({ ok: false, error: 'Unknown step.' });
}
// The mods' Approve / Reject on a team motto.
async function mlbButton(i, env, id, base) {
  const say = (t) => json({ type: 4, data: { flags: EPHEMERAL, content: t } });
  let perms = 0n; try { perms = BigInt((i.member && i.member.permissions) || '0'); } catch (e) { perms = 0n; }
  if (!(perms & LOGO_MOD_BITS)) return say('Only mods can do that.');
  const m = /^mlb_(ok|no):(\d+):(.+)$/.exec(id); if (!m || !env.LOGOS) return say('That button is out of date.');
  const who = base.user.global_name || base.user.username || 'a mod', e = ((i.message && i.message.embeds) || [])[0] || {}, city = m[3];
  const done = (line, color) => json({ type: 7, data: { embeds: [{ title: e.title, url: e.url, description: e.description, color, footer: { text: line } }], components: [] } });
  const c = await ccGet(env, 'mlb:' + city);
  if (!c || !c.mpend || String(c.mpend.at) !== m[2]) return done('Out of date: the captain picked another motto since.', 0x64748b);
  if (m[1] === 'ok') { c.motto = c.mpend.t; c.sugg = (c.sugg || []).filter((s) => s.id !== c.mpend.sid); }
  delete c.mpend; await mlbSave(env, city, c);
  return m[1] === 'ok' ? done('✅ Approved by ' + who + '. It shows on the ' + city + ' card now.', 0x16a34a) : done('✖️ Rejected by ' + who + '. The old motto, if any, stays.', 0x64748b);
}
