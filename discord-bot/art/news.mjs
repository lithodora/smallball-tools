// 📰 Draws the Hill's news: how a charge ended, the Prop of the Hour, the day's twist, the nightly wrap and the awards.
// One layout for all of them (a title strip, big words, a note, rows), and each kind has its own colors, texture and shine.
// Loaded with draw.mjs, which has the fonts and the text helpers. Test: node tools/hill-news-test.mjs
import { clean, wide, txt, nameC } from './draw.mjs';

const pat = (w, h, d, more = '') => `<pattern id="t" width="${w}" height="${h}" patternUnits="userSpaceOnUse"${more}>${d}</pattern>`;
const flake = (x, y, r) => [0, 60, 120].map((a) => `<path d="M${x - r} ${y}H${x + r}" transform="rotate(${a} ${x} ${y})" stroke="#fff" stroke-opacity=".34" stroke-width="3"/>`).join('');
// [dark, main, light], edge, light words, panel, the man on it, texture (over the colors), shine
const KIND = {
  takes: { g: ['#04301c', '#0f8a4b', '#0a5a33'], edge: '#7dffb0', lit: '#c4ffdc', pn: '#04160d', man: 'swing', shine: 1, t: pat(56, 44, '<path d="M4 38L28 14L52 38" fill="none" stroke="#fff" stroke-opacity=".17" stroke-width="8"/>') },
  holds: { g: ['#5a2414', '#a5482a', '#74301b'], edge: '#ffb08a', lit: '#ffd9c2', pn: '#1d0b05', man: 'windup', t: pat(96, 56, '<path d="M0 2H96M0 30H96M24 2V30M72 30V56" stroke="#2c0e05" stroke-opacity=".55" stroke-width="4"/>') },
  ace: { g: ['#0a1230', '#27408f', '#0f1c4a'], edge: '#ffd23f', lit: '#ffe694', pn: '#050916', man: 'windup', shine: 1, t: pat(24, 24, '<path d="M1 0V24" stroke="#ffd23f" stroke-opacity=".28" stroke-width="2"/>') },
  short: { g: ['#23272e', '#5b6470', '#353b45'], edge: '#c3ccd8', lit: '#e4e9f0', pn: '#0d0f13', man: 'slide', t: pat(6, 6, '<path d="M0 1H6" stroke="#fff" stroke-opacity=".14"/>') },
  revenge: { g: ['#3d0500', '#d23a00', '#7a1200'], edge: '#ffb01f', lit: '#ffd9a0', pn: '#1d0400', man: 'swing', shine: 1, t: pat(60, 70, '<path d="M30 6Q48 30 40 46Q36 62 22 62Q6 58 14 40Q18 44 22 40Q20 20 30 6Z" fill="#ffd23f" fill-opacity=".2"/>') },
  poth: { g: ['#04353a', '#0f97a0', '#065a62'], edge: '#ffd23f', lit: '#a6fbff', pn: '#021517', man: 'stance', rings: 1 },
  twist: { g: ['#7d0a18', '#c8102e', '#0d5c33'], edge: '#ffffff', lit: '#ffe9c9', pn: '#1a0508', man: 'sprint', shine: 1, t: pat(150, 110, flake(34, 30, 17) + flake(104, 78, 23) + flake(128, 18, 9)) },
  wrap: { g: ['#e8dfc8', '#f7f0df', '#ddd2b6'], edge: '#1b1712', lit: '#1b1712', pn: '#f7f0df', ink: 1, man: 'slide', t: pat(8, 8, '<circle cx="2" cy="2" r="1.3" fill="#6b5a3e" fill-opacity=".3"/>') },
  count: { g: ['#050505', '#3a0a0a', '#120303'], edge: '#ff4a3d', lit: '#ff8d80', pn: '#070404', man: 'windup', t: pat(18, 18, '<circle cx="9" cy="9" r="5" fill="#ff4a3d" fill-opacity=".17"/>') },
  open: { g: ['#0b4d8c', '#1f86d6', '#0f5fa8'], edge: '#ffffff', lit: '#ffe694', pn: '#03182d', man: 'swing', shine: 1, t: pat(160, 100, '<path d="M0 0H80L160 100H80Z" fill="#fff" fill-opacity=".13"/><path d="M80 0H160V50Z" fill="#c8102e" fill-opacity=".4"/>') },
  gang: { g: ['#16051f', '#5b1a7d', '#2c0a40'], edge: '#d58bff', lit: '#ecc8ff', pn: '#0c0312', man: 'sprint', shine: 1, t: pat(80, 80, '<path d="M8 72L62 18M72 72L18 18M10 56L26 72M70 56L54 72" fill="none" stroke="#fff" stroke-opacity=".15" stroke-width="7"/>') },
  iron: { g: ['#2b3a48', '#8197aa', '#46596a'], edge: '#eaf4ff', lit: '#e3f1ff', pn: '#0a1017', man: 'gun', shine: 1, t: pat(90, 90, '<path d="M0 1H90M1 0V90" stroke="#0a1017" stroke-opacity=".5" stroke-width="4"/><circle cx="14" cy="14" r="6" fill="#fff" fill-opacity=".45"/><circle cx="76" cy="76" r="6" fill="#fff" fill-opacity=".45"/>') },
  promo: { g: ['#5b7d1c', '#d39a1c', '#8a5a10'], edge: '#fff3b0', lit: '#fff0a8', pn: '#1c1203', man: 'sprint', shine: 1, t: pat(70, 40, '<path d="M4 38L16 6M24 38L30 10M44 38L40 4M60 38L66 12" stroke="#fff3b0" stroke-opacity=".28" stroke-width="5"/>') },
  awards: { g: ['#2b1507', '#6d3d16', '#45240c'], edge: '#ffd23f', lit: '#ffe694', pn: '#160a03', man: 'swing', shine: 1, t: pat(220, 34, '<path d="M0 8Q55 0 110 8T220 8M0 25Q55 33 110 25T220 25" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="4"/>') },
};
export const newsMan = (kind) => (KIND[kind] || KIND.short).man;
// Breaks words onto at most `n` lines; what still doesn't fit is shortened by txt().
function lines(s, f, z, max, n) {
  const w = clean(s, f).split(' ').filter(Boolean), out = []; let a = '';
  while (w.length) { if (out.length === n - 1) { a = w.join(' '); break; } if (a && wide(a + ' ' + w[0], f) * z > max) { out.push(a); a = ''; } else a += (a ? ' ' : '') + w.shift(); }
  return a ? out.concat(a) : out;
}
// { kind, title, right, big, note, plate: [small, large], rows: [[label, middle, value]], farm (a wood frame), man } → 1200 wide
export function newsSvg(o) {
  const K = KIND[o.kind] || KIND.short, rows = (Array.isArray(o.rows) ? o.rows : []).filter(Array.isArray).slice(0, 8), P = Array.isArray(o.plate) && clean(o.plate[1], 'slab') ? o.plate : null;
  const word = K.ink ? '#1b1712' : '#fff', soft = K.ink ? '#6b5a3e' : '#d8dbe2', val = K.ink ? '#a31621' : '#ffd23f';
  const side = P ? 250 : o.man && (o.big || o.note) ? 170 : 0, room = 1084 - side; let y = 123, s = '';
  if (o.big || o.note) {
    const B = lines(o.big, 'slab', 62, room, 2), bz = B.length > 1 ? 54 : 74, N = lines(o.note, 'cond', 42, room, 3), top = y; y += 14;
    const who = (/^(.+) (?:takes|holds) #\d+$/.exec(clean(o.big, 'slab')) || [])[1]; let t = '', left = who ? who.length : 0;   // "Al takes #4": the name in color, the rest white
    B.forEach((l) => { y += bz; t += txt(l, Object.assign({ x: 58, y, z: bz, min: 32, max: room, f: 'slab', c: who ? '#fff' : K.lit }, left > 0 ? { name: l.slice(0, left), nc: nameC(K) } : {})); left -= l.length + 1; y += 6; }); if (N.length) y += 4;
    N.forEach((l) => { y += 46; t += txt(l, { x: 59, y, z: 42, min: 30, max: room, c: word }); }); y = Math.max(y + 24, top + 132); const h = y - top, mid = top + h / 2;
    s += `<rect x="33" y="${top}" width="1134" height="${h}" rx="14" fill="${K.pn}"${K.ink ? ' stroke="#1b1712" stroke-width="4"' : ' fill-opacity=".93"'}/>` + t;
    if (P) s += `<rect x="916" y="${mid - 56}" width="234" height="112" rx="10" fill="#0c0906" stroke="${K.edge}" stroke-width="4"/>` + txt(P[0], { x: 1033, y: mid - 16, z: 34, max: 210, c: '#fff', a: 'middle' }) + txt(P[1], { x: 1033, y: mid + 39, z: 58, min: 26, max: 208, f: 'slab', c: '#ffd23f', a: 'middle' });
    else if (o.man) s += `<image x="${1158 - 150}" y="${mid - 62}" width="140" height="124" preserveAspectRatio="xMidYMid meet" image-rendering="optimizeSpeed" xlink:href="${o.man}"/>`;
    y += 14;
  }
  if (rows.length) {
    const h = rows.length * 68 + 16; s += `<rect x="33" y="${y}" width="1134" height="${h}" rx="14" fill="${K.pn}"${K.ink ? ' stroke="#1b1712" stroke-width="4"' : ' fill-opacity=".93"'}/>`; y += 8;
    rows.forEach((r, i) => {
      const vz = Math.min(400, wide(clean(r[2], 'slab'), 'slab') * 42), m = clean(r[1], 'cond');
      s += (i ? `<path d="M52 ${y}H1148" stroke="${word}" stroke-opacity=".2" stroke-width="2"/>` : '') + txt(r[0], { x: 56, y: y + 47, z: 39, min: 28, max: m ? 330 : 1060 - vz, c: K.ink ? '#6b5a3e' : K.lit }) + txt(r[1], { x: 404, y: y + 48, z: 42, min: 28, max: 726 - vz, c: word }) + txt(r[2], { x: 1144, y: y + 49, z: 42, min: 24, max: 400, f: 'slab', c: val, a: 'end' }); y += 68;
    }); y += 22;
  }
  const H = Math.max(180, y + 17), rw = clean(o.right, 'cond') ? Math.min(520, wide(clean(o.right, 'cond'), 'cond') * 38) : 0;
  const head = `<rect x="33" y="31" width="1134" height="78" rx="14" fill="${K.ink ? '#1b1712' : '#0d0a07'}"/>` + txt(o.title, { x: 58, y: 88, z: 50, min: 30, max: 1060 - rw, f: 'slab', c: K.ink ? '#f7f0df' : K.lit }) + txt(o.right, { x: 1142, y: 84, z: 38, min: 26, max: 520, c: '#fff', a: 'end' });
  const rings = K.rings ? Array.from({ length: 26 }, (_, i) => `<circle cx="1033" cy="190" r="${26 + i * 40}" fill="none" stroke="#fff" stroke-opacity=".17" stroke-width="12"/>`).join('') : '<rect width="1200" height="' + H + '" fill="url(#t)"/>';
  const shine = K.shine ? `<path d="M700 0H800L${800 - H * 0.35} ${H}H${700 - H * 0.35}Z" fill="#fff" fill-opacity=".22"/><path d="M830 0H856L${856 - H * 0.35} ${H}H${830 - H * 0.35}Z" fill="#fff" fill-opacity=".22"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 ${H}" width="1200" height="${H}"><defs>${K.t || ''}<linearGradient id="g" x2="1" y2=".4"><stop offset="0" stop-color="${K.g[0]}"/><stop offset=".55" stop-color="${K.g[1]}"/><stop offset="1" stop-color="${K.g[2]}"/></linearGradient><clipPath id="c"><rect x="${o.farm ? 12 : 7}" y="${o.farm ? 12 : 7}" width="${o.farm ? 1176 : 1186}" height="${H - (o.farm ? 24 : 14)}" rx="${o.farm ? 17 : 20}"/></clipPath>${o.farm ? '<pattern id="w" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#b98a4e"/><path d="M42 0V44" stroke="#8f6330" stroke-width="4"/></pattern>' : ''}</defs>
<rect width="1200" height="${H}" rx="26" fill="${o.farm ? 'url(#w)' : K.edge}"/><g clip-path="url(#c)"><rect width="1200" height="${H}" fill="url(#g)"/>${rings}${shine}${head}${s}</g></svg>`;
}
