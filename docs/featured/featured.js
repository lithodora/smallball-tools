// 🌐 Featured tournaments and leagues: shared helpers. Every bit of listing text goes on the page as text, never as HTML.
const BOT = 'https://smallball-bot.bamafan425.workers.dev';
const FAPI = BOT + '/featured/';
const FSITE = new URL('./', document.currentScript.src).href;   // docs/featured/
const $ = (s, r) => (r || document).querySelector(s);
function el(tag, attrs, kids) {
  const e = document.createElement(tag);
  Object.entries(attrs || {}).forEach(([k, v]) => {
    if (v == null || v === false) return;
    if (k === 'text') e.textContent = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
  });
  [].concat(kids || []).forEach((k) => k != null && k !== false && k !== '' && e.append(k.nodeType ? k : document.createTextNode(String(k))));
  return e;
}
async function getJ(path) { const r = await fetch(FAPI + path + '?t=' + Date.now()); if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'HTTP ' + r.status); return r.json(); }
async function postJ(path, body) {
  const r = await fetch(FAPI + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).catch(() => null);
  const o = r ? await r.json().catch(() => ({ error: 'The bot didn\'t answer. Try again in a minute.' })) : { error: 'Couldn\'t reach the bot. Check your connection and try again.' };
  if (!r || !r.ok || o.error) throw new Error(o.error || 'HTTP ' + r.status);
  return o;
}
function msg(where, text, ok) { where.replaceChildren(text ? el('div', { class: 'msg ' + (ok ? 'ok' : 'err'), role: ok ? 'status' : 'alert', text }) : ''); }
function paras(text) { return String(text || '').split(/\n{2,}/).filter(Boolean).map((p) => { const e = el('p'); p.split('\n').forEach((l, i) => { if (i) e.append(el('br')); e.append(l); }); return e; }); }
const kindName = (k, plural) => (k === 'league' ? 'league' : 'tournament') + (plural ? 's' : '');
const day = (ms) => new Date(ms).toLocaleDateString([], { month: 'short', day: 'numeric', year: new Date(ms).getFullYear() === new Date().getFullYear() ? undefined : 'numeric' });
const ymd = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? day(new Date(+m[1], +m[2] - 1, +m[3]).getTime()) : ''; };
// End of the chosen day, on this computer's clock.
const endOfDay = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3], 23, 59, 0).getTime() : 0; };
const toYmd = (ms) => { const d = new Date(ms); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const FIELDS = ['name', 'org', 'link', 'discord', 'when', 'starts', 'ends', 'stars', 'entry', 'about', 'logo'];
// A listing's logo: its picture if it has one, else its initials. A picture that won't load falls back to initials too.
function initials(name) {
  const w = String(name || '').replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  return (w.length > 1 ? w.slice(0, 3).map((x) => x[0]).join('') : (w[0] || '?').slice(0, 3)).toUpperCase();
}
function logoBox(l, src) {
  const box = el('div', { class: 'flogo', 'aria-hidden': 'true' }), pic = src === undefined ? l.pic : src;
  const mono = () => { box.replaceChildren(initials(l.name)); box.classList.add('mono'); };
  if (pic) { const im = el('img', { src: pic, alt: '', referrerpolicy: 'no-referrer', loading: 'lazy' }); im.addEventListener('error', mono); box.append(im); } else mono();
  return box;
}
// Turn a picture file into a 256×256 PNG (the whole logo fits inside, nothing cut off). Calls back with a data URL.
function makePic(file, done, fail) {
  const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 256;
    const k = Math.min(256 / img.width, 256 / img.height), w = Math.round(img.width * k), h = Math.round(img.height * k);
    cv.getContext('2d').drawImage(img, (256 - w) / 2, (256 - h) / 2, w, h);
    URL.revokeObjectURL(url);
    const d = cv.toDataURL('image/png');
    if (d.length > 270000) return fail('That picture is too detailed to save. Try a simpler one.');
    done(d);
  };
  img.onerror = () => fail('That file isn\'t a picture this browser can read.');
  img.src = url;
}

// One listing card (public page, the owner's preview and the admin page all use it).
function card(l, extra) {
  const dates = [l.starts && 'Starts ' + ymd(l.starts), l.ends && 'Ends ' + ymd(l.ends)].filter(Boolean).join(' · ');
  return el('article', { class: 'fcard', id: 'l-' + l.id }, [
    el('div', { class: 'ftop' }, [logoBox(l), el('span', { class: 'pill ' + (l.kind === 'league' ? 'lg' : 'tn'), text: l.kind === 'league' ? 'League' : 'Tournament' }),
      l.stars ? el('span', { class: 'pill st', text: l.stars }) : '']),
    el('h3', { text: l.name }),
    l.org ? el('p', { class: 'org', text: 'Run by ' + l.org }) : '',
    l.when || dates ? el('p', { class: 'when', text: [l.when, dates].filter(Boolean).join(' · ') }) : '',
    l.entry ? el('p', { class: 'entry', text: l.entry }) : '',
    l.about ? el('div', { class: 'about' }, paras(l.about)) : '',
    el('div', { class: 'cta' }, [
      l.link ? el('a', { class: 'btn sm go', href: l.link, target: '_blank', rel: 'noopener nofollow ugc', text: l.kind === 'league' ? 'Join or learn more' : 'Sign up or learn more' }) : '',
      l.discord ? el('a', { class: 'btn sm line', href: l.discord, target: '_blank', rel: 'noopener nofollow ugc', text: '💬 Their Discord' }) : '']),
    extra || '']);
}

// The site's drop-down menus.
(function () { if (window.SBMenus) return; const s = document.createElement('script'); s.src = new URL('../assets/menus.js?v=20261222th', FSITE).href; document.head.appendChild(s); })();
