// 🎨 Draws the Hill's and the tournaments' Discord pictures at post time: one card per club, the matchup graphic on a charge,
// and for tournaments the scoreboard, the field, the Scramble teams, the champion and the 4-hours-left strip.
// worker.js loads this only when a picture is asked for, so a problem here can never stop the rest of the bot.
// Pictures are SVG turned into PNG by resvg (resvg.mjs + resvg.wasm, from npm @resvg/resvg-wasm 2.6.2, MPL-2.0).
// Fonts: Alfa Slab One and Barlow Condensed (Google Fonts, OFL). Tests: node tools/hill-cards-test.mjs and node tools/tournament-cards-test.mjs
// To change a picture, raise ART_V: Discord keeps an old picture for as long as its address stays the same.
export const ART_V = 10;

// The looks an owner can pick. Same layout, but each has its own colors and texture; words sit on the dark board (pn) in the look's light color.
export const LOOKS = {
  navy: { name: '🔵 Navy pinstripes', a: '#16305f', b: '#1d4488', pn: '#0e1b33', lit: '#cfe0ff', edge: '#8fb0ea', tex: 'pin' },
  crimson: { name: '🔴 Crimson stripes', a: '#8d0d20', b: '#c8102e', pn: '#24050a', lit: '#ffd9a0', edge: '#ff8a7a', tex: 'diag' },
  forest: { name: '🟢 Forest', a: '#0f4a2d', b: '#1f7a4a', pn: '#06170f', lit: '#b9f5cf', edge: '#7fd6a2', tex: 'tri' },
  purple: { name: '🟣 Purple net', a: '#391470', b: '#6b2fb8', pn: '#12061f', lit: '#e3ccff', edge: '#b68bf0', tex: 'net' },
  copper: { name: '🟠 Copper rings', a: '#8a3b0b', b: '#c25a12', pn: '#1f0b02', lit: '#ffd3a1', edge: '#ffb66b', tex: 'ring' },
  ice: { name: '🧊 Ice', a: '#1a6485', b: '#3aa3c9', pn: '#061a26', lit: '#d4f5ff', edge: '#a8e8ff', tex: 'scan' },
  // bought with Club Bucks: shinier
  gold: { name: '🏆 Gold foil', a: '#9a6a12', b: '#f0c34a', pn: '#1c1303', lit: '#ffe694', edge: '#ffd23f', tex: 'pin', shine: 1, buy: 1 },
  night: { name: '🌙 Night game', a: '#0a1230', b: '#27408f', pn: '#050916', lit: '#fff3c4', edge: '#f4e7a8', tex: 'lights', buy: 1 },
  holo: { name: '🌈 Holo', a: '#2aa8c9', b: '#ff7ac8', pn: '#0d0d1c', lit: '#f3e9ff', edge: '#c9b8ff', tex: 'net', shine: 1, rainbow: 1, buy: 1 },
};
// Stickers (bought): drawn for the Hill, die-cut with a white edge. Each picture sits in a 100×100 box around 0,0.
const bat = (deg) => `<g transform="rotate(${deg})"><path d="M-3 40L-8 -22Q-8 -42 0 -42Q8 -42 8 -22L3 40Z" fill="#d79a4e" stroke="#5e3510" stroke-width="3"/><rect x="-6" y="38" width="12" height="6" rx="3" fill="#5e3510"/><path d="M-4 18H4M-4 25H4M-4 32H4" stroke="#5e3510" stroke-width="3"/></g>`;
const ballArt = (r) => `<circle r="${r}" fill="#fffdf5" stroke="#b9ad95" stroke-width="2"/><path d="M${-r * 0.62} ${-r * 0.78}Q${-r * 0.1} 0 ${-r * 0.62} ${r * 0.78}M${r * 0.62} ${-r * 0.78}Q${r * 0.1} 0 ${r * 0.62} ${r * 0.78}" fill="none" stroke="#c8102e" stroke-width="${r * 0.12}" stroke-dasharray="${r * 0.16} ${r * 0.1}"/>`;
const STK = {
  ball: ['Baseball', '#1d4488', ballArt(38)],
  bats: ['Crossed bats', '#1f7a4a', bat(42) + bat(-42) + `<g transform="translate(0 -30)">${ballArt(13)}</g>`],
  fire: ['On fire', '#3a0d06', '<path d="M2 -44Q8 -22 22 -10Q36 6 28 24Q20 42 0 42Q-22 42 -29 23Q-34 6 -20 -9Q-17 2 -9 4Q-14 -22 2 -44Z" fill="#ff5a1f"/><path d="M3 -12Q6 2 13 10Q20 22 12 32Q6 38 -1 38Q-15 36 -16 23Q-15 13 -7 8Q-6 14 -1 15Q-4 0 3 -12Z" fill="#ffd23f"/>'],
  bolt: ['Lightning', '#391470', '<path d="M12 -44L-26 8H-4L-14 44L28 -12H4Z" fill="#ffd23f" stroke="#7a5200" stroke-width="3" stroke-linejoin="round"/>'],
  crown: ['Crown', '#7a0d1c', '<path d="M-36 26L-40 -20L-18 0L0 -34L18 0L40 -20L36 26Z" fill="#ffd23f" stroke="#7a5200" stroke-width="3" stroke-linejoin="round"/><rect x="-36" y="22" width="72" height="12" rx="3" fill="#f0a818" stroke="#7a5200" stroke-width="3"/><circle cy="10" r="6" fill="#c8102e"/><circle cx="-20" cy="13" r="4" fill="#3aa3c9"/><circle cx="20" cy="13" r="4" fill="#3aa3c9"/>'],
  plate: ['Home plate', '#8a3b0b', '<path d="M-32 -32H32V4L0 38L-32 4Z" fill="#fffdf5" stroke="#b9ad95" stroke-width="4" stroke-linejoin="round"/><path d="M-22 -22H22V0L0 24L-22 0Z" fill="none" stroke="#d9cfb8" stroke-width="3"/>'],
};
export const STICKERS = Object.fromEntries(Object.keys(STK).map((k) => [k, STK[k][0]]));
export const stickerSvg = (k) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-66 -66 132 132"><circle r="64" fill="#fff"/><circle r="57" fill="${STK[k][1]}"/><g transform="scale(1.08)">${STK[k][2]}</g></svg>`;   // for smallball.club/look/ (docs/assets/stickers/, written by tools/look-test.mjs --write)
const KEYS = Object.keys(LOOKS).filter((k) => !LOOKS[k].buy);
// 🎨 An owner's own colors (smallball.club/look/): 'own:<main>-<second>-<pattern>', like own:16305f-c8102e-pin. The dark board, the
// light words and the edge are worked out from the two colors, so any pick stays readable. docs/assets/looks.js has the same recipe (tools/look-test.mjs compares them).
export const OWN_TEX = ['pin', 'diag', 'tri', 'net', 'ring', 'scan'];
const mixHex = (h, to, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(h.slice(i, i + 2), 16) * (1 - k) + to * k).toString(16).padStart(2, '0')).join('');
const lumHex = (h) => 0.3 * parseInt(h.slice(1, 3), 16) + 0.59 * parseInt(h.slice(3, 5), 16) + 0.11 * parseInt(h.slice(5, 7), 16);
export function ownLook(look) {
  const m = /^own:([0-9a-f]{6})-([0-9a-f]{6})-([a-z]+)$/.exec(String(look || '')); if (!m || !OWN_TEX.includes(m[3])) return null;
  const a = '#' + m[1], b = '#' + m[2], hi = lumHex(b) > lumHex(a) ? b : a;
  return { name: '🎨 My own colors', a, b, pn: mixHex(a, 0, 0.86), lit: mixHex(hi, 255, 0.82), edge: mixHex(hi, 255, 0.45), tex: m[3] };
}
export const themeOf = (look) => (Object.hasOwn(LOOKS, look) ? LOOKS[look] : ownLook(look));
export const lookOf = (look, club) => (themeOf(look) ? look : KEYS[Number(String(club).slice(-6)) % KEYS.length] || 'navy');   // no pick yet: always the same one for a club

