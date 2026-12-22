// 🎨 Draws the Hill's Discord pictures at post time: one card per club, and the matchup graphic on a charge.
// worker.js loads this only when a picture is asked for, so a problem here can never stop the rest of the bot.
// Pictures are SVG turned into PNG by resvg (resvg.mjs + resvg.wasm, from npm @resvg/resvg-wasm 2.6.2, MPL-2.0).
// Fonts: Alfa Slab One and Barlow Condensed (Google Fonts, OFL). Test: node tools/hill-cards-test.mjs
// To change a picture, raise ART_V: Discord keeps an old picture for as long as its address stays the same.
export const ART_V = 1;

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
const KEYS = Object.keys(LOOKS).filter((k) => !LOOKS[k].buy);
export const lookOf = (look, club) => (LOOKS[look] ? look : KEYS[Number(String(club).slice(-6)) % KEYS.length] || 'navy');   // no pick yet: always the same one for a club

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
const clean = (s, f) => Array.from(String(s == null ? '' : s).normalize('NFC')).filter((c) => F[f][c.codePointAt(0)]).join('').replace(/\s+/g, ' ').trim();
const wide = (s, f) => Array.from(s).reduce((n, c) => n + F[f][c.codePointAt(0)], 0);
const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Text that never runs past `max`: it shrinks to `min` first, then loses its end.
function txt(s, o) {
  const f = o.f || 'cond'; let t = clean(s, f), z = o.z; if (!t) return '';
  const w = wide(t, f); if (w * z > o.max) z = Math.max(o.min || z * 0.6, o.max / w);
  if (wide(t, f) * z > o.max) { while (t.length > 1 && wide(t + '...', f) * z > o.max) t = t.slice(0, -1).trimEnd(); t += '...'; }
  return `<text x="${o.x}" y="${o.y}" font-family="${f === 'slab' ? 'Alfa Slab One' : 'Barlow Condensed'}" font-weight="${f === 'slab' ? 400 : 800}" font-size="${z.toFixed(1)}" fill="${o.c || '#fff'}" text-anchor="${o.a || 'start'}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${xml(t)}</text>`;
}
const star = (x, y, r, c) => `<path fill="${c}" d="M${Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.42 : r; return (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); }).join('L')}Z"/>`;
const initials = (club) => { const w = clean(club, 'slab').replace(/^The /i, '').split(/[^\p{L}\p{N}]+/u).filter(Boolean); return (w.length > 1 ? w[0][0] + w[1][0] : (w[0] || '?').slice(0, 2)).toUpperCase(); };

// One club: { id, club, owner, look, farm, pose, logo (data URI or ''), man (data URI), stk (a sticker key or '') } → 1200×216
export function clubSvg(c) {
  const L = LOOKS[lookOf(c.look, c.id)], name = clean(c.owner, 'slab') ? c.owner : c.club || c.id;
  const rings = L.tex === 'ring' ? Array.from({ length: 13 }, (_, i) => `<circle cx="936" cy="86" r="${14 + i * 27}" fill="none" stroke="#ffebd2" stroke-opacity=".24" stroke-width="3"/>`).join('') : '<rect x="7" y="7" width="1186" height="202" fill="url(#t)"/>';
  const lamps = L.tex === 'lights' ? [900, 1010, 1120].map((x) => `<path d="M${x} 40L${x - 90} 220H${x + 90}Z" fill="#fff6cf" fill-opacity=".1"/>` + [0, 1, 2, 3, 4, 5].map((k) => `<circle cx="${x - 20 + (k % 3) * 20}" cy="${24 + Math.floor(k / 3) * 17}" r="7" fill="#fffbe0"/>`).join('')).join('') : '';
  const glint = (x, y, r) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="#fff" fill-opacity=".9"/>`;
  const shine = L.shine ? '<path d="M1010 7H1062L1000 209H948Z" fill="#fff" fill-opacity=".3"/><path d="M1080 7H1096L1034 209H1018Z" fill="#fff" fill-opacity=".3"/>' + glint(968, 48, 15) + glint(1172, 40, 11) : '';
  const S = STK[c.stk], max = S ? 560 : 660;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 216" width="1200" height="216"><defs>${TEX[L.tex]}${L.rainbow ? '<linearGradient id="rb" x2="1" y2=".5"><stop offset="0" stop-color="#ff8ad4"/><stop offset=".25" stop-color="#ffd36b"/><stop offset=".5" stop-color="#7dffb0"/><stop offset=".75" stop-color="#6bd3ff"/><stop offset="1" stop-color="#c79bff"/></linearGradient>' : ''}${c.farm ? BARN + WOOD : ''}
<linearGradient id="g"><stop offset="0" stop-color="${L.a}"/><stop offset="1" stop-color="${L.b}"/></linearGradient><linearGradient id="d"><stop offset=".74" stop-color="${L.pn}"/><stop offset="1" stop-color="${L.pn}" stop-opacity="0"/></linearGradient><clipPath id="c"><rect x="7" y="7" width="1186" height="202" rx="20"/></clipPath></defs>
<rect width="1200" height="216" rx="26" fill="${c.farm ? 'url(#wood)' : L.rainbow ? 'url(#rb)' : L.edge}"/><g clip-path="url(#c)"><rect x="7" y="7" width="1186" height="202" fill="url(#g)"/>${L.rainbow ? '<rect x="800" y="7" width="393" height="202" fill="url(#rb)"/>' : ''}${L.tex === 'lights' ? lamps : rings}${shine}
<rect x="254" y="7" width="760" height="202" fill="url(#d)"/><rect x="7" y="7" width="243" height="202" fill="${c.farm ? 'url(#barn)' : L.pn}"/><rect x="250" y="7" width="4" height="202" fill="#fff" fill-opacity=".8"/>
${c.logo ? `<image x="41" y="20" width="176" height="176" xlink:href="${c.logo}"/>` : `<circle cx="129" cy="108" r="74" fill="${c.farm ? L.pn : 'none'}" stroke="${L.edge}" stroke-width="7"/>` + txt(initials(c.club), { x: 129, y: 135, z: 76, max: 118, f: 'slab', c: L.lit, a: 'middle' })}
${txt(name, { x: 290, y: 104, z: 68, min: 36, max, f: 'slab', c: L.lit })}${txt([clean(c.club, 'cond'), c.id].filter(Boolean).join(' · '), { x: 292, y: 166, z: 44, min: 32, max })}
${S ? `<g transform="translate(926 108) rotate(-8)"><circle r="64" fill="#fff"/><circle r="57" fill="${S[1]}"/><g transform="scale(1.08)">${S[2]}</g></g>` : ''}
${c.man ? `<image x="1000" y="38" width="170" height="146" preserveAspectRatio="xMidYMid meet" image-rendering="optimizeSpeed" xlink:href="${c.man}"/>` : ''}</g></svg>`;
}

