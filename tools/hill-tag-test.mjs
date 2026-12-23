// Clan tags on the Hill show only where there's room (Slip, Dec 22), on the web page and on the Discord cards.
//   node tools/hill-tag-test.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { clubSvg, setFonts } from '../discord-bot/art/draw.mjs';
const require = createRequire(import.meta.url), ROOT = new URL('..', import.meta.url);

const font = (n) => new Uint8Array(fs.readFileSync(new URL('discord-bot/art/' + n, ROOT))); setFonts(font('AlfaSlabOne-Regular.ttf'), font('BarlowCondensed-ExtraBold.ttf'), font('KitSans-Bold.ttf'), font('KitSans-Regular.ttf'));
// Discord card: the owner's name is drawn the same with or without a clan when the tag doesn't fit
const card = (owner, t) => clubSvg({ id: 1, club: 'Club', owner, look: 'navy', logo: '', man: '', tag: t && { t, a: '#8d0d20', b: '#ffffff' } });
assert.notEqual(card('Slip', 'XsT'), card('Slip', ''), 'a short name has room for the tag');
assert.equal(card('philipgonzales3 the Great', 'XsT'), card('philipgonzales3 the Great', ''), 'a long name goes without');

let pw; for (const p of ['playwright', 'playwright-core', '/opt/npm-tools/node_modules/playwright-core', '/opt/node-tools/node_modules/playwright-core']) { try { pw = require(p); break; } catch (_) { } }
if (!pw) { console.error('playwright not found: the web page part was not run'); process.exit(2); }
const b = await pw.chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}), p = await b.newPage();
const look = { o: 'navy', t: '', c: ['xst', 'XsT', '#111111', '#22cc44'] }, row = (id, name, w) => `<div class="row" id="r${id}" style="width:${w}px;font:20px sans-serif"><span>${name} <small><a class="cid" href="https://play.smallball.com/#/team/${id}">ID ${id}</a></small></span></div>`;
const html = '<!DOCTYPE html><body>' + row(1, 'Slip', 300) + row(2, 'Jacksonyoung', 215) + `<div id="tab" style="display:none">${row(3, 'SwamiSezHey', 200)}</div><script src="/assets/looks.js"></script>`;
await p.route('**/*', (r) => { const u = r.request().url(); return u.endsWith('looks.js') ? r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(new URL('docs/assets/looks.js', ROOT)) }) : u.endsWith('/looks') ? r.fulfill({ json: { clubs: { 1: look, 2: look, 3: look } } }) : r.fulfill({ contentType: 'text/html', body: html }); });
const shown = (id) => p.evaluate((i) => { const t = document.querySelector('#r' + i + ' .lk-tag'); return !!t && t.offsetWidth > 0; }, id), wait = () => p.waitForTimeout(250);
await p.goto('https://x.test/hill/'); await p.waitForSelector('#r1 .lk-w'); await wait();
assert.equal(await shown(1), true, 'room: tag shows'); assert.equal(await shown(2), false, 'tight: tag goes');
assert.match(await p.textContent('#r2 .lk-name'), /^Jacksonyoung$/, 'the name stays');
await p.evaluate(() => { document.querySelector('#r2').style.width = '420px'; document.querySelector('#tab').style.display = ''; }); await wait();
assert.equal(await shown(2), true, 'more room: tag comes back'); assert.equal(await shown(3), false, 'a tab opened later is checked too');
await p.goto('https://x.test/clans/'); await p.waitForSelector('#r2 .lk-w'); await wait();
assert.equal(await shown(2), true, 'other pages keep the tag');
await b.close(); console.log('clan tags on the Hill: all good');
