// 🎁 Donated-ticket draw page (docs/cards/gifts/admin/) on stand-in data: node tools/gifts-draw-test.mjs   (needs playwright)
import { createServer } from 'http'; import { readFile } from 'fs/promises'; import { createRequire } from 'module'; import { execSync } from 'child_process';
const req = createRequire(import.meta.url); let pw; for (const p of ['playwright', 'playwright-core', execSync('npm root -g').toString().trim() + '/playwright']) try { pw = req(p); break; } catch (e) { }
const root = new URL('../docs', import.meta.url).pathname, srv = createServer(async (q, r) => { try { let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; const b = await readFile(root + u); r.setHeader('content-type', u.endsWith('.html') ? 'text/html' : u.endsWith('.css') ? 'text/css' : 'application/json'); r.end(b); } catch (e) { r.statusCode = 404; r.end(); } }).listen(0);
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
const own = (k, n, ...t) => ({ k, n, teams: t.map((id) => ({ id, n: 'Club ' + id })) }), IN = Date.parse('2026-12-24T03:00:00Z');
const owners = [own('s', 'Slip', 1552, 1008), own('a', 'Ann', 11, 12), own('b', 'Bo', 21), own('c', 'Cy', 31), own('d', 'Bo', 41)];
const tk = (id, label, from, at = IN) => ({ id, label, owner: 'Donor' + from, team: 'Club ' + from, from, at });
const tickets = [tk('1', 'Quick Train: Pitching', 11), tk('2', 'Balance', 21), tk('3', 'Holiday', 99), tk('4', 'Deluxe Trainer', 31), tk('5', 'Old one', 11, IN - 9e8), tk('6', 'Too late', 11, Date.parse('2026-12-25T17:00:00Z')), tk('7', 'Notebox', 99)];
const b = await pw.chromium.launch();
async function open(now, w = 1100) {
  const p = await b.newPage({ viewport: { width: w, height: 900 } }), S = { cards: [] };
  p.setDefaultTimeout(5000); p.on('pageerror', (e) => ok(false, 'page error ' + e.message)); await p.clock.setFixedTime(new Date(now));
  await p.route('https://**', (r) => /vault\.json/.test(r.request().url()) ? r.fulfill({ headers: { 'access-control-allow-origin': '*' }, json: { tickets } }) : r.abort());
  await p.route(/vault\.json/, (r) => r.fulfill({ headers: { 'access-control-allow-origin': '*' }, json: { tickets } }));
  await p.route('**/owners/owners.json', (r) => r.fulfill({ json: { owners } }));
  await p.route('**/cards/fix', (r) => { const o = r.request().postDataJSON(), list = () => r.fulfill({ json: { ok: true, list: S.cards } });
    if (o.key !== 'good') return r.fulfill({ status: 403, json: { error: 'Wrong admin key.' } });
    if (o.do === 'all') return r.fulfill({ json: { ok: true, all: [{ id: 'x', set: 'DT', name: 'Newbie <b>', what: 'needs one' }, { id: 'y', set: 'TS', name: 'Other', what: 'fix' }] } });
    if (o.do === 'tkpool') return r.fulfill({ json: { ok: true, list: o.cursor ? [{ id: 'p5', club: '12' }, { id: 'p1', club: '11' }, { id: 'p4', club: '31' }] : [{ id: 'p1', club: '11' }, { id: 'p2', club: '21' }, { id: 'p3', club: '1008' }], cursor: o.cursor ? '' : 'c2' } });
    if (o.do === 'tkgive') { if (S.cards.some((c) => c.tid === o.tid)) return r.fulfill({ json: { error: 'dup' } }); S.cards = [...S.cards, { ...o, id: 'i' + o.tid }]; }
    if (o.do === 'tkdrop') S.cards = S.cards.map((c) => c.id === o.id ? { ...c, void: 1 } : c);
    list(); });
  S.rec = {}; await p.route(/workers\.dev\/vault$/, (r) => { const o = r.request().postDataJSON(); if (o.do === 'hold') { if (o.on) S.rec[o.tid] = { hold: 1 }; else delete S.rec[o.tid]; } r.fulfill(o.key === 'good' ? { json: { ok: true, rec: S.rec } } : { status: 403, json: { error: 'Wrong admin key.' } }); });
  await p.goto('http://localhost:' + srv.address().port + '/cards/gifts/admin/'); return [p, S];
}
let [p] = await open('2026-12-25T17:30:00Z'); await p.fill('#k', 'bad'); await p.click('#go'); await p.waitForSelector('#msg .err'); ok((await p.textContent('#msg')).includes('Wrong admin key'), 'wrong key is refused');
await p.fill('#k', 'good'); await p.click('#go'); await p.waitForSelector('#dr'); ok(await p.isDisabled('#dr'), 'no draw before 1:15 PM Eastern'); await p.close();
const wins = {};
for (let i = 0; i < 12; i++) {
  const [p, S] = await open('2026-12-25T18:16:00Z', i ? 1100 : 390); await p.fill('#k', 'good'); await p.click('#go'); await p.waitForSelector('#dr');
  if (!i) { await p.click('[data-h="7"]'); await p.waitForFunction(() => /Notebox/.test(document.querySelector('#dts').textContent) && !/Notebox/.test(document.querySelector('#draw').textContent)); ok(S.rec[7].hold === 1, 'a ticket saved for a new owner leaves the draw'); await p.click('#dts [data-h="7"]'); await p.waitForFunction(() => /Notebox/.test(document.querySelector('#draw').textContent)); ok(!S.rec[7], 'and can be put back'); }
  if (!i) { const t = await p.textContent('#draw'); if (!/Pitching/.test(t)) console.log(t, await p.textContent('#msg')); ok(/Pitching/.test(t) && /Notebox/.test(t) && !/Old one|Too late|Deluxe/.test(t), 'only tickets from the window, no Deluxe Trainers'); ok((await p.innerHTML('#sug')).includes('Newbie &lt;b&gt;') && !(await p.textContent('#sug')).includes('Other'), 'suggestions listed, safely'); }
  await p.click('#dr'); await p.waitForSelector('#ok'); if (!i) { ok(S.cards.length === 0, 'winners are shown before any card goes out'); await p.screenshot({ path: '/tmp/ga.png', fullPage: true }); ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'fits a phone'); }
  await p.click('#ok'); await p.waitForFunction(() => /cards given/.test(document.querySelector('#msg').textContent));
  const g = S.cards, o = (c) => (owners.find((x) => x.teams.some((t) => String(t.id) === c.club)) || {}).k; g.forEach((c) => { wins[o(c)] = (wins[o(c)] || 0) + 1; });
  if (g.length !== 4 || g.some((c) => o(c) === 's') || g.some((c) => c.tid === '1' && o(c) === 'a') || g.some((c) => c.tid === '2' && o(c) === 'b') || new Set(g.map(o)).size !== 3 || g.some((c) => c.src !== 'xmas' || !c.by)) ok(false, 'draw rules ' + JSON.stringify(g.map((c) => [c.tid, c.club])));
  if (!i) {
    await p.fill('#d0', 'Bo'); await p.click('[data-d]'); ok(/More than one/.test(await p.textContent('#s0')), 'two owners with one name need the club ID');
    await p.fill('#d0', 'cy'); await p.click('[data-d]'); await p.click('#s0 button'); await p.waitForFunction(() => /0 to give/.test(document.querySelector('#dts').textContent)); ok(S.cards.some((c) => c.tid === '4' && c.club === '31' && c.why === "Slip's pick"), 'Deluxe Trainer goes to the owner picked');
    await p.click('[data-x="i4"]'); await p.waitForFunction(() => /1 to give/.test(document.querySelector('#dts').textContent)); ok(true, 'a card can be taken back');
  }
  await p.close();
}
ok(wins.a && wins.b && wins.c, '12 draws: everyone gets one first, never their own, never Slip ' + JSON.stringify(wins));
await b.close(); srv.close(); process.exit(bad ? 1 : 0);
