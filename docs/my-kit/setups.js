/* 🧰 My Club Kit: which switches belong to which setup (Slip, Dec 23: "Club Kit has gotten so big, its time to let users
   experience how they want"). Used by the page (my-kit.js), the feedback log's 🧰 Setups tab, and tools/my-kit-test.mjs.
   F: topic → [switch, how much 0–3, on to start, name]. A setup says how much of each topic it wants: a switch is on when its
   number is that or lower. Topics with their own rule: fix = quiet fixes, never touched or counted · keep = never touched, but
   listed · pop = follows the pop-ups answer. A new switch in kit.js needs a line here (the test fails without it).
   Changes here reach players without a kit release. */
(function (root) {
  'use strict';
  var F = {
    keep: [['grumpy', 0, 0, '😤 Grumpy Mode'], ['supsug', 0, 0, '🦸 Super Suggester'], ['spdhide', 0, 0, '🙈 Hide the speed buttons in the game player'], ['sbsnout', 0, 0, '🙈 Keep my clubs out of SBSN videos'], ['newlg', 0, 0, '🗂 New Leagues page'], ['newgm', 0, 0, '⚔️ New Games page'], ['team05', 0, 0, '🕰️ 2005 team page'], ['noflags', 0, 0, '🚩 Hide country flags next to club names'], ['nokits', 0, 0, '⚪ Hide the round team-color badges'], ['cdhide', 0, 1, '🙈 Hide scores of games still on the air behind their countdown'], ['freeze', 0, 0, '🧊 Freeze records and stats until a game’s report airs'], ['kboth', 0, 0, '🅺 K Korner for both teams']],
    look: [['logos', 0, 1, '🖼️ Club logos next to club names'], ['xmas', 1, 1, '🎄 Christmas lights'], ['smooth', 1, 1, '✨ Smooth players'], ['vintage', 1, 1, '🕰️ 2005 look button on team pages'], ['peaks', 1, 1, '🏅 Peak badges on team pages, like 2005'], ['logoshare', 1, 1, '🤝 Shared club logos'], ['kitlogos', 1, 1, '🖼 Club logos in more places'], ['skinbtn', 1, 1, '🏟 Stadium skins'], ['daynite', 1, 1, '🌓 Day / night button in SmallBall’s header while the 2005 look is on'], ['bigp', 2, 1, '🧍 XL players'], ['sprfx', 2, 1, '✨ Modern finish on the game’s players'], ['plmove', 2, 1, '🎬 Moving players'], ['achtidy', 2, 1, '🎖 Tidy the Achievements section'], ['vinwings', 2, 1, '🕰️ SmallCast wings in the 2005 look while 🕰️ 2005 Classic or 🌙 2005 Night is on'], ['stchalk', 2, 1, '🖍 Chalk lines for hits in the Standard Trainer'], ['kcards', 2, 1, '🅺 K Korner'], ['sky', 3, 1, '🌤 Diamond in the Sky'], ['fun', 3, 1, '🎮 Fun mode button in the trainer'], ['bobble', 3, 0, '🎈 Bobble heads']],
    pop: [['wnpop', 1, 1, '✨ What’s new pop-up'], ['tnpromo', 2, 1, '🌙 SmallBall Tonight reminders'], ['chnudge', 2, 1, '📣 Community Channel nudges'], ['cfbpop', 2, 1, '🏈 CFB Playoff sign-up'], ['clipnudge', 2, 1, '📼 Clip that? pop-ups']],
    chat: [['sbsn', 1, 1, '📺 SBSN live'], ['cchat', 1, 1, '💬 Community chat on every page'], ['sbsnch', 2, 1, '📺 Community Channel'], ['clans', 2, 1, '🛡️ Clans'], ['sbsnask', 3, 1, '📣 Ask for a live SBSN broadcast'], ['sbsnvids', 3, 0, '📺 SBSN videos on club pages']],
    train: [['train', 1, 1, '⏰ Train times'], ['tplan', 1, 1, '🧰 Trainer’s Assistant Kit'], ['alert', 1, 1, '🔖 Ready to train'], ['squadtp', 1, 1, '🔋 TP column in the squad'], ['tnames', 1, 1, '🏷️ Name tags in the trainer'], ['bgtrain', 1, 1, '⏱️ Train in Background button in the trainer'], ['tixinv', 2, 1, '🎟 Ticket inventory'], ['mood', 2, 1, '🙂 Mood faces in the squad'], ['tboard', 2, 1, '🧰 Trainer Board'], ['trails', 2, 1, '🛤️ Trainer side rails'], ['stpp', 2, 1, '🎯 ST++ on the computer'], ['nochase', 2, 1, '🚫 Don’t Chase Balls button in the trainer'], ['bumprest', 2, 1, '🪑 Replaced Man Rests button in the trainer'], ['keepp', 2, 1, '⚾ Keep Player at Pitcher button in the trainer'], ['speed', 2, 1, '🎛️ Trainer Speed button'], ['tcodes', 3, 1, '🎟 Old ticket codes'], ['recap', 3, 1, '📊 Training Effectiveness for your clubs'], ['pinall', 3, 0, '📌 Pin everyone to start'], ['tpalert', 3, 0, '🔔 TP alerts in the trainer']],
    stats: [['daylead', 1, 1, '📅 Today’s leaders in the League center'], ['leagues', 1, 1, '🗂️ League center on the Season page'], ['tier', 1, 1, '📶 Tier watch'], ['games', 1, 1, '📅 Season games views on the club page'], ['squadview', 1, 1, '🔀 Squad'], ['srank', 2, 1, '⭐ Star list rank on your club cards and club pages'], ['stattrends', 2, 1, '📈 Stat trends on club pages'], ['nohit', 2, 1, '🎯 No-hitters and 🏆 perfect games'], ['honor', 2, 1, '🎖️ Honor badge on every club’s page'], ['hotcold', 2, 1, '🔥🧊 Hot and cold tags in the squad'], ['parks', 2, 1, '🏟️ Stadium records on the club page'], ['opps', 2, 1, '🆚 Most played opponents'], ['pitching', 2, 1, '🥎 Pitching stats in the squad'], ['pitchln', 2, 1, '⚾ Pitch line'], ['flight', 2, 1, '📏 Ball flight'], ['compare', 3, 1, '🗓️ Compare two date ranges'], ['batstats', 3, 1, '🏏 Batting stats in the trainer'], ['hrboard', 3, 1, '🏆 Longest homers board']],
    watch: [['wspeed', 1, 1, '⏩ Watch faster'], ['easyw', 1, 1, '😌 Easy watching'], ['wlive', 1, 1, '🔴 Auto catch up to live'], ['livebar', 1, 1, '🚥 Live games bar'], ['box', 1, 1, '📰 Box scores after each game, with an alert when one’s ready'], ['mcast', 1, 1, '📡 Phones'], ['cast', 1, 1, '📡 SmallCast under the game player'], ['clip', 2, 1, '📼 Clip button under the game player'], ['ezchips', 2, 1, '🏷️ Play chips'], ['wspot', 2, 1, '📍 Keep my spot'], ['pog', 2, 1, '🌟 Player of the game'], ['boxpop', 2, 1, '📰 Box score ready pop-up in the corner when one of your games has aired'], ['rvinn', 3, 0, '⏮ Inning buttons under the game player'], ['radio', 3, 1, '📻 SmallBall Radio'], ['castwings', 3, 1, '🌐 Around the league with the game'], ['boxding', 3, 0, '🎵 Chime when a box score is ready'], ['boxnote', 3, 0, '💻 Desktop notification when a box score is ready']],
    fix: [['uniclash', 0, 1, '👕 No look-alike uniforms in games'], ['dlgclub', 0, 1, '🎮 Play dialog helper'], ['explook', 0, 1, '🔭 Team Explorer in your SmallBall look'], ['logotrim', 0, 1, '✂️ Trim white boxes off logos'], ['sqcards', 0, 1, '📱 Phone & iPad squad'], ['mdock', 0, 1, '📱 Phone'], ['gtidy', 0, 1, '🧹 Tidy game lists'], ['gstars', 0, 1, '★ Star rows'], ['trnlook', 0, 1, '🎨 Trainer and game pages in your SmallBall look'], ['nofs', 0, 1, '🖥️ Stay out of full screen'], ['fitscreen', 0, 1, '⤢ Fit to my screen button on the trainer and the game page'], ['keeprest', 0, 1, '😴 Keep tired men resting'], ['dkslim', 0, 1, '🧹 Phones'], ['awake', 0, 1, '☀️ Phones and iPads'], ['phdt', 0, 1, '📱 Phones'], ['phst', 0, 1, '📱 Phones'], ['trnzoom', 0, 1, '🔍 Trainer size on phones'], ['onetab', 0, 1, '⏸ One trainer per club']],
    fan: [['fanmode', 1, 0, '🏆 Fantasy mode']],
    clubs: [['tabs', 0, 1, '🗂️ Quick tabs'], ['dash', 0, 1, '🧢 Club dashboard'], ['allclubs', 1, 1, '📋 Master Team List'], ['gmsel', 1, 1, '🔁 Playing as switch on the Games page'], ['challas', 2, 1, '⚔️ Challenge as']],
    tour: [['gamedue', 1, 1, '⚡ Game due on the Games page'], ['tourpage', 1, 1, '🏆 Tournaments full page'], ['live', 1, 1, '🏆 Tournaments button, with a card for each tournament you’re in']],
    core: [['gamestabs', 0, 1, '📑 Games page tabs'], ['seasontabs', 0, 1, '📑 Season page tabs on computers'], ['mysb', 0, 1, '🏠 My SmallBall'], ['selector', 0, 1, '🔽 Club picker'], ['totop', 0, 1, '⬆ Back-to-top button'], ['teamtabs', 0, 1, '🗂️ Team page tabs on computers'], ['mystart', 1, 1, '🏠 Start on My SmallBall'], ['season', 1, 1, '⏳ Season clock']],
    pl: [['plscout', 1, 1, '🔎 PL Scout in the ProLeague fixtures on the Games page'], ['plhq', 2, 1, '⭐ Pro League HQ']],
    play: [['scout', 1, 1, '🔎 Scouting report'], ['cd', 1, 1, '⏲️ Game countdown'], ['explorer', 2, 1, '🔭 Explorer link in the top menu'], ['newclub', 3, 1, '🆕 New clubs today'], ['cdding', 3, 0, '🛎️ Chime when a club can play again']],
    hill: [['alerts', 1, 1, '🔔 Alerts and inbox'], ['hillcard', 1, 1, '⛰️ Hold the Hill card'], ['hillpage', 1, 1, '⛰️ Hold the Hill full page'], ['charge', 1, 1, '🥊 Challenge links'], ['hillmini', 2, 1, '🃏 Mini Hill & Farm cards']],
    lineup: [['grades', 1, 1, '🌈 Player grade colors'], ['builder', 1, 1, '🧩 Lineup Builder'], ['notes', 2, 1, '📝 Team notes'], ['ptags', 2, 1, '🥎 Pitcher chips on your men'], ['optimizer', 3, 1, '🧪 PlayerOptimizer III by Jon2s'], ['rotate', 3, 1, '🔁 Rotate Bench for Passive Training']]

  };
  var TYPES = [['simple', '🙂 Keep it simple', 'Just the few things I need'], ['purist', '🕰️ 2005 purist', 'The old site, as it was'], ['twist', '✨ 2005 purist, modern twist', 'The old site plus a few good helpers'], ['data', '📊 Data hound', 'Every number you have'], ['trainer', '🏋️ Trainer', 'I live in the trainer'], ['comp', '⚔️ Competitor', 'ProLeague, the Hill, brackets'], ['fan', '📺 Fan', 'I come to watch and chat'], ['all', '🎪 Everything', 'Give me all of it']];
  var USE = [['train', '🏋️ Train my men'], ['lineup', '🧩 Set lineups'], ['stats', '📊 Dig into stats'], ['play', '⚔️ Find opponents and play'], ['watch', '📺 Watch games'], ['chat', '💬 Chat, clans and SBSN'], ['look', '🎨 Logos, skins and badges']];
  var HOW = ['Never', 'Now and then', 'Most weeks', 'Every day'];
  var LG = [['bl', 'BigLeague'], ['pl', 'ProLeague'], ['star', 'Star Leagues'], ['ul', 'User Leagues'], ['hill', 'Hold the Hill'], ['farm', 'The Farm'], ['tour', 'Slow Pitch and other tournaments'], ['mlb', 'Lockout League'], ['fan', 'Fantasy']];
  var NUM = [['all', 'I like all the numbers'], ['none', 'I like the ambiguity'], ['reveal', 'Ambiguity, unless I click to reveal']];
  var SP = [['hound', 'Spoiler hound'], ['pure', 'Watching purist'], ['both', 'Both, at different times']];
  // 🛡️ the same three levels as Spoiler Guard in kit.js (GUARD)
  var GUARD = { pure: { cdhide: 1, freeze: 1, wspeed: 0, spdhide: 1, rvinn: 0 }, both: { cdhide: 1, freeze: 0, wspeed: 1, spdhide: 0, rvinn: 0 }, hound: { cdhide: 0, freeze: 0, wspeed: 1, spdhide: 0, rvinn: 1 } };
  var DEV = [['pc', '💻 Home computer'], ['work', '🏢 Work computer'], ['iphone', '📱 iPhone'], ['android', '📱 Android phone'], ['ipad', '📱 iPad or tablet']];
  function mk(train, lineup, stats, play, watch, chat, look, o) { return Object.assign({ use: { train: train, lineup: lineup, stats: stats, play: play, watch: watch, chat: chat, look: look }, lg: ['bl'], clubs: 1, nudge: 'once', num: 'all' }, o); }
  var PRE = {
    simple: mk(2, 1, 0, 2, 2, 0, 0, { lite: 1, nudge: 'none' }), purist: mk(0, 0, 0, 0, 0, 0, 0, { plain: 1, clubs: 0, nudge: 'none' }), twist: mk(2, 2, 1, 2, 2, 0, 2, { lite: 2, nudge: 'none', lg: ['bl', 'pl'] }),
    data: mk(1, 2, 3, 2, 2, 0, 1, { lg: ['bl', 'pl', 'star'], clubs: 2 }), trainer: mk(3, 3, 1, 1, 1, 0, 1, { lg: ['bl', 'pl'], clubs: 2 }), comp: mk(2, 2, 2, 2, 1, 1, 1, { lg: ['bl', 'pl', 'hill', 'tour'], clubs: 2 }),
    fan: mk(0, 0, 1, 0, 3, 3, 2, {}), all: mk(3, 3, 3, 3, 3, 3, 3, { lg: LG.map(function (x) { return x[0]; }).filter(function (x) { return x !== 'fan'; }), clubs: 3, nudge: 'all' })
  };
  var by = {}, list = []; Object.keys(F).forEach(function (t) { F[t].forEach(function (x) { list.push(by[x[0]] = { k: x[0], t: t, l: x[1], d: x[2], n: x[3] }); }); });
  function has(a, L) { return L.some(function (x) { return a.lg.indexOf(x) >= 0; }); }
  function lev0(a, t) { return t === 'clubs' ? [0, 1, 2, 2][a.clubs] : t === 'pl' ? (has(a, ['pl']) ? 2 : 0) : t === 'hill' ? (has(a, ['hill', 'farm']) ? 2 : 0) : t === 'tour' ? (has(a, ['tour', 'mlb', 'ul']) ? 2 : 0) : t === 'fan' ? (has(a, ['fan']) ? 1 : 0) : t === 'core' ? 1 : a.use[t] || 0; }
  function level(a, t) { return a.plain && (t === 'core' || t === 'clubs') ? -1 : a.lite ? (t === 'core' ? a.lite - 1 : t in a.use ? Math.max(0, a.use[t] - 1) : Math.min(1, lev0(a, t))) : lev0(a, t); }
  // what the answers want for one switch: 1, 0, or null = leave it as it is
  function want(a, k) {
    var x = by[k]; if (a.sp && GUARD[a.sp] && k in GUARD[a.sp]) return GUARD[a.sp][k];
    if (!x || x.t === 'fix') return null;
    if (x.t === 'keep') return a.plain && x.d ? 0 : null;
    if (a.plain) { var l = level(a, x.t); return x.t !== 'pop' && l > 0 && x.l <= l && x.d ? 1 : 0; }
    if (x.t === 'fan') return level(a, 'fan') ? 1 : null;
    if (!x.d) return null;   // the few that start off: the player's own choice stands
    if (x.t === 'pop') return a.nudge === 'all' || (a.nudge === 'once' && x.l === 1) ? 1 : 0;
    if (a.num === 'none' && x.t === 'stats' && x.l) return 0;
    return x.l <= level(a, x.t) ? 1 : 0;
  }
  // two kinds of player at once: the bigger appetite of the two
  function mix(ids) {
    var p = ids.map(function (i) { return JSON.parse(JSON.stringify(PRE[i])); }), m = p[0], q = p[1]; if (!q) return m;
    Object.keys(m.use).forEach(function (k) { m.use[k] = Math.max(m.use[k], q.use[k]); }); q.lg.forEach(function (x) { if (m.lg.indexOf(x) < 0) m.lg.push(x); });
    m.clubs = Math.max(m.clubs, q.clubs); if (!q.plain) delete m.plain; if (!q.lite) delete m.lite; if (q.nudge !== m.nudge) m.nudge = 'once'; return m;
  }
  root.SBKit = { F: F, by: by, list: list, TYPES: TYPES, USE: USE, HOW: HOW, LG: LG, NUM: NUM, SP: SP, GUARD: GUARD, DEV: DEV, PRE: PRE, level: level, want: want, mix: mix, counted: function (k) { return !by[k] || by[k].t !== 'fix'; } };
})(typeof window === 'undefined' ? globalThis : window);