const TEX = {
  pin: '<pattern id="t" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M1 0V24" stroke="#fff" stroke-opacity=".15" stroke-width="2"/></pattern>',
  diag: '<pattern id="t" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M6 0V30" stroke="#000" stroke-opacity=".22" stroke-width="12"/></pattern>',
  tri: '<pattern id="t" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M0 44L22 22L44 44Z" fill="#fff" fill-opacity=".13"/></pattern>',
  net: '<pattern id="t" width="28" height="48" patternUnits="userSpaceOnUse"><path d="M0 0L28 48M28 0L0 48" stroke="#fff" stroke-opacity=".16" stroke-width="2"/></pattern>',
  scan: '<pattern id="t" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 1H6" stroke="#fff" stroke-opacity=".22"/></pattern>',
  ring: '', lights: '',
};
const BARN = '<pattern id="barn" width="49" height="60" patternUnits="userSpaceOnUse"><rect width="49" height="60" fill="#8f2320"/><path d="M12 0V60M31 0V60" stroke="#9d2b26" stroke-width="6"/><path d="M2 0V60" stroke="#000" stroke-opacity=".4" stroke-width="4"/></pattern>';
const WOOD = '<pattern id="wood" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#b98a4e"/><path d="M42 0V44" stroke="#8f6330" stroke-width="4"/></pattern>';