// The charge: { ch, df (names), rch, rdf (rank labels), sch, sdf (stars or null), need, why, farm, line: [away, home] odds, props: [{ n, k, o }], man } → 1200 wide
export function matchSvg(m) {
  const GOLD = '#ffd23f', TAN = '#d9c79a', props = (m.props || []).slice(0, 6), line = m.line && m.line[0] && m.line[1];
  let y = 280, body = '';
  const tile = (x, ty, h) => `<rect x="${x}" y="${ty}" width="551" height="${h}" rx="16" fill="#0d0a07" stroke="#5b4a2a" stroke-width="3"/>`;
  const head = (t) => { body += (m.farm ? `<rect x="35" y="${y + 14}" width="170" height="50" rx="10" fill="#0d0a07"/>` : '') + txt(t, { x: m.farm ? 50 : 35, y: y + 52, z: 36, max: 700, c: GOLD, ls: 3 }); y += 68; };
  if (line) { head('THE LINE'); [m.ch, m.df].forEach((n, i) => { const x = 35 + i * 579; body += tile(x, y, 82) + txt(n, { x: x + 24, y: y + 57, z: 46, min: 32, max: 330 }) + txt(m.line[i], { x: x + 527, y: y + 57, z: 46, max: 180, f: 'slab', c: GOLD, a: 'end' }); }); y += 82; }
  if (props.length) { head('PROPS'); props.forEach((p, i) => { const x = 35 + (i % 2) * 579, py = y + Math.floor(i / 2) * 126; body += tile(x, py, 114) + txt(p.n, { x: x + 22, y: py + 52, z: 44, min: 32, max: 340 }) + txt(p.k, { x: x + 22, y: py + 93, z: 35, max: 340, c: TAN }) + txt(p.o, { x: x + 529, y: py + 73, z: 46, max: 180, f: 'slab', c: GOLD, a: 'end' }); }); y += Math.ceil(props.length / 2) * 126 - 12; }
  const H = y + 36, need = Number(m.need) || 1, stars = m.sch != null && m.sdf != null;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1200 ${H}" width="1200" height="${H}"><defs>${BARN}${WOOD}<pattern id="p" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M1 0V26" stroke="#fff" stroke-opacity=".06" stroke-width="2"/></pattern>
<linearGradient id="g" x2="1" y2=".6"><stop offset="0" stop-color="#2a1206"/><stop offset=".6" stop-color="#6b2a0c"/><stop offset="1" stop-color="#3a1807"/></linearGradient></defs>
<rect width="1200" height="${H}" rx="26" fill="${m.farm ? 'url(#wood)' : '#c9962e'}"/><rect x="7" y="7" width="1186" height="${H - 14}" rx="20" fill="${m.farm ? 'url(#barn)' : 'url(#g)'}"/>${m.farm ? '' : `<rect x="7" y="7" width="1186" height="${H - 14}" rx="20" fill="url(#p)"/>`}
<rect x="35" y="35" width="1130" height="245" rx="18" fill="#0d0a07" stroke="#5b4a2a" stroke-width="3"/>
${txt(String(m.ch).toUpperCase() + (need > 1 ? ' MUST' : ' NEEDS'), { x: 64, y: 96, z: 44, min: 30, max: 620, c: '#ffd9a0' })}${txt(need > 1 ? 'WIN BY ' + need + '+' : 'ANY WIN', { x: 62, y: 196, z: 104, max: 680, f: 'slab', c: GOLD })}${txt(m.why, { x: 64, y: 252, z: 38, min: 30, max: 660 })}
${txt(m.rch + ' vs ' + m.rdf, { x: 1136, y: 106, z: 58, min: 32, max: 400, f: 'slab', a: 'end' })}${stars ? txt(m.sch, { x: 960, y: 166, z: 48, max: 80, c: TAN, a: 'end' }) + star(984, 149, 19, TAN) + txt('vs', { x: 1034, y: 166, z: 44, max: 60, c: TAN, a: 'middle' }) + txt(m.sdf, { x: 1090, y: 166, z: 48, max: 60, c: TAN, a: 'end' }) + star(1114, 149, 19, TAN) : ''}
${m.man ? `<image x="780" y="150" width="130" height="118" image-rendering="optimizeSpeed" xlink:href="${m.man}"/>` : ''}${body}</svg>`;
}
