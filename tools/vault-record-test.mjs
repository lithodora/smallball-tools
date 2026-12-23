// 🏦 The Prize Vault record through the real tournament script (vaultTick_) on a pretend tray: node tools/vault-record-test.mjs
import fs from 'node:fs'; import vm from 'node:vm';
const src = fs.readFileSync('tournament-script/SmallBallTournament.gs', 'utf8'); let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
let now = Date.UTC(2026, 11, 24), tray = [], cap = 9000, reads = 0; const props = { GITHUB_TOKEN: 'x' }, saved = {};
class FD extends Date { constructor(...a) { a.length ? super(...a) : super(now); } static now() { return now; } }
const resp = (c, b) => ({ getResponseCode: () => c, getContentText: () => JSON.stringify(b) });
const ctx = { console, Date: FD, Utilities: { sleep() { }, computeDigest: (a, b) => b, base64Encode: (x) => String(x), DigestAlgorithm: {}, Charset: {} },
  PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => (k in props ? props[k] : null), setProperty: (k, v) => { if (Buffer.byteLength(String(v)) > cap && k.startsWith('VAULT')) throw new Error('Argument too large: value'); props[k] = String(v); }, deleteProperty: (k) => { delete props[k]; } }) },
  UrlFetchApp: { fetch: (u, o) => { if (/api\.github/.test(u)) { if ((o.method || 'get') === 'get') return resp(200, { sha: 'x' }); saved[u.split('/contents/')[1]] = JSON.parse(JSON.parse(o.payload).content); return resp(200, {}); }
    const m = /teams\/(\d+)\/profile/.exec(u); if (m[1] === '1552') { reads++; return resp(200, { mine: true, owner_nick: 'Slip', name: 'Vault', inventory: { tickets: tray } }); } return resp(200, { owner_nick: 'Owner' + m[1] }); } } };
vm.createContext(ctx); vm.runInContext(src + ';cfg_ = () => ({}); sbCookie_ = () => "c"; log_ = () => {}; TICK = (f) => vaultTick_(f); GET = () => vaultLedGet_(PropertiesService.getScriptProperties());', ctx);
const tk = (id, from, kind = 'qt', arg = 'pitch_skill') => ({ ticket_id: id, kind, arg, gift_from: from, gift_from_name: 'Club ' + from, granted_at: new Date(now).toISOString() });
// the old one-property ledger, with a ticket already given out
props.VAULT_LEDGER = JSON.stringify({ 1: { label: 'Balance', tier: 2, from: 7, owner: 'Ann', team: 'Aces', by: 'Ann · Aces', at: 5 }, 2: { label: 'Lefty', tier: 2, from: 7, owner: 'Ann', team: 'Aces', by: 'Ann · Aces', at: 4, out: 9 } });
const before = props.VAULT_LEDGER; tray = [{ ...tk(1, 7, 'balance') }, tk(3, 8)];
ok(vm.runInContext('TICK(false)', ctx) === '', 'first look works'); let L = saved['docs/vault/log.json'].log, V = saved['docs/vault/vault.json'];
ok(L.length === 3 && L.find((x) => x.id === '2').out === 9 && L.find((x) => x.id === '1').owner === 'Ann' && L.find((x) => x.id === '3').owner === 'Owner8', 'old history carried over, new gift added'); ok(V.tickets.length === 2 && V.given.length === 1, 'the Vault file is unchanged in shape');
const r0 = reads; now += 5 * 60000; vm.runInContext('TICK(false)', ctx); ok(reads === r0, 'not read again within 9 minutes');
now += 5 * 60000; tray = [tk(3, 8)]; vm.runInContext('TICK(false)', ctx); L = saved['docs/vault/log.json'].log; ok(reads === r0 + 1 && L.find((x) => x.id === '1').out === now, 'a ticket that leaves gets its time out');
now += 10 * 60000; tray = Array.from({ length: 200 }, (_, i) => tk(100 + i, 900 + (i % 5), 'qt', 'swing_power')); ok(vm.runInContext('TICK(false)', ctx) === '' && saved['docs/vault/log.json'].log.length === 203, '200 tickets fit (one property would not hold them)');
ok(Object.keys(vm.runInContext('GET()', ctx)).length === 203 && props.VAULT_LEDGER === before, 'read back whole; the old property is kept');
props.VAULT_LED_a_0 = props.VAULT_LED_b_0 = '{broken'; const n = JSON.stringify(props); now += 10 * 60000; ok(/could not be read/.test(vm.runInContext('TICK(false)', ctx)) && props.VAULT_LED === JSON.parse(n).VAULT_LED, 'a damaged ledger is never overwritten');

