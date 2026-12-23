/* 🔎 "Check this first": while a report is being typed, the form compares the words with the sender's Club Kit switches
   (Slip, Dec 23: "Real Time suggestions best. And then 'Check if your toggle is off'"). Only the kit sends switches, so on the
   website this stays quiet. SBHints.find(text, kind, set, pops) → up to two suggestions, best first.
     set:  [[key, name, on 0/1, normal 0/1, flag]]  flag 'g' = quiet because of Grumpy Mode, 'na' = not in this edition
     pops: [[pop-up key, name]]  the ones the player muted with 🔕
   A new switch in kit.js: add a line to R (what a player would call it). HIDES = switches that take something away while on.
   Test: node tools/feedback-hints-test.mjs */
(function (root) {
  'use strict';
  var R = {
    xmas: /christmas|xmas|string of lights|\blights\b(?!.*(dark|mode))/, tnpromo: /smallball tonight|tonight (video|promo|reminder)/, wnpop: /what'?s new/, sbsnask: /ask for (a )?(live|sbsn)|would you watch/, chnudge: /watch together|channel (nudge|invite|pop)/, sbsnch: /community channel|sbsn channel/,
    sbsn: /sbsn.{0,20}(live|chip|alert)|live chip/, cfbpop: /cfb|college football/, tcodes: /ticket codes?|many codes/, srank: /star (list )?rank/, rvinn: /inning (button|jump|skip)|(jump|skip) to (an |the )?inning/, clipnudge: /clip that/, clip: /\bclip (button|it|a play|a clip)|bug button|clipping/,
    wspeed: /watch (it )?faster|\b[358] ?[x×]\b|speed buttons?|faster speed/, easyw: /easy (watch|button|mode)|(skip|speed).{0,20}(waiting|dead (time|moments?)|between (pitches|innings))/, ezchips: /play chips?|labels? (over|above) (the|his|their)/, wlive: /catch(es|ing)? up|(jump|hop|skip)(s|ped)? to (the )?live/, wspot: /(keep|lost|lose|save)s? my (spot|place)/, bigp: /\bxl\b|bigger players|extra large/, smooth: /smooth players|blocky|pixel/, sprfx: /modern finish|shading/,
    uniclash: /same (color|colour|uniform)s?|uniforms?.{0,25}(alike|match|clash|same)|look.?alike/, plmove: /moving players|(players?|sprites?).{0,20}(don'?t move|not moving|still)/, fanmode: /fantasy/, pog: /player of the game/, stattrends: /stat trends?|last 10 games|trends? (on|for)/, dlgclub: /wrong club|play (dialog|box)/,
    sbsnvids: /(sbsn|recap) videos?|videos? on (my )?(club|team) page/, sky: /diamond in the sky|send.{0,20}\bsky\b/, tixinv: /ticket (inventory|page|list)|my tickets/, allclubs: /master team list|all my (clubs|teams)/, gmsel: /playing as/, challas: /challenge as/, newlg: /new leagues? page/, newgm: /new games page|quick challenge/,
    gamedue: /games? due|due bar/, gamestabs: /games page.{0,20}tabs?|tabs? on the games page/, seasontabs: /season page.{0,20}tabs?|tabs? on the season page/, plscout: /pl scout|scout button|pro ?league scout/, mysb: /my smallball/, mystart: /(opens?|starts?|lands?|start page).{0,25}my smallball|home ?page.{0,20}(different|wrong)/, plhq: /pro ?league hq|pl hq/, daylead: /today'?s (leaders|hitters|pitchers)|daily leaders/, nohit: /no.?hitters?|perfect games?/,
    leagues: /league center/, tabs: /quick tabs?|(club|team) tabs? (beside|next|by|at)/, selector: /club picker|team picker|(club|team) (drop.?down|selector)/, logos: /logos? (next|beside|by|gone|missing)|(club|team) logos?/, newclub: /new clubs/, explook: /explorer.{0,25}(dark|look|white|filter)/, team05: /2005.{0,20}(team |club |home |league |search )?pages?|home plate|old (team|club) page|(team|club) page.{0,25}(2005|old (layout|arrangement))/, vintage: /2005|classic look|old look button/, peaks: /peak badge|spinning (9|10)/, honor: /\bhonor\b|\bsbpr\b/, logotrim: /white (box|square|background).{0,25}logos?|logos?.{0,25}white (box|square|background)/,
    logoshare: /shared? logos?|(other|their) (clubs?|people|owners?)'?s?.{0,12} logos?/, kitlogos: /logos?.{0,25}(explorer|standings)/, dash: /club cards?|dashboard/, season: /season clock|(how long|time).{0,20}season (left|ends?)/, tier: /tier watch|next (star )?tier/, train: /train(ing)? times?|when.{0,20}can train/, totop: /back.to.top/, clans: /\bclans?\b/, explorer: /explorer link/, scout: /scouting report|rivalry/, alerts: /\binbox\b|alerts? (bell|button|icon|page)|bell icon/,
    tplan: /trainer'?s assistant|clipboard|training plans?/, hotcold: /hot (and|&|or) cold|\b(hot|cold) tags?|\b(fire|ice) (icon|emoji)/, alert: /(tab|browser).{0,20}(title|tells|says).{0,25}(train|ready)|ready to train/, parks: /stadium records?|park records?/, hillcard: /hill card/, hillmini: /mini (hill|farm)|(hill|farm) card.{0,15}(big|small)/, hillpage: /hill page|hold the hill page/, tourpage: /tournaments? page|bracket page/, achtidy: /achievements?|country tour|medals/, games: /season games|games view/, opps: /most played/,
    squadtp: /\btp\b.{0,20}(column|squad)|squad.{0,20}\btp\b/, squadview: /squad.{0,20}(skills|stats)|skills.{0,8}stats (view|switch|button)/, mood: /\bmoods?\b|smiley|mood faces?/, pitching: /pitching stats?|\b(era|whip)\b.{0,20}squad/, compare: /compare.{0,20}(dates?|range)|date ranges?/, recap: /training effectiveness/, notes: /team notes?/, teamtabs: /(team|club) page.{0,25}tabs?|tabs? on (my |the )?(team|club) page/, livebar: /live games? bar|games? bar/,
    grades: /grade colou?rs?|skill colou?rs?|colou?red (skills?|numbers?)/, sqcards: /names? (scroll|stay)|squad.{0,20}scroll/, mdock: /clubs? dock|\bdock\b/, cd: /count ?down|when.{0,15}can play again/, cdding: /\b(chimes?|sounds?|ding|beep)\b(?!.*box).{0,30}(play|game|ready)|(play|game).{0,20}\b(chime|ding|beep)\b/, skinbtn: /\bskins?\b/, radio: /\bradio\b|mack|dewey/, optimizer: /optimi[sz]er/, rotate: /rotate bench/, builder: /lineup builder|drag.{0,12}(drop|lineup)/,
    box: /box ?scores?/, boxpop: /box ?scores?.{0,25}(pop|alert|corner|ready)/, boxding: /\b(chimes?|sounds?|ding)\b.{0,25}box ?score|box ?score.{0,25}\b(chimes?|sounds?|ding)\b/, boxnote: /(desktop|windows|mac|browser) notif|notif.{0,25}box ?score/, gtidy: /game cards?|tidy/, mcast: /mini smallcast|smallcast.{0,20}phone/, cast: /small ?cast|play.by.play|line score/, daynite: /day.{0,6}night|(dark|light) mode (button|switch|toggle)/, vinwings: /\bwings\b/, castwings: /around the league|side (panels?|columns?)|\bwings\b/, gstars: /star rows?|(row|line) of stars|stars? (rating|number)/, ptags: /pitcher (chip|tag|mark|badge)s?/,
    tboard: /trainer board/, trails: /side rails?|\brails?\b/, tnames: /name ?tags?|names? (over|above|on) (his|their|the|my)/, stpp: /st ?\+\+|more menu/, stchalk: /chalk/, trnlook: /trainer.{0,25}(dark|white|bright|look)/, fitscreen: /fit to (my )?screen|fit button/, nochase: /chas(e|ing) (the )?balls?/, bumprest: /replaced man/, keeprest: /tired men|(leave|come out of|out of) (the )?rest/, fun: /fun mode/, dkslim: /panel under|autotrain panel/, awake: /(screen|phone).{0,25}(sleep|lock|turn(s|ed)? off|go(es|ing) (dark|black|off))/, phdt: /deluxe trainer.{0,20}(layout|phone)|phone layout/, phst: /standard trainer.{0,20}(layout|phone)/, trnzoom: /(size|zoom) button/,
    batstats: /batting (stats|average)|\baverages?\b.{0,20}trainer/, keepp: /keep (player|him|my pitcher).{0,12}pitcher/, speed: /trainer speed|speed (button|setting).{0,15}trainer|silent film|star trek/, tpalert: /\btp\b.{0,25}\b(alert|warn|heads|chime|ding|empty|low)|(alert|warn|tell me).{0,25}\btp\b/, bgtrain: /background|(stops?|stopped|pauses?) (training )?when.{0,30}(tab|away|switch|leave|minimi)/, pitchln: /pitch (type|line)|(kind|type) of pitch|where it crossed/, flight: /ball flight|exit (speed|velo)|how far|\b(homers?|home runs?|hrs?)\b.{0,15}distance|launch angle/, hrboard: /longest (homer|home run)/,
    kcards: /k korner|\bks?\b (on|hang)|strikeout cards?/, kboth: /(visitor|visiting|away|both).{0,20}k korner|k korner.{0,45}(visitor|visiting|away|both)/, bobble: /bobble/, charge: /challenge links?/, live: /tournaments? (button|chip)/, cchat: /chat (chip|button|window|bubble)|\bchat\b.{0,15}(gone|missing|every page)/, supsug: /super suggester|ask me (more|questions)/
  };
  // on = something is hidden or held back
  var HIDES = {
    spdhide: /speed buttons?|\b[1-8] ?[x×]\b|\b(2|3|4|5|8)x\b/, cdhide: /(?<!box ?)\bscores?.{0,30}(hidden|hid|blank|missing|gone|covered|not show|don'?t (see|show))|(can'?t|don'?t) see.{0,12}(?<!box ?)\bscores?/, freeze: /(record|stats?|standings?).{0,40}(stuck|frozen|old|wrong|not updat|didn'?t (update|change)|behind|late)/, noflags: /\bflags?\b/, nokits: /(team|club).?colou?r badges?|round badges?/, sbsnout: /(my|our) (club|team|game)s?.{0,30}(sbsn|video|recap)/,
    onetab: /(two|second|both|2|other) (tabs?|trainers?|windows?)|trainer.{0,20}(paused|pauses)/, nofs: /full ?screen/, wlive: /(jump|hop|skip)(s|ped)? (ahead|to (the )?live|forward)/, uniclash: /(wrong|different|not my|changed).{0,15}(uniform|colou?r|jersey)s?|(uniform|jersey)s?.{0,20}(wrong|different|changed|not my)/, pinall: /(magnet|won'?t move|stuck in place|all pinned|everyone.{0,10}pinned)/, keeprest: /(stuck|stay(s|ing)?) in (the )?rest|won'?t (leave|come out)/, grumpy: /pop.?ups?.{0,20}(gone|stopped|missing|never|don'?t|no longer)|no (more )?pop.?ups?/, vintage: null
  };
  // which 🔕 kind belongs to which switch
  var POP = { tnpromo: 'tnp', wnpop: 'new', sbsn: 'sbsn', chnudge: 'chn', sbsnask: 'want', cfbpop: 'cfb', clans: 'clan', clipnudge: 'clip', sky: 'sky', boxpop: 'boxpop', supsug: 'ssq' };
  var UNWANTED = /annoy|too (many|much|big)|in (the|my) way|cover(s|ing|ed)?\b|block(s|ing)?\b|(turn|shut|switch).{0,12}off|get rid|(don'?t|do not|didn'?t) (want|like|need)|hate|keeps? (pop|show|com|ask|open|play)|\bstop\b|remove|hide|distract|by itself|on its own/;
  var MISSING = /can'?t (see|find|get)|(don'?t|doesn'?t|didn'?t) (see|show|have|work|appear)|missing|gone|disappear|not (there|show|work)|isn'?t (there|show|work)|where (is|are|did)|no longer|used to|stopped/;
  var GONE = /gone|disappear|no longer|used to|stopped|anymore|any more/;
  function find(text, kind, set, pops) {
    var t = String(text || '').toLowerCase().replace(/[\u2018\u2019]/g, "'"), out = [], by = {}, muted = {};
    if (t.length < 8 || !set || !set.length) return out;
    set.forEach(function (x) { by[x[0]] = x; }); (pops || []).forEach(function (x) { muted[x[0]] = x[1]; });
    var bad = UNWANTED.test(t) && !MISSING.test(t);
    var add = function (o, m, k) { o.w = (m ? m[0].length : 0) + (o.kind === 'hides' ? 20 : 0); o.id = k + ':' + o.kind; out.push(o); };
    set.forEach(function (x) {
      var k = x[0], isOn = !!x[2], m;
      if (HIDES[k] && isOn && (m = HIDES[k].exec(t))) return add({ kind: 'hides', k: k, name: x[1], to: false }, m, k);
      if (!R[k] || !(m = R[k].exec(t))) return;
      if (x[4] === 'na') return kind === 'old' || bad ? 0 : add({ kind: 'na', k: k, name: x[1] }, m, k);
      if (bad) return isOn && !HIDES[k] ? add({ kind: 'offer', k: k, name: x[1], to: false }, m, k) : 0;   // it's on and they're tired of it
      if (x[4] === 'g' && by.grumpy) return add({ kind: 'grumpy', k: 'grumpy', name: by.grumpy[1], about: x[1], to: false }, m, k);
      if (!isOn && !x[3] && kind !== 'idea' && GONE.test(t)) return;   // it comes switched off, so that isn't why something went away
      if (!isOn) return add({ kind: 'off', k: k, name: x[1], to: true }, m, k);
      if (POP[k] && muted[POP[k]]) return add({ kind: 'mute', pop: POP[k], name: x[1] }, m, k);
    });
    out.sort(function (a, b) { return b.w - a.w; });
    return out.slice(0, 2);
  }
  // is version b newer than a? (1.343.0 vs 1.346.0)
  function newer(a, b) { var x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (var i = 0; i < 3; i++) { if ((y[i] || 0) !== (x[i] || 0)) return (y[i] || 0) > (x[i] || 0); } return false; }
  root.SBHints = { find: find, newer: newer, keys: Object.keys(R).concat(Object.keys(HIDES)) };
})(typeof window !== 'undefined' ? window : globalThis);
