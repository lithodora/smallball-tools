// 📰 Draws the Hill's news: how a charge ended, the Prop of the Hour, the day's twist, the nightly wrap and the awards.
// One layout for all of them (a title strip, big words, a note, rows) on the calm board every everyday picture shares.
// Loaded with draw.mjs, which has the fonts and the text helpers. Test: node tools/hill-news-test.mjs
import { clean, wide, txt, CALM, calmBox, calmFrame } from './draw.mjs';

// The man on each kind, whether it has the gold edge, and whether the middle of each row is somebody's name. Colors: CALM in draw.mjs, the same for all of them (Slip, Dec 22: "Lets make the colors more uniform").
const KIND = { takes: ['swing'], holds: ['windup'], ace: ['windup', 1], short: ['slide'], revenge: ['swing', 1], poth: ['stance'], twist: ['sprint'], wrap: ['slide'], count: ['windup'], open: ['swing', 1], gang: ['sprint'], iron: ['gun', 1], promo: ['sprint'], awards: ['swing', 1], golf: ['swing', 0, 1] };
export const newsMan = (kind) => (KIND[kind] || KIND.short)[0];
// Breaks words onto at most `n` lines; what still doesn't fit is shortened by txt().
function lines(s, f, z, max, n) {
  const w = clean(s, f).split(' ').filter(Boolean), out = []; let a = '';
  while (w.length) { if (out.length === n - 1) { a = w.join(' '); break; } if (a && wide(a + ' ' + w[0], f) * z > max) { out.push(a); a = ''; } else a += (a ? ' ' : '') + w.shift(); }
  return a ? out.concat(a) : out;
}
// { kind, title, right, big, note, plate: [small, large], rows: [[label, middle, value]], farm (a wood frame), man } → 1200 wide
export function newsSvg(o) {
  const [, gold, names] = KIND[o.kind] || KIND.short, C = CALM, rows = (Array.isArray(o.rows) ? o.rows : []).filter(Array.isArray).slice(0, 8), P = Array.isArray(o.plate) && clean(o.plate[1], 'slab') ? o.plate : null;
  const side = P ? 250 : o.man && (o.big || o.note) ? 170 : 0, room = 1084 - side; let y = 123, s = '';
  if (o.big || o.note) {
    const B = lines(o.big, 'slab', 62, room, 2), bz = B.length > 1 ? 54 : 74, N = lines(o.note, 'cond', 42, room, 3), top = y; y += 14;
    const who = (/^(.+) (?:takes|holds) #\d+$/.exec(clean(o.big, 'slab')) || [])[1]; let t = '', left = who ? who.length : 0;   // "Al takes #4": the name in color, the rest white
    B.forEach((l) => { y += bz; t += txt(l, Object.assign({ x: 58, y, z: bz, min: 32, max: room, f: 'slab', plain: 1, c: C.word }, left > 0 ? { name: l.slice(0, left), nc: C.name } : {})); left -= l.length + 1; y += 6; }); if (N.length) y += 4;
    N.forEach((l) => { y += 46; t += txt(l, { x: 59, y, z: 42, min: 30, max: room, c: C.soft }); }); y = Math.max(y + 24, top + 132); const h = y - top, mid = top + h / 2;
    s += calmBox(33, top, 1134, h) + t;
    if (P) s += `<rect x="916" y="${mid - 56}" width="234" height="112" rx="10" fill="#1c2530"/>` + txt(P[0], { x: 1033, y: mid - 16, z: 34, max: 210, c: C.soft, a: 'middle' }) + txt(P[1], { x: 1033, y: mid + 39, z: 58, min: 26, max: 208, f: 'slab', plain: 1, c: C.word, a: 'middle' });
    else if (o.man) s += `<image x="${1158 - 150}" y="${mid - 62}" width="140" height="124" preserveAspectRatio="xMidYMid meet" image-rendering="optimizeSpeed" xlink:href="${o.man}"/>`;
    y += 14;
  }
  if (rows.length) {
    const h = rows.length * 68 + 16; s += calmBox(33, y, 1134, h); y += 8;
    rows.forEach((r, i) => {
      const vz = Math.min(400, wide(clean(r[2], 'slab'), 'slab') * 42), m = clean(r[1], 'cond');
      s += (i ? `<path d="M52 ${y}H1148" stroke="${C.line}" stroke-width="2"/>` : '') + txt(r[0], { x: 56, y: y + 47, z: 39, min: 28, max: m ? 330 : 1060 - vz, c: C.soft }) + txt(r[1], { x: 404, y: y + 48, z: 42, min: 28, max: 726 - vz, c: names ? C.name : C.word }) + txt(r[2], { x: 1144, y: y + 49, z: 42, min: 24, max: 400, f: 'slab', plain: 1, c: C.word, a: 'end' }); y += 68;
    }); y += 22;
  }
  const H = Math.max(180, y + 17), rw = clean(o.right, 'cond') ? Math.min(520, wide(clean(o.right, 'cond'), 'cond') * 38) : 0;
  const head = txt(o.title, { x: 40, y: 88, z: 50, min: 30, max: 1060 - rw, f: 'slab', plain: 1, c: gold ? C.name : C.word }) + txt(o.right, { x: 1160, y: 84, z: 38, min: 26, max: 520, c: C.soft, a: 'end' });
  return calmFrame(H, '', head + s, { farm: o.farm, accent: gold ? C.gold : '' });
}