// the bot's /vault and the two pages (needs playwright)
import { createRequire } from 'node:module'; import { execSync } from 'node:child_process';
const { default: BOT } = await import('../discord-bot/worker.js'), rq = createRequire(import.meta.url); let pw; for (const m of ['playwright', 'playwright-core', execSync('npm root -g').toString().trim() + '/playwright']) try { pw = pw || rq(m); } catch (e) { }
const card = (id, tid, x) => ({ id, tid, club: '11', clubName: 'Aces', what: 'Balance', src: 'tour', why: 'Champion', tour: 'Test Cup', at: 5, ...x });
const kv = { 'cards:tk:a': card('a', '1', { sent: 9 }), 'cards:tkg:a': 'b1', 'cards:tkr:a': { to: '12', at: 6 }, 'cards:tk:b': card('b', '2'), 'cards:tk:c': card('c', '3'), 'cards:tkg:c': 'b2', 'cards:tkr:c': { regift: 'pick', who: 'something rude', at: 6 }, 'cards:tk:d': card('d', '9', { void: 1 }) };
for (const k in kv) if (typeof kv[k] !== 'string') kv[k] = JSON.stringify(kv[k]);
const env = { SHARED_SECRET: 's', CLANS: { get: async (k) => kv[k] ?? null, put: async (k, v) => { kv[k] = v; }, list: async ({ prefix }) => ({ keys: Object.keys(kv).filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }) } };
const api = async (path, o) => (await BOT.fetch(new Request('https://bot.test' + path, o ? { method: 'POST', body: JSON.stringify(o) } : {}), env, { waitUntil() { } })).json();
let G = (await api('/vault')).to; ok(G[1].s === 'sent' && G[1].club === '12' && G[1].why === 'Champion · Test Cup', 'a sent card shows who got it and why'); ok(G[2].s === 'card' && !G[2].club && !G[2].why, 'an unopened card keeps the surprise'); ok(G[3].regift && !JSON.stringify(G).includes('rude') && !G[9], 'typed regift names are never public; a card taken back is gone');
ok((await api('/vault', { do: 'to', key: 'x', tid: '4', club: '1' })).error === 'Wrong admin key.', 'wrong key refused'); ok((await api('/vault', { key: 's', do: 'to', tid: '4' })).error, 'needs a name');
await api('/vault', { key: 's', do: 'hold', tid: '5', on: 1 }); G = (await api('/vault')).to; ok(G[5].hold === 1, 'a saved ticket says so');
const logf = { log: [['1', 'Balance', 9], ['2', 'Holiday'], ['3', 'Name Changer', 8], ['4', 'Stadium: <b>Park</b>', 7], ['5', 'Lefty'], ['6', 'Notebox']].map(([id, label, d]) => ({ id, label, tier: 2, owner: 'Ann', team: 'Aces', from: 11, at: Date.UTC(2026, 11, 5), ...(d ? { out: Date.UTC(2026, 11, d) } : {}) })) };
const br = await pw.chromium.launch(), T = { html: 'text/html', css: 'text/css', js: 'text/javascript' };
for (const w of [390, 1100]) {
  const p = await br.newPage({ viewport: { width: w, height: 900 } }); p.setDefaultTimeout(5000); p.on('pageerror', (e) => ok(false, 'page error ' + e.message));
  await p.route('**/*', async (r) => { const q = r.request(), u = new URL(q.url()), H = { 'access-control-allow-origin': '*' };
    if (/log\.json/.test(u.pathname)) return r.fulfill({ headers: H, json: logf }); if (/vault\.json/.test(u.pathname)) return r.fulfill({ headers: H, json: { updated: Date.now(), club: { id: 1552, name: 'Vault' }, tickets: [], donors: [] } });
    if (/workers\.dev$/.test(u.host)) return q.method() === 'OPTIONS' ? r.fulfill({ status: 204, headers: { ...H, 'access-control-allow-headers': '*' } }) : r.fulfill({ headers: H, json: await api(u.pathname, q.postDataJSON()) });
    if (u.host !== 'smallball.club') return r.abort(); let f = 'docs' + u.pathname; if (f.endsWith('/')) f += 'index.html'; return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: T[f.split('.').pop()] || 'application/json' }) : r.fulfill({ status: 404 }); });
  await p.goto('https://smallball.club/vault/'); await p.waitForFunction(() => /#12/.test(document.querySelector('#rows').textContent)); const t = await p.textContent('#rows');
  ok(/6 in, 3 given out, 3 in the Vault/.test(await p.textContent('#rsum')) && /Saved for a new owner/.test(t) && /waiting to be opened/.test(t) && /Stadium: <b>Park/.test(t), w + 'px: the public record adds up'); ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'and fits');
  await p.click('[data-rf="out"]'); ok(await p.locator('#rows tr').count() === 3, 'the Given out filter works'); await p.click('[data-rf="all"]'); await p.locator('#record').screenshot({ path: '/tmp/rec-' + w + '.png' });
  if (w > 500) { await p.goto('https://smallball.club/vault/admin/'); await p.fill('#k', 's'); await p.click('#go'); await p.waitForSelector('[data-g="4"]'); ok(await p.locator('[data-g]').count() === 2 && /they asked for: something rude/.test(await p.textContent('#todo')), 'only tickets with no name are left to fill in');
    await p.fill('[data-w="4"]', '1395'); await p.fill('[data-y="4"]', 'Slow Pitch champion'); await p.click('[data-g="4"]'); await p.waitForSelector('[data-u="4"]'); G = (await api('/vault')).to; ok(G[4].club === '1395' && G[4].why === 'Slow Pitch champion', 'what Slip fills in shows on the public page'); await p.screenshot({ path: '/tmp/recadm.png', fullPage: true }); }
  await p.close();
}
await br.close(); process.exit(bad ? 1 : 0);