// Which letters a font has and how wide they are, read from the font file, so long names shrink to fit and odd symbols drop out.
export function fontInfo(u8) {
  const d = new DataView(u8.buffer, u8.byteOffset, u8.byteLength), T = {};
  for (let i = 0, n = d.getUint16(4); i < n; i++) { const o = 12 + i * 16; T[String.fromCharCode(u8[o], u8[o + 1], u8[o + 2], u8[o + 3])] = d.getUint32(o + 8); }
  const em = d.getUint16(T.head + 18), nh = d.getUint16(T.hhea + 34), W = {};
  const adv = (g) => d.getUint16(T.hmtx + Math.min(g, nh - 1) * 4) / em;
  for (let i = 0, n = d.getUint16(T.cmap + 2); i < n; i++) {
    const s = T.cmap + d.getUint32(T.cmap + 8 + i * 8); if (d.getUint16(s) !== 4) continue;
    const c = d.getUint16(s + 6), end = s + 14, st = end + c + 2, dl = st + c, ro = dl + c;
    for (let k = 0; k < c; k += 2) for (let ch = d.getUint16(st + k), e = d.getUint16(end + k); ch <= e && ch < 0xffff; ch++) {
      const r = d.getUint16(ro + k), g0 = r ? d.getUint16(ro + k + r + (ch - d.getUint16(st + k)) * 2) : ch, g = r && !g0 ? 0 : (g0 + d.getUint16(dl + k)) & 0xffff;
      if (g) W[ch] = adv(g);
    }
    break;
  }
  return W;
}
let F = null;   // { slab, cond } widths
export function setFonts(slab, cond) { F = { slab: fontInfo(slab), cond: fontInfo(cond) }; }
export const clean = (s, f) => Array.from(String(s == null ? '' : s).normalize('NFC')).filter((c) => F[f][c.codePointAt(0)]).join('').replace(/\s+/g, ' ').trim();
export const wide = (s, f) => Array.from(s).reduce((n, c) => n + F[f][c.codePointAt(0)], 0);
const wid = (s, z, f) => wide(clean(s, f || 'cond'), f || 'cond') * z;
const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Text that never runs past `max`: it shrinks to `min` first, then loses its end.
export function txt(s, o) {
  const f = o.f || 'cond'; let t = clean(s, f), z = o.z; if (!t) return '';
  const w = wide(t, f); if (w * z > o.max) z = Math.max(o.min || z * 0.6, o.max / w);
  if (wide(t, f) * z > o.max + 0.01) { while (t.length > 1 && wide(t + '...', f) * z > o.max) t = t.slice(0, -1).trimEnd(); t += '...'; }
  const cut = o.name ? Math.min(t.length, clean(o.name, f).length) : 0;   // the words that are a name, at the start: they get o.nc, the rest o.c
  const T = (paint, two) => `<text x="${o.x}" y="${o.y}" font-family="${f === 'slab' ? 'Alfa Slab One' : 'Barlow Condensed'}" font-weight="${f === 'slab' ? 400 : 800}" font-size="${z.toFixed(1)}" ${paint} text-anchor="${o.a || 'start'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${two && cut ? `<tspan fill="${o.nc}">${xml(t.slice(0, cut))}</tspan>${xml(t.slice(cut))}` : xml(t)}</text>`;
  const c = o.c || '#fff', ring = f === 'slab' && !o.plain && o.z >= 50 && z >= 34 ? ringOf(cut ? o.nc : c) : '', line = (k, w) => T(`fill="none" stroke="${k}" stroke-width="${(z * w).toFixed(1)}" stroke-linejoin="round"`);
  return (ring ? line(ring, 0.19) + line('#0b0806', 0.095) : '') + T(`fill="${c}"`, 1);
}
// 🧵 Big words are outlined like the lettering on a jersey (Slip, Dec 22): a thin dark line, then a strong ring in the words' own color family.
// White gets SmallBall red. Dark words on paper stay plain.
export function ringOf(c) { return hue(c, 0.47, 0.88, '#d3122f'); }
// 🏷️ Names (the owner's and the club's) are the only words on a card in color: the look's own color, bright. Everything else is white,
// so you know right away who it is (Slip, Dec 22). A look with no color of its own gets gold.
export function nameC(L) {   // blue and purple look dimmer than the rest, so they get a lighter shade
  let c = ''; for (const l of [0.68, 0.72, 0.76, 0.8]) { c = hue(L.edge, l, 1, '#ffd23f'); if (0.3 * parseInt(c.slice(1, 3), 16) + 0.59 * parseInt(c.slice(3, 5), 16) + 0.11 * parseInt(c.slice(5, 7), 16) >= 155) break; } return c || '#ffd23f';   // two near-black colors: gold too
}
// The same color family as `c`, at lightness l and strength sat; `gray` when c has no color. '' for dark colors.
function hue(c, l, sat, gray) {
  const h = String(c).length === 4 ? String(c).replace(/[^#]/g, '$&$&') : String(c), [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255), hi = Math.max(r, g, b), lo = Math.min(r, g, b), d = hi - lo;
  if (!(hi >= 0.5)) return ''; if (d < 0.04) return gray;
  const H = 60 * (hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4), q = (n) => { const k = (n + H / 30) % 12; return Math.round(255 * (l - Math.min(l, 1 - l) * sat * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); };
  return '#' + q(0) + q(8) + q(4);
}
// "Club name · ID": a long club name loses its end, the ID never does.
function clubLine(c, o) {
  const id = String(c.id || ''), z = o.min || o.z, fits = (n) => wid(n + ' · ' + id, z) <= o.max; let n = clean(c.club, 'cond');
  if (n && !fits(n)) { while (n.length > 1 && !fits(n + '...')) n = n.slice(0, -1).trimEnd(); n += '...'; }
  return txt([n, id].filter(Boolean).join(' · '), Object.assign({ name: n, nc: nameC(themeOf(lookOf(c.look, c.id))) }, o));
}
const star = (x, y, r, c) => `<path fill="${c}" d="M${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.42 : r; return (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); }).join('L')}Z"/>`;
const initials = (club) => { const w = clean(club, 'slab').replace(/^The /i, '').split(/[^\p{L}\p{N}]+/u).filter(Boolean); return (w.length > 1 ? w[0][0] + w[1][0] : (w[0] || '?').slice(0, 2)).toUpperCase(); };

// 🏅 Medals: metal, and only ever won in tournaments (stickers are paper, and bought). `rec` is a club's tournament record:
// { w, l (match wins and losses), c (titles), r (runner-up finishes), t (tournaments played) }.
const METAL = { gold: ['#fff3b0', '#e2a91c', '#5e3d00'], silver: ['#ffffff', '#aeb9c9', '#333d4b'], bronze: ['#ffd9b0', '#c07232', '#4a230a'] };
const CUP = '<path d="M-13 -16H13V-5Q13 7 0 9Q-13 7 -13 -5ZM-13 -12H-20Q-20 0 -11 1M13 -12H20Q20 0 11 1" fill="none" stroke-width="4.5" stroke-linejoin="round"/><path d="M-13 -16H13V-5Q13 7 0 9Q-13 7 -13 -5ZM-3 8H3V15H9V20H-9V15H-3Z"/>';
let mid = 0;
function medal(x, y, r, kind, inner) {
  const [a, c, d] = METAL[kind], g = 'md' + (++mid);
  return `<linearGradient id="${g}" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${c}"/><stop offset=".62" stop-color="${a}"/><stop offset="1" stop-color="${c}"/></linearGradient><g transform="translate(${x} ${y}) scale(${(r / 37).toFixed(3)})"><circle r="37" fill="${d}"/><circle r="33" fill="url(#${g})"/><circle r="28" fill="none" stroke="${d}" stroke-width="2" stroke-dasharray="3 3"/><circle r="25" fill="#fff" fill-opacity=".35"/><g fill="${d}" stroke="${d}">${inner}</g></g>`;
}
const mtxt = (t) => txt(t, { x: 0, y: 10, z: 30, min: 14, max: 44, f: 'slab', a: 'middle', c: 'inherit' }).replace(' fill="inherit"', ' stroke="none"');
export function medalsOf(rec) {
  const R = rec || {}, out = [];
  if (R.c) out.push(['gold', CUP]); else if (R.r) out.push(['silver', mtxt('2nd')]);
  if (R.w) out.push(['silver', mtxt(R.w + 'W')]);
  if (R.t > 1) out.push(['bronze', mtxt(R.t + 'x')]);
  return out;
}
// 🛡️ A clan tag, for members who rep it (free): { t, a, b } = the tag and the clan's two colors. Returns { w, art }.
const HEX6 = /^#[0-9a-f]{6}$/i;
function clanTagArt(g, x, y, z) {
  const t = g && clean(g.t, 'cond'); if (!t) return { w: 0, art: '' };
  const w = wid(t, z) + z * 0.7, a = HEX6.test(g.a) ? g.a : '#17213a', b = HEX6.test(g.b) ? g.b : '#facc15';
  const c = Math.abs(lumHex(a) - lumHex(b)) > 70 ? b : lumHex(a) > 140 ? '#111111' : '#ffffff';   // two alike clan colors: plain words
  return { w, art: `<rect x="${x + 2}" y="${y + 2}" width="${(w - 4).toFixed(1)}" height="${z * 1.25 - 4}" rx="${z * 0.24}" fill="${a}" stroke="${b}" stroke-width="4"/>` + txt(t, { x: x + w / 2, y: y + z * 0.96, z, max: w, a: 'middle', c }) };
}
const recLine = (rec, tour) => (rec && rec.w + rec.l ? rec.w + '-' + rec.l + ' IN TOURNAMENTS' + (rec.c > 1 ? ' · ' + rec.c + ' TITLES' : rec.c ? ' · CHAMPION' : '') : tour ? 'FIRST TOURNAMENT' : '');
// One club: { id, club, owner, look, farm, pose, logo (data URI or ''), man (data URI), stk (a sticker key or ''), tag (a clan tag or none), rec, tour (a tournament post) } → 1200×216
export function clubSvg(c) {
  const L = themeOf(lookOf(c.look, c.id)), name = clean(c.owner, 'slab') ? c.owner : c.club || c.id;
  const rings = L.tex === 'ring' ? Array.from({ length: 13 }, (_, i) => `<circle cx="936" cy="86" r="${14 + i * 27}" fill="none" stroke="#ffebd2" stroke-opacity=".24" stroke-width="3"/>`).join('') : '<rect x="7" y="7" width="1186" height="202" fill="url(#t)"/>';
  const lamps = L.tex === 'lights' ? [900, 1010, 1120].map((x) => `<path d="M${x} 40L${x - 90} 220H${x + 90}Z" fill="#fff6cf" fill-opacity=".1"/>` + [0, 1, 2, 3, 4, 5].map((k) => `<circle cx="${x - 20 + (k % 3) * 20}" cy="${24 + Math.floor(k / 3) * 17}" r="7" fill="#fffbe0"/>`).join('')).join('') : '';
  const glint = (x, y, r) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="#fff" fill-opacity=".9"/>`;
  const shine = L.shine ? '<path d="M1010 7H1062L1000 209H948Z" fill="#fff" fill-opacity=".3"/><path d="M1080 7H1096L1034 209H1018Z" fill="#fff" fill-opacity=".3"/>' + glint(968, 48, 15) + glint(1172, 40, 11) : '';
  const S = STK[c.stk], line = recLine(c.rec, c.tour), won = medalsOf(c.rec).slice(0, S ? 2 : 3), n = won.length + (S ? 1 : 0), left = 1176 - n * 108, max = won.length ? left - 300 : S ? 560 : 660;
  const right = won.length ? won.map((m, i) => medal(left + 54 + (i + (S ? 1 : 0)) * 108, 108, 49, m[0], m[1])).join('') : c.man ? `<image x="1000" y="38" width="170" height="146" preserveAspectRatio="xMidYMid meet" image-rendering="optimizeSpeed" xlink:href="${c.man}"/>` : '';
  let tag = clanTagArt(c.tag, 290, line ? 36 : 54, 42); if (tag.w) tag.w += 16;
  if (wid(name, line ? 62 : 68, 'slab') > max - tag.w) tag = { w: 0, art: '' };   // only where there's room (Slip, Dec 22): the name never shrinks for the tag
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 216" width="1200" height="216"><defs>${TEX[L.tex]}${L.rainbow ? '<linearGradient id="rb" x2="1" y2=".5"><stop offset="0" stop-color="#ff8ad4"/><stop offset=".25" stop-color="#ffd36b"/><stop offset=".5" stop-color="#7dffb0"/><stop offset=".75" stop-color="#6bd3ff"/><stop offset="1" stop-color="#c79bff"/></linearGradient>' : ''}${c.farm ? BARN + WOOD : ''}
<linearGradient id="g"><stop offset="0" stop-color="${L.a}"/><stop offset="1" stop-color="${L.b}"/></linearGradient><linearGradient id="d"><stop offset=".74" stop-color="${L.pn}"/><stop offset="1" stop-color="${L.pn}" stop-opacity="0"/></linearGradient><clipPath id="c"><rect x="7" y="7" width="1186" height="202" rx="20"/></clipPath></defs>
<rect width="1200" height="216" rx="26" fill="${c.farm ? 'url(#wood)' : L.rainbow ? 'url(#rb)' : L.edge}"/><g clip-path="url(#c)"><rect x="7" y="7" width="1186" height="202" fill="url(#g)"/>${L.rainbow ? '<rect x="800" y="7" width="393" height="202" fill="url(#rb)"/>' : ''}${L.tex === 'lights' ? lamps : rings}${shine}
<rect x="254" y="7" width="760" height="202" fill="url(#d)"/><rect x="7" y="7" width="243" height="202" fill="${c.farm ? 'url(#barn)' : L.pn}"/><rect x="250" y="7" width="4" height="202" fill="#fff" fill-opacity=".8"/>
${c.logo ? `<image x="41" y="20" width="176" height="176" xlink:href="${c.logo}"/>` : `<circle cx="129" cy="108" r="74" fill="${c.farm ? L.pn : 'none'}" stroke="${L.edge}" stroke-width="7"/>` + txt(initials(c.club), { x: 129, y: 135, z: 76, max: 118, f: 'slab', plain: 1, c: L.lit, a: 'middle' })}
${txt(name, { x: 290 + tag.w, y: line ? 84 : 104, z: line ? 62 : 68, min: 36, max: max - tag.w, f: 'slab', c: nameC(L) })}${tag.art}${clubLine(c, { x: 292, y: line ? 137 : 166, z: line ? 42 : 44, min: 32, max })}${line ? txt(line, { x: 292, y: 184, z: 34, min: 26, max }) : ''}
${S ? `<g transform="translate(${won.length ? left + 54 : 926} 108) rotate(-8)${won.length ? ' scale(.86)' : ''}"><circle r="64" fill="#fff"/><circle r="57" fill="${S[1]}"/><g transform="scale(1.08)">${S[2]}</g></g>` : ''}
${right}</g></svg>`;
}

// The charge: { ch, df (names), rch, rdf (rank labels), sch, sdf (stars or null), need, why, farm, line: [away, home] odds, props: [{ n, k, o }], man } → 1200 wide
export function matchSvg(m) {
  const GOLD = '#ffd23f', TAN = '#d9c79a', NAME = '#5cc8ff', props = (m.props || []).slice(0, 6), line = m.line && m.line[0] && m.line[1];
  let y = 280, body = '';
  const tile = (ty, h) => `<rect x="35" y="${ty}" width="1130" height="${h}" rx="12" fill="#0d0a07" stroke="#5b4a2a" stroke-width="3"/>`;
  const head = (t) => { body += (m.farm ? `<rect x="35" y="${y + 6}" width="170" height="44" rx="10" fill="#0d0a07"/>` : '') + txt(t, { x: m.farm ? 50 : 35, y: y + 41, z: 36, max: 700, c: GOLD, ls: 3 }); y += 54; };
  if (line) { head('THE LINE'); [m.ch, m.df].forEach((n, i) => { body += tile(y, 60) + txt(n, { x: 59, y: y + 45, z: 44, min: 32, max: 760, c: NAME }) + txt(m.line[i], { x: 1141, y: y + 46, z: 44, max: 260, f: 'slab', c: GOLD, a: 'end' }); y += 66; }); y -= 6; }
  if (props.length) { head('PROPS'); props.forEach((p) => { body += tile(y, 60) + txt(p.n, { x: 59, y: y + 45, z: 44, min: 30, max: 440 }) + txt(p.k, { x: 520, y: y + 44, z: 40, min: 28, max: 420, c: TAN }) + txt(p.o, { x: 1141, y: y + 46, z: 44, max: 180, f: 'slab', c: GOLD, a: 'end' }); y += 66; }); y -= 6; }
  const H = y + 32, need = Number(m.need) || 1, stars = m.sch != null && m.sdf != null;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 ${H}" width="1200" height="${H}"><defs>${BARN}${WOOD}<pattern id="p" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M1 0V26" stroke="#fff" stroke-opacity=".06" stroke-width="2"/></pattern>
<linearGradient id="g" x2="1" y2=".6"><stop offset="0" stop-color="#2a1206"/><stop offset=".6" stop-color="#6b2a0c"/><stop offset="1" stop-color="#3a1807"/></linearGradient></defs>
<rect width="1200" height="${H}" rx="26" fill="${m.farm ? 'url(#wood)' : '#c9962e'}"/><rect x="7" y="7" width="1186" height="${H - 14}" rx="20" fill="${m.farm ? 'url(#barn)' : 'url(#g)'}"/>${m.farm ? '' : `<rect x="7" y="7" width="1186" height="${H - 14}" rx="20" fill="url(#p)"/>`}
<rect x="35" y="35" width="1130" height="245" rx="18" fill="#0d0a07" stroke="#5b4a2a" stroke-width="3"/>
${txt(String(m.ch).toUpperCase() + (need > 1 ? ' MUST' : ' NEEDS'), { x: 64, y: 96, z: 44, min: 30, max: 620, name: String(m.ch).toUpperCase(), nc: NAME })}${txt(need > 1 ? 'WIN BY ' + need + '+' : 'ANY WIN', { x: 62, y: 196, z: 104, max: 680, f: 'slab', c: GOLD })}${txt(m.why, { x: 64, y: 252, z: 38, min: 30, max: 660 })}
${txt(m.rch + ' vs ' + m.rdf, { x: 1136, y: 106, z: 58, min: 32, max: 400, f: 'slab', a: 'end' })}${stars ? txt(m.sch, { x: 960, y: 166, z: 48, max: 80, c: TAN, a: 'end' }) + star(984, 149, 19, TAN) + txt('vs', { x: 1034, y: 166, z: 44, max: 60, c: TAN, a: 'middle' }) + txt(m.sdf, { x: 1090, y: 166, z: 48, max: 60, c: TAN, a: 'end' }) + star(1114, 149, 19, TAN) : ''}
${m.man ? `<image x="780" y="150" width="130" height="118" image-rendering="optimizeSpeed" xlink:href="${m.man}"/>` : ''}${body}</svg>`;
}

// ── 🏆 Tournaments ──────────────────────────────────────────────────────────────────────────────────────────────
// A club in these pictures: { id, club, owner, look, logo, seed, st (stars) }. Everything sits on one big frame per bracket:
// winners = green grass, losers = red stripes, a final = gold foil, champion = emerald, 4 hours left = fire.
const FRAME = {
  W: { a: '#0c3a22', b: '#1f7a3a', c: '#0f4a2d', edge: '#7fd6a2', lit: '#b9f5cf', tex: '<pattern id="ft" width="120" height="9" patternUnits="userSpaceOnUse"><rect width="60" height="9" fill="#fff" fill-opacity=".07"/><path d="M0 1H120" stroke="#fff" stroke-opacity=".06" stroke-width="2"/></pattern>' },
  L: { a: '#4a0a10', b: '#a51226', c: '#5c0a12', edge: '#ff8a7a', lit: '#ffd9a0', tex: '<pattern id="ft" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M6 0V30" stroke="#000" stroke-opacity=".2" stroke-width="12"/></pattern>' },
  F: { a: '#6d4606', b: '#e9bd45', c: '#8a5c0c', edge: '#ffe694', lit: '#ffe694', shine: 1, tex: '<pattern id="ft" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M1 0V24" stroke="#fff" stroke-opacity=".2" stroke-width="2"/></pattern>' },
  C: { a: '#03301f', b: '#12a567', c: '#054a30', edge: '#c8ffe5', lit: '#a8ffd8', pn: '#02180f', shine: 1, tex: '<pattern id="ft" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M0 44L22 22L44 44Z" fill="#fff" fill-opacity=".15"/></pattern>' },
  H: { a: '#5c0a12', b: '#c8102e', c: '#ff7a1a', edge: '#ffb01f', lit: '#ffd23f', pn: '#2a0408', shine: 1, tex: '<pattern id="ft" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M6 0V30" stroke="#000" stroke-opacity=".2" stroke-width="12"/></pattern>' },
};
const GOLD = '#ffd23f', INK = '#0d0a07';
function frame(kind, H, defs, body) {
  const f = FRAME[kind] || FRAME.W;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 ${H}" width="1200" height="${H}"><defs>${f.tex}<linearGradient id="fg" x2="1" y2=".4"><stop offset="0" stop-color="${f.a}"/><stop offset=".55" stop-color="${f.b}"/><stop offset="1" stop-color="${f.c}"/></linearGradient><clipPath id="fc"><rect x="7" y="7" width="1186" height="${H - 14}" rx="20"/></clipPath>${defs}</defs>
<rect width="1200" height="${H}" rx="26" fill="${f.edge}"/><g clip-path="url(#fc)"><rect x="7" y="7" width="1186" height="${H - 14}" fill="url(#fg)"/><rect x="7" y="7" width="1186" height="${H - 14}" fill="url(#ft)"/>${f.shine ? `<path d="M700 0H800L${800 - H * 0.35} ${H}H${700 - H * 0.35}Z" fill="#fff" fill-opacity=".25"/><path d="M830 0H856L${856 - H * 0.35} ${H}H${830 - H * 0.35}Z" fill="#fff" fill-opacity=".25"/>` : ''}${body}</g></svg>`;
}
const box = (x, y, w, h, r, stroke, sw) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${INK}"${stroke ? ` stroke="${stroke}" stroke-width="${sw || 4}"` : ''}/>`;
const badge = (c, L, x, y, z) => (c.logo ? `<image x="${x}" y="${y}" width="${z}" height="${z}" xlink:href="${c.logo}"/>` : `<circle cx="${x + z / 2}" cy="${y + z / 2}" r="${z * 0.42}" fill="none" stroke="${L.edge}" stroke-width="${z * 0.045}"/>` + txt(initials(c.club), { x: x + z / 2, y: y + z * 0.65, z: z * 0.42, max: z * 0.66, f: 'slab', plain: 1, c: L.lit, a: 'middle' }));
// A bar in the club's own look (its colors and texture show at the right end; words stay on the dark board).
function bar(u, c, x, y, w, h, dark) {
  const L = themeOf(lookOf(c.look, c.id)), e = h > 120 ? 5 : 4, r = h > 120 ? 14 : 10;
  const tex = (TEX[L.tex] || TEX.pin).replace('id="t"', `id="t${u}"`);
  return { L, defs: tex + `<linearGradient id="g${u}"><stop offset="0" stop-color="${L.a}"/><stop offset="1" stop-color="${L.b}"/></linearGradient><linearGradient id="d${u}"><stop offset="${dark || 0.86}" stop-color="${L.pn}"/><stop offset="1" stop-color="${L.pn}" stop-opacity="0"/></linearGradient>`,
    art: `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r + 3}" fill="${L.edge}"/>` + [`g${u}`, `t${u}`, `d${u}`].map((g) => `<rect x="${x + e}" y="${y + e}" width="${w - 2 * e}" height="${h - 2 * e}" rx="${r}" fill="url(#${g})"/>`).join('') };
}
// A mini owner card, for inside another picture (the Sportsbook): `c` is a club with its look and logo; o = { sub: the small line, else the club, dark: where the board fades, right: room kept free at the right end }.
export function miniSvg(u, c, x, y, w, h, o = {}) {
  const B = bar(u, c, x, y, w, h, o.dark || 0.6), z = h - 24, tx = x + z + 26, max = w - z - 40 - (o.right || 0), k = h / 104;
  return { defs: B.defs, art: B.art + badge(c, B.L, x + 13, y + 12, z) + txt(nameOf(c), { x: tx, y: y + 49 * k, z: 40 * k, min: 25, max, f: 'slab', c: nameC(B.L) }) + (o.sub ? txt(o.sub, { x: tx, y: y + 86 * k, z: 33 * k, min: 26, max }) : clubLine(c, { x: tx, y: y + 86 * k, z: 33 * k, min: 28, max })) };
}
// 🌫️ The one calm look of every everyday picture, the Hill's and the tournaments' (Slip, Dec 22: "Lets make the colors more uniform. ITs SO much
// right now. Its all now too dramatic and bold. That was great for the drama scale"): a flat dark board, the same dark row for every club, owner names in
// one gold, all other words white or grey, no outlined letters and no shine. The look an owner picked is the stripe at the left end of the row.
// The bold look belongs to the Drama pictures (scripts/drama-strips.mjs), an owner's own card and a champion.
export const CALM = { bg: '#161d27', edge: '#46515f', row: '#0b0f15', line: '#2c3643', name: '#ffcb52', word: '#eef1f5', soft: '#a9b3bf', win: '#f3eddd', gold: '#c9a040' };
export function calmFrame(H, defs, body, o = {}) {   // o.accent: a thin edge in another color (gold = the Ace, a final); o.farm: a thin wood edge
  const e = o.farm ? 10 : 6;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 ${H}" width="1200" height="${H}"><defs>${o.farm ? WOOD : ''}${defs}</defs>
<rect width="1200" height="${H}" rx="26" fill="${o.farm ? 'url(#wood)' : o.accent || CALM.edge}"/><rect x="${e}" y="${e}" width="${1200 - 2 * e}" height="${H - 2 * e}" rx="${26 - e}" fill="${CALM.bg}"/>${body}</svg>`;
}
export const calmBox = (x, y, w, h, r = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${CALM.row}"/>`;
export function calmRow(u, c, x, y, w, h, o = {}) {
  const L = themeOf(lookOf(c.look, c.id)), k = 22;
  return { L: Object.assign({}, L, { lit: CALM.word, edge: CALM.soft }), defs: (TEX[L.tex] || TEX.pin).replace('id="t"', `id="t${u}"`) + `<linearGradient id="g${u}" x2="0" y2="1"><stop offset="0" stop-color="${L.edge}"/><stop offset="1" stop-color="${L.b}"/></linearGradient><clipPath id="r${u}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/></clipPath>`,
    art: `<g clip-path="url(#r${u})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${CALM.row}"/><rect x="${x}" y="${y}" width="${k}" height="${h}" fill="url(#g${u})"/><rect x="${x}" y="${y}" width="${k}" height="${h}" fill="url(#t${u})"/></g><rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h - 2}" rx="12" fill="none" stroke="${o.won ? CALM.win : CALM.line}" stroke-width="${o.won ? 3 : 2}"/>` };
}
const nameOf = (c) => (clean(c.owner, 'slab') ? c.owner : c.club || c.id);
const CHIP = { OPEN: '#248046', LIVE: '#c8102e', IN: '#1f5fbf', DONE: INK };

// Rows for the pictures below: the drawing comes back, its gradients and texture go on the list D.
const rowOn = (D, u, c, x, y, w, h) => { const B = calmRow(u, c, x, y, w, h); D.push(B.defs); return B.art; };
const calmBadge = (c, x, y, z) => badge(c, { edge: CALM.line, lit: CALM.soft }, x, y, z);
const calmName = (c, o) => txt(nameOf(c), Object.assign({ f: 'slab', plain: 1, c: CALM.name }, o));
const calmClub = (c, o) => clubLine(c, Object.assign({ nc: CALM.soft, c: CALM.soft }, o));
const calmHead = (title, sub) => txt(title, { c: CALM.word, x: 44, y: 82, z: 50, min: 28, plain: 1, max: 560, f: 'slab' }) + txt(sub, { x: 1156, y: 80, z: 38, min: 26, max: 540, c: CALM.soft, a: 'end' });
const calmStars = (st, x, y, z) => (st ? txt(st, { x: x - 32, y, z, max: 60, c: CALM.soft, a: 'end' }) + star(x - 11, y - z * 0.36, z * 0.36, CALM.soft) : '');

// A Scramble team on the scoreboard: its two clubs, one over the other.
const pairArt = (D, u, c, x, y, w) => c.clubs.slice(0, 2).map((k, j) => {
  const yy = y + j * 77, id = 'ID ' + k.id; let r = x + w - 22, tag = txt(id, { x: r, y: yy + 48, z: 34, max: 200, c: CALM.soft, a: 'end' }); r -= wid(id, 34) + 18;
  if (!j && c.seed) { const q = '#' + c.seed; tag += txt(q, { x: r, y: yy + 48, z: 34, max: 70, c: CALM.soft, a: 'end' }); r -= wid(q, 34) + 16; }
  return rowOn(D, u + 'p' + j, k, x, yy, w, 73) + calmBadge(k, x + 28, yy + 9, 55) + calmName(k, { x: x + 98, y: yy + 51, z: 42, min: 26, max: r - x - 98 }) + tag;
}).join('');

// The scoreboard for one match: { br: 'F' for the final (a gold edge), title, chip, tone (a CHIP key), ids: [game IDs], cols: [column heads], foot, win: 0 | 1 | -1,
// rows: [{ …club, cells: [] }, { … }], or for a Scramble [{ seed, cells, clubs: [a, b] }, …] } → 1200×590
export function boardSvg(b) {
  const cols = (b.cols || []).slice(0, 3), n = cols.length, wds = n === 1 ? [190] : cols.map((_, i) => (i === n - 1 ? 150 : 128)), W = 1134 - wds.reduce((s, x) => s + x + 12, 0);
  const cw = Math.min(520, wid(b.chip, 36) + 40), xs = []; let x = 33 + W + 12; wds.forEach((w) => { xs.push(x); x += w + 12; });
  const D = []; let s = txt(b.title, { x: 44, y: 86, z: 50, min: 28, plain: 1, max: 1080 - cw, f: 'slab' })
    + `<rect x="${1167 - cw}" y="40" width="${cw}" height="58" rx="10" fill="${CHIP[b.tone] || CHIP.OPEN}"${b.tone === 'DONE' ? ` stroke="${CALM.edge}" stroke-width="2"` : ''}/>` + txt(b.chip, { x: 1167 - cw / 2, y: 82, z: 36, max: cw - 20, a: 'middle' });
  const ids = (b.ids || []).filter(Boolean); if (ids.length) s += txt((ids.length > 1 ? 'Games ' : 'Game ') + ids.join(' · '), { x: 45, y: 164, z: 38, min: 26, max: W - 30, c: CALM.soft });
  cols.forEach((c, i) => { const l = String(c).split('\n'), cx = xs[i] + wds[i] / 2; l.forEach((t, k) => { s += txt(t.toUpperCase(), { x: cx, y: l.length > 1 ? 147 + k * 27 : 166, z: l.length > 1 ? 27 : 36, min: 15, max: wds[i] - 4, a: 'middle', c: CALM.soft }); }); });
  (b.rows || []).slice(0, 2).forEach((c, i) => {
    const y = 191 + i * 162, won = b.win === i, right = 33 + W - 22;
    if (c.clubs) s += pairArt(D, i, c, 33, y, W);
    else {
      const seed = c.seed ? '#' + c.seed : '', st = c.st !== '' && c.st != null ? String(c.st) : ''; let rx = right - (st ? 40 + wid(st, 36) : 0);
      s += rowOn(D, i, c, 33, y, W, 150) + calmBadge(c, 60, y + 19, 112) + calmStars(st, right, y + 55, 36) + txt(seed, { x: rx - (st ? 8 : 0), y: y + 55, z: 36, max: 80, c: CALM.soft, a: 'end' }); if (seed) rx -= 24 + wid(seed, 36);
      s += calmName(c, { x: 192, y: y + 70, z: 54, min: 30, max: rx - 192 - 16 }) + calmClub(c, { x: 193, y: y + 120, z: 38, min: 30, max: right - 205 });
    }
    if (b.win === 1 - i) s += `<rect x="33" y="${y}" width="${W}" height="150" rx="12" fill="${CALM.bg}" fill-opacity=".5"/>`;
    cols.forEach((_, k) => { const v = (c.cells || [])[k], none = v === '' || v == null, last = k === n - 1, gold = last && won && !none;
      s += `<rect x="${xs[k]}" y="${y}" width="${wds[k]}" height="150" rx="12" fill="${gold ? CALM.win : last ? CALM.row : CALM.bg}" stroke="${gold ? CALM.win : CALM.line}" stroke-width="2"/>`
        + (none ? `<rect x="${xs[k] + wds[k] / 2 - 15}" y="${y + 71}" width="30" height="7" fill="${CALM.line}"/>` : txt(String(v), { x: xs[k] + wds[k] / 2, y: y + (last ? 107 : 98), z: last ? 92 : 62, max: wds[k] - 16, f: 'slab', plain: 1, a: 'middle', c: gold ? INK : last ? CALM.word : CALM.soft })); });
  });
  return calmFrame(590, D.join(''), s + txt(b.foot, { x: 45, y: 553, z: 40, min: 26, max: 1110 }), { accent: b.br === 'F' ? CALM.gold : '' });
}
// Everyone in the bracket, one column in seed order: { title, sub, clubs: [] }. A long field comes as several pictures (the
// tournament script splits it), because Discord shrinks a tall one until nobody can read it.
export function fieldSvg(o) {
  const cl = (o.clubs || []).slice(0, 16), step = cl.length > 7 ? 84 : 98, h = step - 9, mid = h / 2;
  const D = [], body = calmHead(o.title || 'THE FIELD', o.sub) + cl.map((c, i) => {
    const y = 118 + i * step, st = c.st !== '' && c.st != null ? String(c.st) : '';
    return rowOn(D, i, c, 33, y, 1134, h) + txt(String(c.seed || i + 1), { x: 98, y: y + mid + 16, z: 44, max: 76, f: 'slab', plain: 1, a: 'middle' }) + calmBadge(c, 146, y + 8, h - 16) + calmName(c, { x: 244, y: y + mid + 16, z: 46, min: 28, max: 358 })
      + calmClub(c, { x: 622, y: y + mid + 14, z: 39, min: 28, max: 520 - (st ? wid(st, 42) + 58 : 0) }) + calmStars(st, 1142, y + mid + 15, 42);
  }).join('');
  return calmFrame(118 + cl.length * step - 9 + 31, D.join(''), body);
}
// 🪜 One zone of the Hill's (or the Farm's) ladder: { z: ace | shot | near | climb, title, sub, farm, tags: [words for the Ace's plates], rows: [{ …club, rank, wl, tag }], man }.
// Each zone is its own wide picture, because Discord shrinks a tall one until nobody can read it.
// The Farm's have a wood edge.
export function zoneSvg(o) {
  const ace = o.z === 'ace', rows = (o.rows || []).slice(0, 16), C = CALM; let defs = '', s, H;
  const head = txt(o.title, { x: 40, y: 88, z: 50, min: 34, max: 610, f: 'slab', plain: 1, c: ace ? C.name : C.word }) + txt(o.sub, { x: 1160, y: 84, z: 38, min: 28, max: 1060 - Math.min(610, wide(clean(o.title, 'slab'), 'slab') * 50), c: C.soft, a: 'end' });
  if (ace) {   // whoever is on the mound gets the whole width
    const c = rows[0] || {}, B = calmRow(0, c, 33, 123, 1134, 176), tags = (o.tags || []).slice(0, 3); defs = B.defs; H = 330;
    s = head + B.art + badge(c, B.L, 72, 137, 148) + txt(nameOf(c), { x: 244, y: 199, z: 70, min: 40, max: 550, f: 'slab', plain: 1, c: C.name }) + clubLine(c, { x: 246, y: 258, z: 44, min: 32, max: 550, nc: C.soft, c: C.soft }) + (o.man ? `<image x="800" y="137" width="150" height="150" preserveAspectRatio="xMidYMid meet" image-rendering="optimizeSpeed" xlink:href="${o.man}"/>` : '')
      + (tags.length ? `<rect x="956" y="139" width="194" height="144" rx="10" fill="#1c2530"/>` + tags.map((t, i) => txt(t, { x: 1053, y: 139 + (144 / (tags.length + 0.35)) * (i + 0.86), z: tags.length > 2 ? 37 : 44, min: 24, max: 172, c: i ? C.soft : C.word, a: 'middle' })).join('') : '');
  } else {
    // One column, top to bottom (Slip, Dec 22: "Make them all one column. Less confusing"). A long list gets slimmer rows, so the picture stays wide.
    const step = rows.length > 7 ? 84 : 104, h = step - 9, mid = h / 2; H = 123 + rows.length * step - 9 + 31; s = head;
    rows.forEach((c, i) => {
      const y = 123 + i * step, B = calmRow(i, c, 33, y, 1134, h), wl = String(c.wl || ''), max = 1142 - 640 - (wl ? wid(wl, 42) + 24 : 0), at = { x: 640, y: y + mid + 14, z: 39, min: 28, max, nc: C.word, c: C.word }; defs += B.defs;
      s += B.art + txt('#' + c.rank, { x: 104, y: y + mid + 17, z: 46, max: 92, f: 'slab', plain: 1, c: C.word, a: 'middle' }) + badge(c, B.L, 160, y + 8, h - 16) + txt(nameOf(c), { x: 258, y: y + mid + 16, z: 46, min: 28, max: 362, f: 'slab', plain: 1, c: C.name })
        + (c.tag ? txt(c.tag, Object.assign({}, at, { c: C.soft })) : clubLine(c, Object.assign(at, { nc: C.soft, c: C.soft }))) + (wl ? txt(wl, { x: 1142, y: y + mid + 15, z: 42, max: 130, c: C.soft, a: 'end' }) : '');
    });
  }
  return calmFrame(H, defs, s, { farm: o.farm, accent: ace ? C.gold : '' });
}
// ⚾ One game on the Hill, all in one picture (Slip, Dec 22: "a matchup card that gives all the info in one big graphic. Score obvious, game ID, etc.",
// then "Combine elements to one graphic where possible and logical"): a result, a game that was just found, or a new charge with its odds and props.
// { gold, title, right, chip, farm, rows: [{ …club, rank, score, pay, st (stars), odds, say }, { … }] (the winner or the challenger first),
//   win: 0 | -1 (a tie, or not played yet), head, note, props: [{ n, k, o }] }
// `gold` is a thin gold edge and title, for a new Ace, a title shot and a revenge. Everything else is the same quiet board (CALM).
export function resultSvg(o) {
  const lit = o.gold ? CALM.name : CALM.word, rows = (o.rows || []).slice(0, 2), props = (o.props || []).slice(0, 6);
  const h = props.length ? 136 : 162, m = h / 2, step = h + 10, foot = o.note ? (props.length ? 126 : 142) : 96, fy = 113 + 2 * step, py = fy + foot + 10, H = (props.length ? py + props.length * 56 - 6 : fy + foot) + 31;   // slimmer rows when there are props, so the picture stays wide
  const cw = o.chip ? wid(o.chip, 36) + 40 : 0, rw = wid(o.right, 42), names = rows.map(nameOf).map((n) => clean(n, 'slab')), headC = clean(o.head, 'slab'), who = [0, 1].filter((i) => names[i] && headC.startsWith(names[i])).sort((a, b) => names[b].length - names[a].length)[0]; let defs = '';
  let s = txt(o.title, { x: 40, y: 83, z: 50, min: 32, max: 1060 - rw - (cw ? cw + 40 : 20), f: 'slab', plain: 1, c: lit }) + txt(o.right, { x: 1160, y: 80, z: 42, max: 420, c: CALM.word, a: 'end' });
  if (cw) s += `<rect x="${(1140 - rw - cw).toFixed(1)}" y="38" width="${cw.toFixed(1)}" height="54" rx="10" fill="#c8102e"/>` + txt(o.chip, { x: 1140 - rw - cw / 2, y: 78, z: 36, max: cw, a: 'middle' });
  rows.forEach((c, i) => {
    const y = 113 + i * step, lost = o.win === 1 - i, won = o.win === i, B = calmRow(i, c, 33, y, 1134, h, { won }), val = (v) => String(v == null ? '' : v), sc = val(c.score), odds = val(c.odds), st = val(c.st), pay = val(c.pay), boxed = sc || odds;
    const tx = 304, bz = h - 44, sx = boxed ? 960 : 1160, max = sx - tx - 24, rightW = pay ? wid(pay, 42, 'slab') + 24 : st ? wid(st, 44) + 56 : 0, ny = c.say ? m - 18 : m - 3, nz = props.length ? (c.say ? 50 : 54) : 60;
    defs += B.defs;
    s += B.art + txt(c.rank, { x: 112, y: y + m + 16, z: 46, min: 26, max: 98, f: 'slab', plain: 1, c: CALM.word, a: 'middle' }) + badge(c, B.L, 170 + (118 - bz) / 2, y + 22, bz)
      + txt(nameOf(c), { x: tx, y: y + ny, z: nz, min: 34, max: max - rightW, f: 'slab', plain: 1, c: CALM.name }) + clubLine(c, { x: tx + 1, y: y + (c.say ? m + 21 : m + 46), z: c.say ? 36 : 42, min: 30, max, nc: CALM.soft, c: CALM.soft }) + (c.say ? txt('“' + c.say + '”', { x: tx, y: y + m + 56, z: 33, min: 26, max, c: CALM.soft }) : '')
      + (pay ? txt(pay, { x: sx - 22, y: y + ny - 5, z: 42, max: 240, f: 'slab', plain: 1, c: CALM.word, a: 'end' }) : st ? star(sx - 38, y + ny - 18, 17, CALM.word) + txt(st, { x: sx - 62, y: y + ny - 3, z: 44, max: 90, c: CALM.word, a: 'end' }) : '');
    if (lost) s += `<rect x="57" y="${y + 4}" width="${sx - 61}" height="${h - 8}" fill="${CALM.row}" fill-opacity=".4"/>`;
    if (boxed) s += `<rect x="${sx}" y="${y + 9}" width="198" height="${h - 18}" rx="10" fill="${won ? CALM.win : '#1c2530'}"/>` + (sc ? txt(sc, { x: sx + 99, y: y + m + 44, z: 124, min: 60, max: 178, f: 'slab', plain: 1, c: won ? CALM.row : lost ? CALM.soft : CALM.word, a: 'middle' })
      : txt('ODDS', { x: sx + 99, y: y + m - 17, z: 34, max: 170, c: CALM.soft, a: 'middle' }) + txt(odds, { x: sx + 99, y: y + m + 36, z: 58, min: 34, max: 176, f: 'slab', plain: 1, c: CALM.word, a: 'middle' }));
  });
  s += calmBox(33, fy, 1134, foot) + txt(o.head, { x: 600, y: fy + (props.length && o.note ? 57 : 69), z: props.length && o.note ? 52 : 58, min: 34, max: 1080, f: 'slab', plain: 1, name: who == null ? '' : names[who], nc: CALM.name, c: CALM.word, a: 'middle' }) + (o.note ? txt(o.note, { x: 600, y: fy + foot - 21, z: 40, min: 27, max: 1080, c: CALM.soft, a: 'middle' }) : '');
  props.forEach((p, i) => { const y = py + i * 56; s += calmBox(33, y, 1134, 50, 10) + txt(p.n, { x: 58, y: y + 39, z: 40, min: 28, max: 440, c: CALM.word }) + txt(p.k, { x: 520, y: y + 39, z: 38, min: 28, max: 420, c: CALM.soft }) + txt(p.o, { x: 1142, y: y + 40, z: 40, max: 180, f: 'slab', plain: 1, c: CALM.word, a: 'end' }); });
  return calmFrame(H, defs, s, { farm: o.farm, accent: o.gold ? CALM.gold : '' });
}
// 🪜 Two zones in one picture, one under the other: the Ace and whoever can charge.
export function zonesSvg(list) {
  let y = 0; const art = list.map((z, i) => { const v = zoneSvg(z), h = Number(/viewBox="0 0 1200 (\d+)"/.exec(v)[1]), t = v.replace(/id="(\w+)"/g, `id="$1_z${i}"`).replace(/url\(#(\w+)\)/g, `url(#$1_z${i})`).replace(/width="1200" height="\d+">/, `x="0" y="${y}" width="1200" height="${h}">`); y += h + 10; return t; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 ${y - 10}" width="1200" height="${y - 10}">${art}</svg>`;
}
// ⛳ The Scramble's two-man teams, in seed order: { title, sub, teams: [{ seed, clubs: [a, b] }] }
export function teamsSvg(o) {
  const tm = (o.teams || []).slice(0, 24);
  const D = [], body = calmHead(o.title || 'THE TEAMS', o.sub) + tm.map((t, i) => {
    const y = 118 + i * 122; return txt(String(t.seed || i + 1), { x: 72, y: y + 73, z: 50, plain: 1, max: 66, f: 'slab', a: 'middle' }) + (t.clubs || []).slice(0, 2).map((c, k) => { const x = 116 + k * 531;
      return rowOn(D, i + 'x' + k, c, x, y, 520, 112) + calmBadge(c, x + 28, y + 15, 82) + calmName(c, { x: x + 126, y: y + 53, z: 44, min: 26, max: 376 }) + calmClub(c, { x: x + 127, y: y + 92, z: 32, min: 26, max: 372 }); }).join('');
  }).join('');
  return calmFrame(118 + tm.length * 122 - 10 + 31, D.join(''), body);
}
// A club card inside a bigger picture: its own gradient names, so two cards never share one.
const nest = (svg, u, x, y, w) => svg.replace(/id="(\w+)"/g, `id="$1_${u}"`).replace(/url\(#(\w+)\)/g, `url(#$1_${u})`).replace(/width="1200" height="216">/, `x="${x}" y="${y}" width="${w}" height="${w * 0.18}">`);
// 👑 The champion: { name (the tournament), clubs: [one, or a Scramble's two], foot }
export function champSvg(o) {
  const f = FRAME.C, cl = (o.clubs || []).slice(0, 2), H = 338 + cl.length * 216;
  const s = `<rect x="36" y="34" width="1128" height="196" rx="16" fill="${f.pn}"/>` + txt(String(o.name || '').toUpperCase(), { x: 66, y: 92, z: 40, min: 26, max: 880, ls: 1 }) + txt(cl.length > 1 ? 'CHAMPIONS' : 'CHAMPION', { x: 64, y: 194, z: 96, max: 880, f: 'slab', c: f.lit }) + medal(1072, 132, 78, 'gold', CUP) +
    cl.map((c, i) => nest(clubSvg(c), 'c' + i, 36, 246 + i * 216, 1128)).join('') + `<rect x="36" y="${H - 92}" width="1128" height="64" rx="12" fill="${f.pn}"/>` + txt(o.foot, { x: 62, y: H - 46, z: 40, min: 26, max: 1076 });
  return frame('C', H, '', s);
}
// ⏰ { big, small, man }
export const stripSvg = (o) => calmFrame(190, '', `<rect x="33" y="33" width="12" height="124" rx="6" fill="#e8803a"/>` + txt(o.big, { x: 70, y: 98, z: 66, max: 830, plain: 1, f: 'slab' }) + txt(o.small, { x: 71, y: 151, z: 42, min: 30, max: 830, c: CALM.soft }) + (o.man ? `<image x="980" y="26" width="140" height="140" image-rendering="optimizeSpeed" xlink:href="${o.man}"/>` : ''));
