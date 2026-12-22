// 🎰 Draws the Sportsbook channel's pictures. Loaded with draw.mjs, which has the fonts and the text helpers. Test: node tools/hill-book-test.mjs
import { clean, wide, txt, miniSvg } from './draw.mjs';

// ── 🎰 The Sportsbook (Slip, Dec 22: "think about how it would be best done not just the same as these"): a hand-hung scoreboard
// for the odds, paper tickets for the bets, a receipt for the payouts. Everything takes plain values; bad ones just draw blank.
const SVG = (h, defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 ${h}" width="1200" height="${h}"><defs>${defs}</defs>${body}</svg>`;
const list = (v, n) => (Array.isArray(v) ? v : []).slice(0, n);
const pat = (id, w, h, d, more = '') => `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"${more}>${d}</pattern>`;
// Breaks words onto at most two lines; what still doesn't fit is shortened by txt().
function twoLines(s, f, z, max) {
  const w = clean(s, f).split(' '); let a = ''; if (wide(w.join(' '), f) * z * 0.88 <= max) return [w.join(' ')];
  while (w.length && (!a || wide(a + ' ' + w[0], f) * z <= max)) a += (a ? ' ' : '') + w.shift();
  return [a, w.join(' ')].filter(Boolean);
}

// The day's board: { sub: [line, line], ace: [[name, odds, holds, club?, bets on them]], aceNote, props: [[text, yes, no, hit]], fut: [[name, odds]], foot, closed }
export function oddsSvg(b) {
  const CREAM = '#f6efdc', GOLD = '#ffd23f', DIM = '#b9d3c2'; let y = 146, body = '';
  const plate = (x, w, t, c) => `<rect x="${x}" y="${y + 6}" width="${w}" height="64" rx="6" fill="#0a1711" stroke="#547a63" stroke-width="3"/>` + txt(t, { x: x + w / 2, y: y + 53, z: 43, max: w - 16, f: 'slab', c, a: 'middle' });
  const rule = (x, w) => `<path d="M${x} ${y + 77}H${x + w}" stroke="#fff" stroke-opacity=".15" stroke-width="2"/>`;
  const head = (t) => { y += 26; body += txt(t, { x: 46, y: y + 34, z: 36, max: 700, c: GOLD, ls: 3 }); y += 48; };
  const grid = (rows, cols) => { const gap = 36, w = (1112 - gap * (cols - 1)) / cols, pw = cols > 2 ? 160 : 178;
    for (let i = 0; i < rows.length; i += cols) { rows.slice(i, i + cols).forEach((r, k) => { const x = 44 + k * (w + gap), room = w - pw - 14, hold = r[2] ? 124 : 0;
      const nz = Math.max(30, Math.min(46, (room - hold) / Math.max(0.1, wide(clean(r[0], 'cond'), 'cond'))));
      body += txt(r[0], { x, y: y + 54, z: nz, min: 30, max: room - hold }) + (r[2] ? txt('holds it', { x: x + Math.min(room - hold, wide(clean(r[0], 'cond'), 'cond') * nz) + 12, y: y + 54, z: 32, max: 112, c: DIM }) : '') + plate(x + w - pw, pw, r[1], GOLD) + rule(x, w); }); y += 78; } };
  // 🌙 Each man who could be the Ace at midnight, on his own mini owner card. "Anyone else" is a chalk outline.
  let defs = '';
  const cards = (rows) => { const w = 548, h = 104; rows.forEach((r, i) => { const x = 40 + (i % 2) * (w + 24), y0 = y; y += 8; const n = Number(r[4]) || 0, sub = [r[2] ? 'Holds it' : '', n ? n + (n === 1 ? ' bet' : ' bets') : ''].filter(Boolean).join(' · ');
    if (r[3]) { const M = miniSvg('a' + i, r[3], x, y, w, h, { sub, right: 180 }); defs += M.defs; body += M.art; } else body += `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="12" fill="#0a1f15" fill-opacity=".5" stroke="${DIM}" stroke-width="4" stroke-dasharray="16 11"/>` + txt('?', { x: x + 53, y: y + 74, z: 62, max: 60, f: 'slab', c: DIM, a: 'middle' }) + txt(r[0], { x: x + 106, y: y + 49, z: 40, min: 25, max: 264, f: 'slab', c: CREAM }) + txt(sub || 'The rest of the Hill', { x: x + 106, y: y + 86, z: 33, min: 26, max: 264, c: DIM });
    y += 14; body += plate(x + w - 174, 158, r[1], GOLD); y = i % 2 || i === rows.length - 1 ? y0 + h + 14 : y0; }); };
  const ace = list(b.ace, 6), props = list(b.props, 7), fut = list(b.fut, 4);
  if (ace.length || b.aceNote) { head('ACE AT MIDNIGHT'); if (b.aceNote) { body += txt(b.aceNote, { x: 46, y: y + 50, z: 42, min: 30, max: 1100, c: CREAM }); y += 70; } else if (ace.some((r) => r && r[3])) cards(ace.filter(Boolean)); else { const n = Math.ceil(ace.length / 2), o = []; for (let i = 0; i < n; i++) { o.push(ace[i]); if (ace[i + n]) o.push(ace[i + n]); } grid(o, 2); } }
  if (props.length) { head('TODAY ON THE HILL'); body += txt('YES', { x: 859, y: y - 14, z: 36, max: 180, c: DIM, a: 'middle' }) + txt('NO', { x: 1061, y: y - 14, z: 36, max: 180, c: DIM, a: 'middle' });
    props.forEach((p) => { body += txt(p[0], { x: 46, y: y + 54, z: 46, min: 32, max: 690 }) + (p[3] ? `<rect x="766" y="${y + 7}" width="388" height="62" rx="6" fill="#0a1711" stroke="#7dffb0" stroke-width="4"/>` + txt(p[3], { x: 960, y: y + 53, z: 42, max: 360, f: 'slab', c: '#7dffb0', a: 'middle' }) : plate(764, 190, p[1], CREAM) + plate(966, 190, p[2], CREAM)) + rule(44, 1112); y += 78; }); }
  if (fut.length) { head('ACE WHEN THE SEASON ENDS'); grid(fut, 2); }
  if (b.foot) { body += txt(b.foot, { x: 46, y: y + 56, z: 38, min: 28, max: 1108, c: CREAM }); y += 62; }
  const H = y + 34, sub = list(b.sub, 2);
  return SVG(H, pat('v', 13, 13, '<path d="M1 0V13" stroke="#fff" stroke-opacity=".035" stroke-width="2"/>') + pat('h', 92, 92, '<path d="M0 90H92" stroke="#000" stroke-opacity=".24" stroke-width="3"/>') + defs,
    `<rect width="1200" height="${H}" rx="12" fill="#0a1f15"/><rect x="12" y="12" width="1176" height="${H - 24}" rx="4" fill="#17402c"/><rect x="12" y="12" width="1176" height="${H - 24}" fill="url(#v)"/><rect x="12" y="12" width="1176" height="${H - 24}" fill="url(#h)"/>`
    + txt(b.title || 'TODAY’S BOARD', { x: 44, y: 108, z: 78, min: 50, max: 760, f: 'slab', c: CREAM }) + sub.map((s, i) => txt(s, { x: 1156, y: 68 + i * 42, z: 38, min: 26, max: 330, c: DIM, a: 'end' })).join('') + `<path d="M44 137H1156" stroke="${CREAM}" stroke-width="6"/>` + body);
}

// Ticket stock: [dark, main, shine], light words, ink on the cream panel, texture, the man on it
const STOCK = {
  long: { n: 'LONGSHOT', g: ['#2a0e52', '#5b23a8', '#8a4ee0'], lit: '#ffd54a', ink: '#4a1a8c', man: 'swing', p: pat('p', 20, 20, '<path d="M3 0V20" stroke="#ffd54a" stroke-opacity=".24" stroke-width="4"/>', ' patternTransform="rotate(45)"') },
  big: { n: 'BIG TICKET', g: ['#04261a', '#0b6a43', '#24a871'], lit: '#ffe08a', ink: '#07573a', man: 'gun', rings: 1 },
  self: { n: 'BACKING THEMSELVES', g: ['#5e0712', '#b8142a', '#e8485a'], lit: '#fff0d2', ink: '#a01024', man: 'slide', p: pat('p', 24, 24, '<path d="M2 0V24" stroke="#fff0d2" stroke-opacity=".18" stroke-width="4"/>') },
  wager: { n: 'PLAYER WAGER', g: ['#0a1c40', '#17479c', '#3f7fe0'], lit: '#ffc46b', ink: '#143f8c', man: 'stance', p: pat('p', 40, 40, '<path d="M0 40L20 20L40 40Z" fill="#ffc46b" fill-opacity=".17"/>') },
};
const STAMPS = { cashed: ['CASHED', '#0b6b3a'], lost: ['TORN UP', '#a31621'], back: ['REFUNDED', '#5c5344'], on: ["IT'S ON", '#0b6b3a'], off: ['OFF', '#5c5344'], paid: ['PAID OUT', '#0b6b3a'] };
export const manFor = (kind) => (STOCK[kind] || STOCK.big).man;
// One bet: { kind: long|big|self|wager, no, who, pick, odds, stake, win, winLab?, stamp?, stampText?, man, card?: the owner picked to be the Ace at midnight, as a club }
export function ticketSvg(t) {
  const K = STOCK[t.kind] || STOCK.big, lost = t.stamp === 'lost' || t.stamp === 'off', G = lost ? ['#26282c', '#4d5157', '#666b73'] : K.g, lit = lost ? '#d5d7da' : K.lit, ink = lost ? '#45484d' : K.ink, paper = lost ? '#cfcac0' : '#f8edd2', S = STAMPS[t.stamp];
  const holes = Array.from({ length: 8 }, (_, i) => `<circle cx="0" cy="${22 + i * 44}" r="13"/><circle cx="1200" cy="${22 + i * 44}" r="13"/>`).join('');
  const rings = K.rings ? Array.from({ length: 52 }, (_, i) => `<circle cx="1030" cy="165" r="${18 + i * 20}" fill="none" stroke="${lit}" stroke-opacity=".2" stroke-width="3"/>`).join('') : '<rect width="1200" height="330" fill="url(#p)"/>';
  const L = twoLines(t.pick, 'slab', 52, 580), stub = [['ODDS', t.odds, '#fff', 50], ['BET', t.stake, '#fff', 43], [t.winLab || 'TO WIN', t.win, lit, 50]];
  const st = S && clean(t.stampText || S[0], 'slab'), sz = 50, sw = S ? Math.min(430, wide(st, 'slab') * sz + 44) : 0;
  const M = t.card ? miniSvg('c', t.card, 58, 160, 752, 122, { right: S ? 300 : 176, dark: 0.7 }) : null;
  return SVG(330, (M ? M.defs : '') + (K.p || '') + pat('r', 9, 9, '<path d="M0 1H9" stroke="#785a28" stroke-opacity=".12" stroke-width="2"/>') + `<linearGradient id="g" x2="1" y2=".28"><stop offset="0" stop-color="${G[0]}"/><stop offset=".42" stop-color="${G[1]}"/><stop offset=".52" stop-color="${G[2]}"/><stop offset=".6" stop-color="${G[1]}"/><stop offset="1" stop-color="${G[0]}"/></linearGradient><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="330"><rect width="1200" height="330" fill="#fff"/><g fill="#000">${holes}<circle cx="860" cy="0" r="26"/><circle cx="860" cy="330" r="26"/></g></mask>`,
    `<g mask="url(#m)"><rect width="1200" height="330" fill="url(#g)"/>${rings}<path d="M860 40V296" stroke="${lit}" stroke-width="6" stroke-linecap="round" stroke-dasharray="0 13"/>
<rect x="36" y="84" width="796" height="220" fill="${paper}"/><rect x="36" y="84" width="796" height="220" fill="url(#r)"/><rect x="46" y="94" width="776" height="200" fill="none" stroke="${lit}" stroke-width="4"/>
${txt(K.n, { x: 40, y: 64, z: 46, max: 570, f: 'slab', c: lit, ls: 1 })}${txt(t.no, { x: 828, y: 60, z: 34, max: 190, c: lit, a: 'end' })}
${M ? txt(t.who, { x: 66, y: 143, z: 40, min: 30, max: 360, c: ink }) + txt('ACE AT MIDNIGHT', { x: 806, y: 143, z: 36, max: 330, c: ink, a: 'end', ls: 1 }) + M.art + (lost ? '<rect x="58" y="160" width="752" height="122" rx="14" fill="#26282c" fill-opacity=".55"/>' : '') : txt(t.who, { x: 66, y: 146, z: 42, min: 30, max: S ? 700 : 590, c: ink })}${M ? '' : L.map((l, i) => txt(l, { x: 65, y: 208 + i * 58, z: L.length > 1 && i ? 50 : 52, min: 34, max: i && S ? Math.max(120, 700 - sw) : 590, f: 'slab', c: '#21180f' })).join('')}
${!S && t.man ? `<image x="${M ? 664 : 654}" y="${M ? 168 : 128}" width="${M ? 130 : 166}" height="${M ? 108 : 150}" preserveAspectRatio="xMidYMid meet" image-rendering="optimizeSpeed" xlink:href="${t.man}"/>` : ''}
<rect x="896" y="28" width="268" height="274" rx="8" fill="#0c0906" fill-opacity=".87"/>${stub.map((r, i) => txt(r[0], { x: 916, y: 64 + i * 88, z: 30, max: 230, c: lit }) + txt(r[1], { x: 915, y: 108 + i * 88, z: r[3], min: 20, max: 236, f: 'slab', c: r[2] })).join('')}
${S ? `<g transform="translate(${808 - sw / 2} 250) rotate(-3)"><rect x="${-sw / 2}" y="-36" width="${sw}" height="72" rx="12" fill="${paper}" stroke="${S[1]}" stroke-width="8"/>${txt(st, { x: 0, y: 18, z: sz, min: 24, max: sw - 36, f: 'slab', c: S[1], a: 'middle' })}</g>` : ''}</g>`);
}

// Who got paid: { title, right, sub, card?: the owner who won it, as a club, rows: [[name, bet, amount]], more, left, foot }
export function receiptSvg(r) {
  const rows = list(r.rows, 8); let y = r.sub ? 184 : 136, body = '';
  const M = r.card ? miniSvg('r', r.card, 58, 116, 1084, 122, { sub: r.sub, dark: 0.7, right: 200 }) : null; if (M) y = 256;
  rows.forEach((x) => { body += `<path d="M60 ${y}H1140" stroke="#b9a679" stroke-width="3" stroke-dasharray="10 7"/>` + txt(x[0], { x: 60, y: y + 52, z: 44, min: 32, max: 330, c: '#241d14' }) + txt(x[1], { x: 410, y: y + 52, z: 42, min: 28, max: 460, c: '#6b5a3e' }) + txt(x[2], { x: 1140, y: y + 54, z: 48, min: 30, max: 250, f: 'slab', c: '#0b6b3a', a: 'end' }); y += 72; });
  if (r.more) { body += txt(r.more, { x: 60, y: y + 44, z: 36, max: 1000, c: '#6b5a3e' }); y += 58; }
  if (r.left || r.foot) { body += `<path d="M60 ${y + 4}H1140" stroke="#241d14" stroke-width="6"/>` + txt(r.left, { x: 60, y: y + 58, z: 38, max: 500, c: '#241d14' }) + txt(r.foot, { x: 1140, y: y + 57, z: 32, max: 600, f: 'slab', c: '#241d14', a: 'end' }); y += 76; }
  const H = y + 40, teeth = Array.from({ length: 30 }, (_, i) => `L${1180 - i * 40} ${H}L${1160 - i * 40} ${H - 20}`).join('');
  return SVG(H, (M ? M.defs : '') + pat('r', 9, 9, '<path d="M0 1H9" stroke="#785a28" stroke-opacity=".12" stroke-width="2"/>') + `<clipPath id="c"><path d="M0 0H1200V${H - 20}${teeth}Z"/></clipPath>`,
    `<g clip-path="url(#c)"><rect width="1200" height="${H}" fill="#f7f0df"/><rect width="1200" height="${H}" fill="url(#r)"/>${txt(r.title, { x: 58, y: 94, z: 66, min: 40, max: 780, f: 'slab', c: '#241d14' })}${txt(r.right, { x: 1140, y: 92, z: 40, max: 280, c: '#241d14', a: 'end' })}${M ? M.art : txt(r.sub, { x: 60, y: 146, z: 42, min: 28, max: 1080, c: '#6b5a3e' })}${body}</g>`);
}
