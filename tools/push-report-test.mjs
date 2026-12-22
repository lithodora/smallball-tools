// 📲 Checks that Tournament Central logs refused phone alerts (pushTo_) and that the health report counts them.
// No network, no Sheet.  node tools/push-report-test.mjs [file.gs]
import fs from 'node:fs'; import vm from 'node:vm';
const src = fs.readFileSync(process.argv[2] || 'tournament-script/SmallBallTournament.gs', 'utf8');
let bot = {}, code = 200, bad = 0, rows = []; const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) bad++; };
const sheet = { getLastRow: () => rows.length + 1, getRange: (r, c, n, w) => ({ getValues: () => rows.slice(r - 2, r - 2 + n).map((x) => x.slice(0, w)) }) };
const props = { getProperty: () => 's', setProperty() { }, deleteProperty() { }, getProperties: () => ({}) };
const ctx = { console, Utilities: { formatDate: (d) => new Date(d).toISOString().slice(0, 10), sleep() { } }, PropertiesService: { getScriptProperties: () => props }, CacheService: { getScriptCache: () => ({ get: () => null, put() { } }) }, LockService: {}, Session: {}, ScriptApp: {}, SpreadsheetApp: {}, FormApp: {}, Logger: console, MailApp: { getRemainingDailyQuota: () => 99 },
  UrlFetchApp: { fetch: () => { if (code === 0) throw new Error('timeout'); return { getResponseCode: () => code, getContentText: () => JSON.stringify(bot) }; } } };
vm.createContext(ctx);
vm.runInContext(src + `
  ;log_ = (a, b, c) => ROWS().push([new Date(), a, b, c]); sheet_ = () => SHEET; alTab_ = () => ({ rows: [] }); odGet_ = () => null; mailViaBot_ = () => true;
  deskHist_ = () => []; deskAgo_ = () => null; deskRsDays_ = () => []; mailCount_ = () => null;
  PUSH = (p) => pushTo_('Fan@Example.com', 'm', p, { title: 't', body: 'b', tag: 'mR1M1' }); REPORT = () => deskReport_('am');`, Object.assign(ctx, { ROWS: () => rows, SHEET: sheet, PUSH: null, REPORT: null }));
bot = { ok: true, app: true, sent: 1, failed: 1, fails: ['Apple 400 BadWebPushTopic'] };
ok(ctx.PUSH(true) === 1 && rows.length === 1 && rows[0][2] === 'Phone alert failed' && /BadWebPushTopic/.test(rows[0][3]), 'a refusal is logged with its reason: ' + (rows[0] || [])[3]);
ok(!/example/i.test(JSON.stringify(rows)), 'no email address in the log line');
bot = { ok: true, app: true, sent: 1, gone: 0 }; ctx.PUSH(true); ok(rows.length === 1, 'a delivered alert (or an older bot) logs nothing');
bot = {}; code = 503; ctx.PUSH(true); ok(rows.length === 2 && /503/.test(rows[1][3]), 'a bot that is down is logged'); ctx.PUSH(false); ok(rows.length === 2, 'an email-only alert is not counted');
code = 0; ok(ctx.PUSH(true) === 0 && rows.length === 3, 'no answer is logged'); code = 200;
rows.unshift([new Date(Date.now() - 2 * 864e5), 'system', 'Phone alert failed', 'old']); rows.push([new Date(), 'system', 'Email alerts', '3 sent']);
let h = ''; try { h = ctx.REPORT().html; } catch (e) { console.log(e.stack.split('\n').slice(0, 4).join('\n')); }
ok(/>3<\/div><div[^>]*>failed 24 h</.test(h), 'the health report shows 3 failed in 24 hours (the 2-day-old one is left out)');
ok(/Phone alert failed<\/b> ×3/.test(h), 'and lists them in the bug report');
console.log(bad ? bad + ' failed' : 'All good'); process.exit(bad ? 1 : 0);
