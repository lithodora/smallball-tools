// 🛡️ Clan HQ: shared helpers for the clan pages. Every bit of clan text is put on the page as text, never as HTML.
const BOT = 'https://smallball-bot.bamafan425.workers.dev';
const CAPI = BOT + '/clans/';
const HQ = new URL('./', document.currentScript.src).href;   // docs/clans/

function el(tag, attrs, kids) {
  const e = document.createElement(tag);
  Object.entries(attrs || {}).forEach(([k, v]) => {
    if (v == null || v === false) return;
    if (k === 'text') e.textContent = v; else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
  });
  [].concat(kids || []).forEach((k) => k != null && k !== false && e.append(k.nodeType ? k : document.createTextNode(String(k))));
  return e;
}
const colors = (c) => ({ '--c1': c.c1 || '#17213a', '--c2': c.c2 || '#facc15' });
function paint(node, c) { Object.entries(colors(c)).forEach(([k, v]) => node.style.setProperty(k, v)); return node; }
function emblem(c, bust) {
  const box = el('div', { class: 'cemb', 'aria-hidden': 'true' });
  if (c.emblem) box.append(el('img', { src: CAPI + c.slug + '.png?v=' + (bust || c.emblem), alt: '' }));
  else box.textContent = monogram(c.tag);
  return box;
}
// Emblem letters: short tags whole (XsT, AcA); longer ones from their words (No-LiMiT- → NoL, SB Devils → SBD).
function monogram(tag) {
  const t = String(tag || ''), alnum = t.replace(/[^A-Za-z0-9]/g, ''), parts = t.split(/[^A-Za-z0-9]+/).filter(Boolean);
  if (alnum.length <= 4) return alnum || '?';
  return (parts.length > 1 ? parts.map((p) => (p.length <= 2 ? p : p[0])).join('') : alnum).slice(0, 4);
}
const tagChip = (c) => paint(el('span', { class: 'ctag', text: c.tag }), c);
async function getJ(path) { const r = await fetch(CAPI + path + (path.includes('?') ? '&' : '?') + 't=' + Date.now()); if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'HTTP ' + r.status); return r.json(); }
async function postJ(path, body) {
  const r = await fetch(CAPI + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const o = await r.json().catch(() => ({ error: 'The bot didn\'t answer. Try again in a minute.' }));
  if (!r.ok || o.error) throw new Error(o.error || 'HTTP ' + r.status);
  return o;
}
function paras(text) { return String(text || '').split(/\n{2,}/).filter(Boolean).map((p) => { const e = el('p'); p.split('\n').forEach((l, i) => { if (i) e.append(el('br')); e.append(l); }); return e; }); }
function msg(where, text, ok) { where.replaceChildren(text ? el('div', { class: 'msg ' + (ok ? 'ok' : 'err'), role: ok ? 'status' : 'alert', text }) : ''); }
const sinceLine = (c) => (c.since ? 'Since ' + c.since : c.status === 'heritage' ? 'Classic era' : 'Founded ' + new Date(c.created || Date.now()).getFullYear());
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
// ✓ Club Kit Verified: the member joined with the Club Kit, which read their own signed-in SmallBall owner page.
const verBadge = (on, short) => (on ? el('span', { class: 'ver', title: 'Joined with the Club Kit, which checked their SmallBall account', text: short ? '✓' : '✓ Club Kit Verified' })
  : el('span', { class: 'unver', title: 'Added by a leader by hand. Joining with the Club Kit and the invite code verifies it.', text: 'not verified yet' }));
const KIT_PAGE = new URL('../club-kit/', HQ).href;

// A clan's card for the HQ directory.
function clanCard(c) {
  const her = c.status === 'heritage';
  const a = paint(el('a', { class: 'ccard' + (her ? ' heritage' : '') + (c.featured && !her ? ' featured' : ''), href: her ? HQ + 'apply/?claim=' + c.slug : HQ + 'clan/?c=' + c.slug }), c);
  const ban = el('div', { class: 'cban ' + (c.style || 'stripes') }, [emblem(c)]);
  if (c.featured && !her) ban.append(el('span', { class: 'feat', text: c.featured }));
  a.append(ban, el('div', { class: 'body' }, [
    el('h3', {}, [tagChip(c), c.name !== c.tag ? c.name : null]),
    c.motto ? el('p', { text: c.motto }) : null,
    el('div', { class: 'meta' }, her
      ? [el('span', { class: 'since', text: sinceLine(c) }), el('span', { class: 'claim', text: '🏛️ Claim this clan →' })]
      : [c.since ? el('span', { class: 'since', text: sinceLine(c) }) : null, el('span', { class: 'pill', text: c.members + ' member' + (c.members === 1 ? '' : 's') }), c.ver ? el('span', { class: 'pill ver', text: '✓ ' + c.ver + ' verified' }) : null, c.recruiting ? el('span', { class: 'pill new', text: 'Recruiting' }) : null]),
  ]));
  return a;
}

// A whole clan page (the clan page, and the editor's preview).
let LOGO_IDX = null;
async function logoIndex() { if (LOGO_IDX) return LOGO_IDX; try { LOGO_IDX = await (await fetch(BOT + '/logos/index.json')).json(); } catch (e) { LOGO_IDX = {}; } return LOGO_IDX; }
function clubChip(cl, logos) {
  const a = el('a', { class: 'club', href: cl.id ? 'https://play.smallball.com/#/team/' + cl.id : null, target: '_blank', rel: 'noopener' });
  a.append(cl.id && logos[cl.id] ? el('img', { src: BOT + '/logos/' + cl.id + '.png?v=' + logos[cl.id], alt: '' }) : el('i', { 'aria-hidden': 'true' }), cl.name || 'Club ' + cl.id);
  return a;
}
async function renderClan(c, mount, bust) {
  const logos = await logoIndex(), her = c.status === 'heritage';
  paint(mount, c); mount.replaceChildren();
  const hero = el('div', { class: 'chero' }, [
    el('div', { class: 'cban ' + (c.style || 'stripes') }, c.featured && !her ? [el('span', { class: 'feat', text: c.featured })] : []),
    el('div', { class: 'top' }, [emblem(c, bust), el('div', {}, [el('h1', { text: c.name || c.tag }), c.motto ? el('p', { class: 'motto', text: c.motto }) : null])]),
    el('div', { class: 'row' }, [tagChip(c), el('span', { class: 'since', text: sinceLine(c) }),
      her ? el('span', { class: 'pill soon', text: 'Waiting to be claimed' }) : el('span', { class: 'pill', text: plural((c.members || []).length, 'member') }),
      !her && (c.members || []).some((m) => m.linked) ? el('span', { class: 'pill ver', text: '✓ ' + c.members.filter((m) => m.linked).length + ' verified' }) : null,
      c.recruiting ? el('span', { class: 'pill new', text: 'Recruiting' }) : null,
      c.discord ? el('a', { class: 'btn sm go', href: c.discord, target: '_blank', rel: 'noopener', text: '💬 Clan Discord' }) : null,
      her ? el('a', { class: 'btn sm gold', href: HQ + 'apply/?claim=' + c.slug, text: '🏛️ Claim ' + c.tag }) : null]),
  ]);
  const main = el('div'), side = el('div');
  if (c.about) main.append(el('div', { class: 'box' }, [el('h3', { text: 'About' })].concat(paras(c.about))));
  if (c.recruiting && c.recruitNote) main.append(el('div', { class: 'box' }, [el('h3', { text: '🔎 Recruiting' }), el('p', { text: c.recruitNote })]));
  (c.sections || []).forEach((s) => main.append(el('div', { class: 'box' }, [s.title ? el('h3', { text: s.title }) : null].concat(paras(s.text)))));
  if ((c.history || []).length) main.append(el('div', { class: 'box' }, [el('h3', { text: 'History' }), el('ul', { class: 'tl' }, c.history.map((h) => el('li', {}, [el('b', { text: h.when }), el('span', { text: h.text })])))]));
  if (!her) {
    const order = ['Leader', 'Co-leader', 'Captain', 'Member', 'Recruit'];
    const mem = (c.members || []).slice().sort((a, b) => order.indexOf(a.rank) - order.indexOf(b.rank));
    side.append(el('div', { class: 'box' }, [el('h3', { text: 'Roster' })].concat(mem.length ? mem.map((m) => el('div', { class: 'mem' }, [
      el('div', { style: { flex: '1' } }, [el('b', { text: m.name }), verBadge(!!m.linked)]),
      el('span', { class: 'rank ' + m.rank, text: m.rank })])) : [el('p', { class: 'empty', text: 'No members listed yet.' })])));
    side.append(el('div', { class: 'box' }, [el('h3', {}, ['🛡️ Join ', tagChip(c)]),
      c.recruiting ? el('p', { text: c.tag + ' is recruiting' + (c.recruitNote ? ' (see above).' : '.') }) : null,
      el('ol', { class: 'steps' }, [
        el('li', {}, ['Get the ', el('a', { href: KIT_PAGE, text: 'Club Kit' }), ' (free, read-only on SmallBall).']),
        el('li', { text: 'Ask the ' + c.tag + ' leader for the invite code' + (c.discord ? ' (their Discord is above).' : ', in the SBTC Discord.') }),
        el('li', { text: 'In the kit: ⚙ Settings → 🛡️ Clan → paste the code → 💾 Save. Your clubs join and you get ✓ Club Kit Verified.' })]),
      el('p', { class: 'note' }, [el('a', { href: HQ + 'me/', text: '🪪 Already in? Open My Clan' })])]));
  } else {
    side.append(el('div', { class: 'box' }, [el('h3', { text: 'Were you there?' }), el('p', { text: 'If you ran or played in ' + c.tag + ' back in the day, claim it to reopen it. Slip checks claims against the old forum archive, then you get a leader key to rebuild the page and roster.' }),
      el('a', { class: 'btn sm gold', href: HQ + 'apply/?claim=' + c.slug, text: '🏛️ Claim ' + c.tag })]));
  }
  if ((c.links || []).length) side.append(el('div', { class: 'box' }, [el('h3', { text: 'Links' })].concat(c.links.map((l) => el('p', {}, [el('a', { href: l.url, target: '_blank', rel: 'noopener nofollow', text: l.label + ' ↗' })])))));
  mount.append(hero, el('div', { class: 'cols' }, [main, side]));
  const hist = await allTime(c); if (hist) main.append(hist);
}
// 📜 Every club that ever carried the clan's tag (heritage.json, gathered from SmallBall's Team Explorer).
let HERITAGE = null;
async function allTime(c) {
  if (HERITAGE === null) { try { const r = await fetch(HQ + 'heritage.json?t=' + Math.floor(Date.now() / 3600e3)); HERITAGE = r.ok ? await r.json() : {}; } catch (e) { HERITAGE = {}; } }
  const all = (HERITAGE && HERITAGE.clans) || {}, key = Object.keys(all).find((k) => k.toLowerCase().replace(/[^a-z0-9]/g, '') === c.slug), rows = key ? all[key] : null;
  if (!rows || !rows.length) return null;
  // Owner names only: no owner numbers, no team names. v2 rows are [name, live]; v1 rows were [id, team, name, ownerId, stars, retiredYear].
  const names = {}, live = {};
  rows.forEach((r) => { const v1 = r.length > 2, n = String((v1 ? r[2] : r[0]) || ''), on = v1 ? !r[5] : !!r[1]; if (!n) return; names[n] = 1; if (on) live[n] = 1; });
  const list = Object.keys(names).sort((a, b) => (live[b] ? 1 : 0) - (live[a] ? 1 : 0) || a.localeCompare(b));
  if (!list.length) return null;
  const det = el('details', { class: 'box' }, [el('summary', { style: 'cursor:pointer;font:400 20px/1.2 var(--slab);color:var(--c2,var(--gold))', text: '📜 All-time roster · ' + plural(list.length, 'owner') })]);
  det.append(el('p', { class: 'note', style: 'margin:8px 0', text: 'Every SmallBall owner who has carried the ' + c.tag + ' tag' + (HERITAGE.at ? ', as of ' + HERITAGE.at : '') + '.' }));
  // Hand-added notes and roles (heritage.json: notes { TAG: text }, roles { TAG: { name: role } }).
  const note = ((HERITAGE.notes || {})[key]) || '', roles = ((HERITAGE.roles || {})[key]) || {};
  if (note) det.append(el('p', { class: 'note', style: 'margin:8px 0;padding:8px 10px;border-left:3px solid var(--c2,var(--gold));background:rgba(255,255,255,.04)', text: note }));
  list.sort((a, b) => (roles[b] ? 1 : 0) - (roles[a] ? 1 : 0));
  det.append(...list.map((n) => el('div', { class: 'mem' }, [el('div', { style: { flex: '1' } }, [el('b', { text: n })]), roles[n] ? el('span', { class: 'rank Leader', text: roles[n] }) : null, live[n] ? el('span', { class: 'rank Member', style: 'margin-left:6px', text: 'Still playing' }) : null])));
  return det;
}

// The site's drop-down menus (one list for the whole site) live in assets/menus.js.
(function () {
  if (window.SBMenus || !document.querySelector('nav.menu')) return;
  const ms = document.createElement('script'); ms.src = new URL('../assets/menus.js?v=20261206f', HQ).href; document.head.appendChild(ms);
})();
