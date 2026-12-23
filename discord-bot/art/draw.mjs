// 🎨 Draws the Hill's and the tournaments' Discord pictures at post time: one card per club, the matchup graphic on a charge,
// and for tournaments the scoreboard, the field, the Scramble teams, the champion and the 4-hours-left strip.
// worker.js loads this only when a picture is asked for, so a problem here can never stop the rest of the bot.
// Pictures are SVG turned into PNG by resvg (resvg.mjs + resvg.wasm, from npm @resvg/resvg-wasm 2.6.2, MPL-2.0).
// Fonts: Alfa Slab One and Barlow Condensed (Google Fonts, OFL); Kit Sans = Liberation Sans, the free twin of Arial (OFL), cut down to the letters we need. Tests: node tools/hill-cards-test.mjs and node tools/tournament-cards-test.mjs
// To change a picture, raise ART_V: Discord keeps an old picture for as long as its address stays the same.
export const ART_V = 9;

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
let F = null;   // widths by font
const FAM = { slab: ['Alfa Slab One', 400], cond: ['Barlow Condensed', 800], bold: ['Kit Sans', 700], reg: ['Kit Sans', 400] };
export function setFonts(slab, cond, bold, reg) { F = { slab: fontInfo(slab), cond: fontInfo(cond), bold: fontInfo(bold), reg: fontInfo(reg) }; }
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
  const T = (paint, two) => `<text x="${o.x}" y="${o.y}" font-family="${FAM[f][0]}" font-weight="${FAM[f][1]}" font-size="${z.toFixed(1)}" ${paint} text-anchor="${o.a || 'start'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${two && cut ? `<tspan fill="${o.nc}">${xml(t.slice(0, cut))}</tspan>${xml(t.slice(cut))}` : xml(t)}</text>`;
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
// 🕰️ The one look of every everyday picture, the Hill's and the tournaments': the Club Kit's 2005 look (Slip, Dec 22: "Make it look more like our
// Small ball Club Kit 2005"; before that "Lets make the colors more uniform. ITs SO much right now"). The colors are VIN_CSS and VIN_NIGHT in
// club-kit/extension/kit.js: a red stripe, a lavender title bar with a navy edge, red table heads, white and grey rows, names in dark red, Arial.
// The look an owner picked shows on the stripe and the round logo of their row. The bold look belongs to the Drama pictures, /card and champions.
export const DAY05 = { page: '#ffffff', row: '#ffffff', row2: '#efefef', win: '#fef9c3', stripe: '#eef0f8', line: '#8f94c8', bar: ['#a3a6cf', '#7f83b9'], navy: '#2b3990', big: ['#3b49a8', '#2b3990'], bigInk: '#ffd977', red: '#cc0000', head: ['#e2343e', '#a3101b'], name: '#990000', word: '#111111', soft: '#444444', ink: '#1a2266', id: '#cc0000', score: '#cc0000', money: '#1d7a35' };
export const NIGHT05 = { page: '#12163a', row: '#12163a', row2: '#1b2050', win: '#3d3720', stripe: '#1c2150', line: '#4a5096', bar: ['#4b5096', '#30366f'], navy: '#2b3990', big: ['#3b49a8', '#2b3990'], bigInk: '#ffd977', red: '#cc0000', head: ['#e2343e', '#a3101b'], name: '#ff8f8f', word: '#f2f3fa', soft: '#d0d3ea', ink: '#c9ccf0', id: '#ff6b6b', score: '#ffd977', money: '#7fdc98' };
export const KIT05 = DAY05;   // NIGHT05 here turns every picture to 2005 Night
export const TOP05 = 100;   // where a picture's own rows start, under the title bar
const grad = (id, [a, b]) => `<linearGradient id="${id}" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
// The page: { title, right, chip (a red tag beside `right`), big (the Ace, a title shot, a final: a navy bar with a gold title), farm (a wood stripe on top) }
export function page05(H, defs, body, o = {}) {
  const C = KIT05, rz = 34, rw = wid(o.right, rz, 'bold'), cw = o.chip ? wid(o.chip, 28, 'bold') + 34 : 0, room = 1130 - Math.min(rw, 620) - (cw ? cw + 24 : 0) - 24;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 ${H}" width="1200" height="${H}"><defs>${grad('bar', o.big ? C.big : C.bar)}${grad('th', C.head)}<pattern id="ln" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="${C.page}"/><rect y="4" width="8" height="4" fill="${C.stripe}"/></pattern><clipPath id="pg"><path d="M0 ${H}V20Q0 0 20 0H1180Q1200 0 1200 20V${H}Z"/></clipPath>${o.farm ? WOOD : ''}${defs}</defs>
<g clip-path="url(#pg)"><rect width="1200" height="${H}" fill="${C.page}"/><rect width="1200" height="16" fill="${o.farm ? 'url(#wood)' : C.red}"/><rect y="16" width="1200" height="76" fill="url(#bar)"/><rect y="90" width="1200" height="10" fill="${C.navy}"/>${txt(o.title, { x: 32, y: 72, z: 48, min: 28, max: room, f: 'bold', c: C.navy })}${txt(o.title, { x: 32, y: 69, z: 48, min: 28, max: room, f: 'bold', c: o.big ? C.bigInk : '#ffffff' })}${txt(o.right, { x: 1168, y: 66, z: rz, min: 24, max: 620, f: 'bold', c: '#ffffff', a: 'end' })}${cw ? `<rect x="${(1148 - rw - cw).toFixed(1)}" y="30" width="${cw.toFixed(1)}" height="46" rx="6" fill="${C.red}" stroke="#fff" stroke-width="2"/>` + txt(o.chip, { x: 1148 - rw - cw / 2, y: 63, z: 28, max: cw, f: 'bold', a: 'middle' }) : ''}${body}</g><path d="M2 ${H - 2}V20Q2 2 20 2H1180Q1198 2 1198 20V${H - 2}Z" fill="none" stroke="${C.line}" stroke-width="4"/></svg>`;
}
// A red table head: cols = [[words, x, anchor], …]
export const head05 = (y, cols) => `<rect y="${y}" width="1200" height="42" fill="url(#th)"/>` + cols.map(([t, x, a]) => txt(t, { x, y: y + 31, z: 28, max: 420, f: 'bold', c: '#fff', a })).join('');
// A club's row, the full width: white and grey by turns, with its owner's look as the stripe at the left end.
export function row05(u, c, y, h, i, won) {
  const L = themeOf(lookOf(c.look, c.id));
  return { L, defs: (TEX[L.tex] || TEX.pin).replace('id="t"', `id="t${u}"`) + grad('g' + u, [L.edge, L.b]), art: `<rect y="${y}" width="1200" height="${h}" fill="${i % 2 ? KIT05.row2 : KIT05.row}"/>` + ['g', 't'].map((g) => `<rect y="${y}" width="18" height="${h}" fill="url(#${g}${u})"/>`).join('') };
}
// The club's own logo, or its letters on a ball in its owner's color.
export const badge05 = (c, L, x, y, z) => (c.logo ? `<image x="${x}" y="${y}" width="${z}" height="${z}" xlink:href="${c.logo}"/>` : `<circle cx="${x + z / 2}" cy="${y + z / 2}" r="${z / 2 - 2}" fill="#fff" stroke="${KIT05.line}" stroke-width="3"/><circle cx="${x + z / 2}" cy="${y + z / 2}" r="${z / 2 - 7}" fill="${L.a}"/>` + txt(initials(c.club), { x: x + z / 2, y: y + z * 0.63, z: z * 0.37, max: z * 0.66, f: 'bold', a: 'middle' }));
// "84 Tigers · ID#: 485656", like a 2005 team page. A long club name loses its end, the ID never does.
export function club05(c, o) {
  const C = KIT05, tail = 'ID#: ' + String(c.id || ''), tw = wid(tail, o.z, 'bold'), gap = o.z * 0.5, s = txt(c.club, { x: o.x, y: o.y, z: o.z, min: o.min || o.z * 0.75, max: Math.max(40, o.max - tw - gap), f: 'reg', c: C.soft }), z = Number((/font-size="([\d.]+)"/.exec(s) || [0, o.z])[1]), shown = clean(c.club, 'reg'), w = Math.min(o.max - tw - gap, wide(shown, 'reg') * z);
  return s + txt(tail, { x: (o.x + (shown ? w + gap : 0)).toFixed(1), y: o.y, z: o.z, max: tw + 1, f: 'bold', c: C.id });
}
// The bottom strip with thin lines: what happened, big, and a note.
export const foot05 = (y, h, head, note, name) => `<rect y="${y}" width="1200" height="${h}" fill="url(#ln)"/><rect y="${y}" width="1200" height="3" fill="${KIT05.line}"/>` + txt(head, { x: 600, y: y + (note ? 58 : h / 2 + 19), z: 54, min: 32, max: 1130, f: 'bold', name: name || '', nc: KIT05.name, c: KIT05.word, a: 'middle' }) + (note ? txt(note, { x: 600, y: y + h - 20, z: 35, min: 26, max: 1130, f: 'reg', c: KIT05.soft, a: 'middle' }) : '');
const nameOf = (c) => (clean(c.owner, 'slab') ? c.owner : c.club || c.id);
const CHIP = { OPEN: '#248046', LIVE: '#c8102e', IN: '#1f5fbf', DONE: INK };

