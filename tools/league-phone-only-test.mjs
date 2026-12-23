// 📧 Lockout League emails and SB Alerts' "phone only" (Tournament Central 4.49). Runs the real script with a pretend sheet:
// nothing is sent. Run from the repo root: node tools/league-phone-only-test.mjs
import fs from "node:fs"; import vm from "node:vm";
const ctx = vm.createContext({ console, Date, JSON, Math, Utilities: { formatDate: () => "" } });
vm.runInContext(fs.readFileSync("tournament-script/SmallBallTournament.gs", "utf8"), ctx);
const run = (code) => vm.runInContext(code, ctx);
let fails = 0; const ok = (c, what) => { console.log((c ? "✅ " : "❌ ") + what); if (!c) fails++; };
run(`var ALR = [], SENT = [], BROKEN = false, REP = { City: 'Atlanta', ClubID: '11', Email: 'Fan@example.com', EmailOK: 'yes', NotifyEmail: 'yes' };
  alTab_ = () => { if (BROKEN) throw new Error('no tab'); return { rows: ALR }; };
  lgCity_ = () => ({ id: 'atl', team: 'Atlanta Braves', city: 'Atlanta' }); lgSend_ = () => {}; log_ = () => {};
  lgKey_ = () => 'k'; lgRepsX_ = () => ({ rows: [REP] }); lgFinalsOn_ = () => true; lgTrial_ = () => false; lgPerDay_ = () => 3; chBox_ = () => ''; chSubs_ = () => ({});
  lgSendMail_ = (to, subj) => { SENT.push(subj); return true; };`);
// how many of each kind of league email go out for this SB Alerts row (null = not signed up) and league switch
const sent = (noMail, league = "yes", broken = false) => run(`(() => {
  LG_AL_ROWS_ = null; BROKEN = ${broken}; REP.NotifyEmail = '${league}'; SENT = [];
  ALR = ${noMail === null ? "[]" : `[{ Email: 'fan@example.com', Clubs: '11', On: 'yes', Push: 'mdcft', NoMail: '${noMail}' }]`};
  const O = lgMailOwners_([REP]);
  lgGameMail_({ Home: 'Atlanta', Away: 'Boston', Start: String(Date.now() - 36e5), Days: '[{}]' }, [REP], [{ gid: '1', t: Date.now(), by: '11', vs: '22', br: 5, vr: 2, side: 'h', ok: 1 }]);
  const game = SENT.length; SENT = [];
  lgFAPost_([{ r: REP, c: { team: 'Atlanta Braves' } }], 0, true);
  return [O.length, O.length && O[0].daily ? 1 : 0, game, SENT.length, lgOwnerNoteList_().length, lgNote2List_().length, lgRepView_(REP).sbaOff ? 1 : 0].join('');
})()`);
const ALL = run("AL_WAYS_");
ok(sent(null) === "1111110", "not in SB Alerts: every league email goes: " + sent(null));
ok(sent("") === "1111110", "SB Alerts with emails on: every league email goes");
ok(sent(ALL.slice(1)) === "1111110", "one kind of email still on: league emails go");
ok(sent(ALL) === "0000001", "phone only: no league email, and the league page is told: " + sent(ALL));
ok(sent([...ALL].reverse().join("")) === "0000001", "the order of the letters doesn't matter");
ok(sent("", "no") === "0000000", "league emails off in the league itself: none");
ok(sent("", "series") === "1001110", "series emails only: no daily or game emails: " + sent("", "series"));
ok(sent(ALL, "yes", true) === "1111110", "Email Alerts tab can't be read: the league's own switch decides");
run("SENT = []; lgSendCode_('fan@example.com', '123456', 'x')"); ok(run("SENT.length") === 1, "sign-in codes always go");
console.log(fails ? fails + " failed" : "All good"); process.exit(fails ? 1 : 0);
