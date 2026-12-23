// 📰 Draws the Hill's news: how a charge ended, the Prop of the Hour, the day's twist, the nightly wrap and the awards.
// One layout for all of them (a title strip, big words, a note, rows) in the Club Kit's 2005 look, like every everyday picture.
// Loaded with draw.mjs, which has the fonts and the text helpers. Test: node tools/hill-news-test.mjs
import { clean, wide, txt, KIT05, TOP05, page05 } from './draw.mjs';

// The man on each kind, and whether it gets the navy title bar. Colors: KIT05 in draw.mjs, the same for all of them.
const KIND = { takes: ['swing'], holds: ['windup'], ace: ['windup', 1], short: ['slide'], revenge: ['swing', 1], poth: ['stance'], twist: ['sprint'], wrap: ['slide'], count: ['windup'], open: ['swing', 1], gang: ['sprint'], iron: ['gun', 1], promo: ['sprint'], awards: ['swing', 1] };
export const newsMan = (kind) => (KIND[kind] || KIND.short)[0];
// Breaks words onto at most `n` lines; what still doesn't fit is shortened by txt().
function lines(s, f, z, max, n) {
  const w = clean(s, f).split(' ').filter(Boolean), out = []; let a = '';
  while (w.length) { if (out.length === n - 1) { a = w.join(' '); break; } if (a && wide(a + ' ' + w[0], f) * z > max) { out.push(a); a = ''; } else a += (a ? ' ' : '') + w.shift(); }
  return a ? out.concat(a) : out;
}
// { kind, title, right, big, note, plate: [small, large], rows: [[label, middle, value]], farm (a wood frame), man } → 1200 wide
export function newsSvg(o) {
  const big = (KIND[o.kind] || KIND.short)[1], C = KIT05, rows = (Array.isArray(o.rows) ? o.rows : []).filter(Array.isArray).slice(0, 8), P = Array.isArray(o.plate) && clean(o.plate[1], 'bold') ? o.plate : null;
  const side = P ? 270 : o.man && (o.big || o.note) ? 180 : 0, room = 1136 - side; let y = TOP05, s = '';
  if (o.big || o.note) {
    const B = lines(o.big, 'bold', 56, room, 2), bz = B.length > 1 ? 50 : 66, N = lines(o.note, 'reg', 36, room, 3), top = y; y += 16;
    const who = (/^(.+) (?:takes|holds) #\d+$/.exec(clean(o.big, 'bold')) || [])[1]; let t = '', left = who ? who.length : 0;   // "Al takes #4": the name in red, the rest black
    B.forEach((l) => { y += bz; t += txt(l, Object.assign({ x: 32, y, z: bz, min: 30, max: room, f: 'bold', c: C.word }, left > 0 ? { name: l.slice(0, left), nc: C.name } : {})); left -= l.length + 1; y += 6; }); if (N.length) y += 4;
    N.forEach((l) => { y += 42; t += txt(l, { x: 33, y, z: 36, min: 28, max: room, f: 'reg', c: C.soft }); }); y = Math.max(y + 26, top + 140); const h = y - top, mid = top + h / 2;
    s += `<rect y="${top}" width="1200" height="${h}" fill="url(#ln)"/>` + t;
    if (P) s += `<rect x="918" y="${mid - 56}" width="250" height="112" rx="6" fill="${C.win}" stroke="${C.line}" stroke-width="3"/>` + txt(P[0], { x: 1043, y: mid - 18, z: 29, max: 226, f: 'reg', c: C.soft, a: 'middle' }) + txt(P[1], { x: 1043, y: mid + 37, z: 54, min: 26, max: 226, f: 'bold', c: C.score, a: 'middle' });
    else if (o.man) s += `<image x="1018" y="${mid - 64}" width="150" height="128" preserveAspectRatio="xMidYMid meet" image-rendering="optimizeSpeed" xlink:href="${o.man}"/>`;
    if (rows.length) { s += `<rect y="${y}" width="1200" height="3" fill="${C.line}"/>`; y += 3; }
  }
  rows.forEach((r, i) => {
    const vz = Math.min(400, wide(clean(r[2], 'bold'), 'bold') * 38), m = clean(r[1], 'reg');
    s += `<rect y="${y}" width="1200" height="64" fill="${i % 2 ? C.row2 : C.row}"/>` + txt(r[0], { x: 32, y: y + 44, z: 33, min: 23, max: m ? 336 : 1100 - vz, f: 'bold', c: C.ink }) + txt(r[1], { x: 388, y: y + 45, z: 36, min: 25, max: 756 - vz, f: 'reg', c: C.word }) + txt(r[2], { x: 1168, y: y + 45, z: 38, min: 24, max: 400, f: 'bold', c: C.name, a: 'end' }); y += 64;
  });
  return page05(Math.max(190, y + 4), '', s, { title: o.title, right: o.right, farm: o.farm, big });
}