// The scoreboard for one match: { br: 'W' | 'L' | 'F', title, chip, tone (a CHIP key), cols: [column heads], rows: [{ …club, cells: [] }, { … }], foot, win: 0 | 1 | -1 } → 1200×590
export function boardSvg(b) {
  const f = FRAME[b.br] || FRAME.W, cols = (b.cols || []).slice(0, 3), n = cols.length, wds = n === 1 ? [190] : cols.map((_, i) => (i === n - 1 ? 150 : 128)), W = 1134 - wds.reduce((s, x) => s + x + 12, 0);
  const cw = Math.min(520, wid(b.chip, 38) + 44), xs = []; let x = 33 + W + 12; wds.forEach((w) => { xs.push(x); x += w + 12; });
  let defs = '', s = box(33, 29, 1134, 84, 14) + txt(b.title, { x: 58, y: 88, z: 48, min: 28, max: 1060 - cw, f: 'slab', c: f.lit }) +
    `<rect x="${1150 - cw}" y="42" width="${cw}" height="58" rx="10" fill="${CHIP[b.tone] || CHIP.OPEN}"${b.tone === 'DONE' ? ` stroke="${GOLD}" stroke-width="3"` : ''}/>` + txt(b.chip, { x: 1150 - cw / 2, y: 85, z: 38, max: cw - 20, a: 'middle' });
  s += box(xs[0], 121, 1167 - xs[0], 62, 10);
  cols.forEach((c, i) => { const l = String(c).split('\n'), cx = xs[i] + wds[i] / 2; l.forEach((t, k) => { s += txt(t.toUpperCase(), { x: cx, y: l.length > 1 ? 147 + k * 27 : 162, z: l.length > 1 ? 27 : 36, min: 15, max: wds[i] - 8, a: 'middle', c: f.lit }); }); });
  (b.rows || []).slice(0, 2).forEach((c, i) => {
    const y = 191 + i * 162, B = bar(i, c, 33, y, W, 150, 0.88), L = B.L, right = 33 + W - 22, seed = c.seed ? '#' + c.seed : '', st = c.st !== '' && c.st != null ? String(c.st) : ''; defs += B.defs;
    let rx = right; let tag = ''; if (st) { tag += star(rx - 14, y + 42, 15, L.lit) + txt(st, { x: rx - 34, y: y + 55, z: 36, max: 60, a: 'end', c: L.lit }); rx -= 40 + wid(st, 36); } if (seed) { tag += txt(seed, { x: rx - (st ? 16 : 0), y: y + 55, z: 36, max: 70, a: 'end', c: L.lit }); rx -= 20 + wid(seed, 36); }
    s += B.art + badge(c, L, 47, y + 15, 120) + txt(nameOf(c), { x: 188, y: y + 68, z: 54, min: 30, max: rx - 188 - 16, f: 'slab', c: nameC(L) }) + tag + clubLine(c, { x: 189, y: y + 119, z: 38, min: 30, max: right - 205 }) + (b.win === 1 - i ? `<rect x="33" y="${y}" width="${W}" height="150" rx="17" fill="#000" fill-opacity=".5"/>` : '');
    cols.forEach((_, k) => { const v = (c.cells || [])[k], none = v === '' || v == null, last = k === n - 1; s += box(xs[k], y + 2, wds[k], 146, 14, last ? GOLD : '#5b4a2a') + (none ? `<rect x="${xs[k] + wds[k] / 2 - 15}" y="${y + 71}" width="30" height="8" fill="#5b4a2a"/>` : txt(String(v), { x: xs[k] + wds[k] / 2, y: y + (last ? 105 : 100), z: last ? 86 : 70, max: wds[k] - 20, f: 'slab', a: 'middle', c: last ? GOLD : '#fff' })); });
  });
  s += box(33, 510, 1134, 52, 12) + txt(b.foot, { x: 56, y: 549, z: 38, min: 26, max: 1090, c: b.win >= 0 ? GOLD : '#fff' });
  return frame(b.br, 590, defs, s);
}
// Everyone in the bracket, in seed order: { title, sub, clubs: [] }
export function fieldSvg(o) {
  const cl = (o.clubs || []).slice(0, 64), rows = Math.ceil(cl.length / 2), H = 7 + 24 + 86 + 14 + rows * 113 - 10 + 31; let defs = '';
  let s = box(33, 31, 1134, 86, 14) + txt(o.title || 'THE FIELD', { x: 58, y: 93, z: 54, max: 520, f: 'slab', c: GOLD }) + txt(o.sub, { x: 1142, y: 88, z: 40, min: 26, max: 580, a: 'end' });
  cl.forEach((c, i) => {
    const x = i < rows ? 33 : 607, y = 131 + (i % rows) * 113, B = bar(i, c, x, y, 560, 103, 0.9), L = B.L; defs += B.defs;
    s += B.art + txt(String(c.seed || i + 1), { x: x + 42, y: y + 67, z: 44, max: 62, f: 'slab', c: GOLD, a: 'middle' }) + badge(c, L, x + 80, y + 12, 79) + txt(nameOf(c), { x: x + 176, y: y + 47, z: 38, min: 24, max: 366, f: 'slab', c: nameC(L) });
    const st = c.st !== '' && c.st != null ? String(c.st) : '', sw = st ? wid(st, 32) + 44 : 0;
    s += clubLine(c, { x: x + 177, y: y + 85, z: 31, min: 26, max: 362 - sw }) + (st ? txt(st, { x: x + 508, y: y + 85, z: 32, max: 40, a: 'end' }) + star(x + 526, y + 74, 13, '#fff') : '');
  });
  return frame('W', H, defs, s);
}
// 🪜 One zone of the Hill's (or the Farm's) ladder: { z: ace | shot | near | climb, title, sub, farm, tags: [words for the Ace's plates], rows: [{ …club, rank, wl, tag }], man }.
// Each zone is its own wide picture, because Discord shrinks a tall one until nobody can read it.
// The Farm's have a wood stripe on top.
export function zoneSvg(o) {
  const ace = o.z === 'ace', rows = (o.rows || []).slice(0, 16), C = KIT05; let defs = '', s, H; const y0 = TOP05;
  if (ace) {   // whoever is on the mound gets the whole width
    const c = rows[0] || {}, B = row05(0, c, y0, 186, 0), tags = (o.tags || []).slice(0, 3); defs = B.defs; H = y0 + 190;
    s = B.art + badge05(c, B.L, 44, y0 + 18, 150) + txt(nameOf(c), { x: 222, y: y0 + 88, z: 72, min: 40, max: 560, f: 'bold', c: C.name }) + club05(c, { x: 224, y: y0 + 142, z: 36, min: 27, max: 580 }) + (o.man ? `<image x="800" y="${y0 + 18}" width="150" height="150" preserveAspectRatio="xMidYMid meet" image-rendering="optimizeSpeed" xlink:href="${o.man}"/>` : '')
      + (tags.length ? `<rect x="960" y="${y0 + 18}" width="212" height="150" rx="6" fill="${C.stripe}" stroke="${C.line}" stroke-width="2"/>` + tags.map((t, i) => txt(t, { x: 1066, y: y0 + 18 + (150 / (tags.length + 0.35)) * (i + 0.86), z: tags.length > 2 ? 30 : 36, min: 22, max: 192, f: 'bold', c: i ? C.ink : C.id, a: 'middle' })).join('') : '');
  } else {
    // One column, top to bottom (Slip, Dec 22: "Make them all one column. Less confusing"). A long list gets slimmer rows, so the picture stays wide.
    const h = rows.length > 7 ? 80 : 94, mid = h / 2, top = y0 + 42; H = top + rows.length * h + 4; s = head05(y0, [['Spot', 80, 'middle'], ['Owner', 232], ['Club', 610], ['W-L', 1166, 'end']]);
    rows.forEach((c, i) => {
      const y = top + i * h, B = row05(i, c, y, h, i), wl = String(c.wl || ''), max = 1166 - 610 - (wl ? wid(wl, 36, 'bold') + 26 : 0); defs += B.defs;
      s += B.art + txt('#' + c.rank, { x: 80, y: y + mid + 14, z: 40, max: 96, f: 'bold', c: C.ink, a: 'middle' }) + badge05(c, B.L, 140, y + 8, h - 16) + txt(nameOf(c), { x: 232, y: y + mid + 15, z: 43, min: 26, max: 362, f: 'bold', c: C.name })
        + (c.tag ? txt(c.tag, { x: 610, y: y + mid + 12, z: 33, min: 24, max, f: 'reg', c: C.soft }) : club05(c, { x: 610, y: y + mid + 12, z: 31, min: 23, max })) + (wl ? txt(wl, { x: 1166, y: y + mid + 13, z: 36, max: 130, f: 'bold', c: C.word, a: 'end' }) : '');
    });
  }
  return page05(H, defs, s, { title: o.title, right: o.sub, farm: o.farm, big: ace });
}
// ⚾ One game on the Hill, all in one picture (Slip, Dec 22: "a matchup card that gives all the info in one big graphic. Score obvious, game ID, etc.",
// then "Combine elements to one graphic where possible and logical"): a result, a game that was just found, or a new charge with its odds and props.
// { gold, title, right, chip, farm, rows: [{ …club, rank, score, pay, st (stars), odds, say }, { … }] (the winner or the challenger first),
//   win: 0 | -1 (a tie, or not played yet), head, note, props: [{ n, k, o }] }
// `gold` marks the big ones (a new Ace, a title shot, a revenge, a Hill Classic): a navy title bar with gold words.
export function resultSvg(o) {
  const C = KIT05, rows = (o.rows || []).slice(0, 2), props = (o.props || []).slice(0, 6), val = (v) => String(v == null ? '' : v), any = (k) => rows.some((c) => val(c[k]));
  const h = props.length ? 118 : 150, m = h / 2, top = TOP05 + 42, foot = o.note ? 126 : 92, fy = top + 2 * h, py = fy + foot, H = (props.length ? py + 42 + props.length * 50 : fy + foot) + 4;   // slimmer rows when there are props, so the picture stays wide
  const names = rows.map(nameOf).map((n) => clean(n, 'bold')), headC = clean(o.head, 'bold'), who = [0, 1].filter((i) => names[i] && headC.startsWith(names[i])).sort((a, b) => names[b].length - names[a].length)[0]; let defs = '';
  const boxed = any('score') || any('odds'), sx = boxed ? 986 : 1200, mx = sx - 24;
  let s = head05(TOP05, [['Spot', 82, 'middle'], ['Club', 294], any('pay') ? ['Bucks', mx, 'end'] : any('st') ? ['Stars', mx, 'end'] : ['', 0], boxed ? [any('score') ? 'Runs' : 'Odds', (sx + 1200) / 2, 'middle'] : ['', 0]]);
  rows.forEach((c, i) => {
    const y = top + i * h, won = o.win === i, B = row05(i, c, y, h, i), sc = val(c.score), odds = val(c.odds), st = val(c.st), pay = val(c.pay), bz = h - 32, max = mx - 294, rightW = pay ? wid(pay, 40, 'bold') + 26 : st ? wid(st, 40, 'bold') + 60 : 0, ny = c.say ? m - 14 : m + 2, nz = props.length ? (c.say ? 46 : 52) : 60;
    defs += B.defs;
    s += B.art + txt(c.rank, { x: 82, y: y + m + 14, z: 42, min: 26, max: 104, f: 'bold', c: C.ink, a: 'middle' }) + badge05(c, B.L, 150 + (118 - bz) / 2, y + 16, bz)
      + txt(nameOf(c), { x: 294, y: y + ny, z: nz, min: 32, max: max - rightW, f: 'bold', c: C.name }) + club05(c, { x: 295, y: y + (c.say ? m + 20 : m + 44), z: c.say ? 29 : 34, min: 24, max }) + (c.say ? txt('“' + c.say + '”', { x: 294, y: y + m + 52, z: 28, min: 23, max, f: 'reg', c: C.ink }) : '')
      + (pay ? txt(pay, { x: mx, y: y + ny - 4, z: 40, max: 240, f: 'bold', c: C.money, a: 'end' }) : st ? star(mx - 16, y + ny - 17, 17, '#d9a017') + txt(st, { x: mx - 40, y: y + ny - 3, z: 40, max: 90, f: 'bold', c: C.word, a: 'end' }) : '');
    if (boxed) s += `<rect x="${sx}" y="${y}" width="${1200 - sx}" height="${h}" fill="${won ? C.win : i % 2 ? C.row2 : C.row}"/><rect x="${sx}" y="${y}" width="3" height="${h}" fill="${C.line}"/>` + txt(sc || odds, { x: (sx + 1200) / 2, y: y + m + (sc ? 45 : 20), z: sc ? 126 : 56, min: 34, max: 184, f: 'bold', c: won ? C.score : C.ink, a: 'middle' });
  });
  s += foot05(fy, foot, o.head, o.note, who == null ? '' : names[who]);
  if (props.length) s += head05(py, [['Props', 32], ['Odds', 1166, 'end']]);
  props.forEach((p, i) => { const y = py + 42 + i * 50; s += `<rect y="${y}" width="1200" height="50" fill="${i % 2 ? C.row2 : C.row}"/>` + txt(p.n, { x: 32, y: y + 37, z: 34, min: 24, max: 460, f: 'bold', c: C.word }) + txt(p.k, { x: 520, y: y + 37, z: 32, min: 24, max: 440, f: 'reg', c: C.soft }) + txt(p.o, { x: 1166, y: y + 37, z: 35, max: 180, f: 'bold', c: C.ink, a: 'end' }); });
  return page05(H, defs, s, { title: o.title, right: o.right, chip: o.chip, big: o.gold, farm: o.farm });
}
// 🪜 Two zones in one picture, one under the other: the Ace and whoever can charge.
export function zonesSvg(list) {
  let y = 0; const art = list.map((z, i) => { const v = zoneSvg(z), h = Number(/viewBox="0 0 1200 (\d+)"/.exec(v)[1]), t = v.replace(/id="(\w+)"/g, `id="$1_z${i}"`).replace(/url\(#(\w+)\)/g, `url(#$1_z${i})`).replace(/width="1200" height="\d+">/, `x="0" y="${y}" width="1200" height="${h}">`); y += h + 10; return t; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 ${y - 10}" width="1200" height="${y - 10}">${art}</svg>`;
}
// ⛳ The Scramble's two-man teams, in seed order: { title, sub, teams: [{ seed, clubs: [a, b] }] }
export function teamsSvg(o) {
  const tm = (o.teams || []).slice(0, 24), H = 7 + 24 + 86 + 14 + tm.length * 137 - 10 + 31; let defs = '';
  let s = box(33, 31, 1134, 86, 14) + txt(o.title || 'THE TEAMS', { x: 58, y: 93, z: 54, max: 520, f: 'slab', c: GOLD }) + txt(o.sub, { x: 1160, y: 88, z: 40, min: 26, max: 580, a: 'end' });
  tm.forEach((t, i) => {
    const y = 131 + i * 137; s += box(33, y, 80, 127, 12) + txt(String(t.seed || i + 1), { x: 73, y: y + 80, z: 50, max: 66, f: 'slab', c: GOLD, a: 'middle' });
    (t.clubs || []).slice(0, 2).forEach((c, k) => { const x = 125 + k * 527, B = bar(i + 'x' + k, c, x, y, 515, 127, 0.9), L = B.L; defs += B.defs;
      s += B.art + badge(c, L, x + 14, y + 16, 95) + txt(nameOf(c), { x: x + 124, y: y + 60, z: 46, min: 26, max: 374, f: 'slab', c: nameC(L) }) + clubLine(c, { x: x + 125, y: y + 102, z: 32, min: 26, max: 368 }); });
    s += `<circle cx="646" cy="${y + 63}" r="22" fill="${INK}" stroke="${GOLD}" stroke-width="3"/><path d="M636 ${y + 63}H656M646 ${y + 53}V${y + 73}" stroke="${GOLD}" stroke-width="5"/>`;
  });
  return frame('W', H, defs, s);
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
export function stripSvg(o) {
  const f = FRAME.H;
  return frame('H', 216, '', `<rect x="29" y="25" width="850" height="166" rx="12" fill="${f.pn}"/>` + txt(o.big, { x: 57, y: 107, z: 76, max: 800, f: 'slab', c: f.lit }) + txt(o.small, { x: 59, y: 165, z: 46, min: 30, max: 800 }) + (o.man ? `<image x="950" y="28" width="150" height="160" image-rendering="optimizeSpeed" xlink:href="${o.man}"/>` : ''));
}
