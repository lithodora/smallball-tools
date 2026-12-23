#!/usr/bin/env node
// 🎨 Collector Cards club colours (Benton, Dec 22: "Need to use actual team colors"): each club's real SmallBall cap and
// uniform numbers (hat/uni, the same ones SmallBall's game recolours its men with) → docs/cards/club-colors.json, so the
// SmallBall men on the checklist (/cards/) and on Legends cards in packs wear their club's own uniform.
// From files the repo already has (season standings, Player leaders, the season packs), then SmallBall's club profile
// (SB_COOKIE) for clubs on a card that are still missing (old PL1 champions), up to --max a run. Never forgets a club.
// A club SmallBall has no colours for is retried after a week; until then its men wear SmallBall's plain uniform.
import fs from 'node:fs';
const P = (f) => new URL('../' + f, import.meta.url), J = (f, d) => { try { return JSON.parse(fs.readFileSync(P(f), 'utf8')); } catch { return d; } };
const MAX = +((process.argv.find((a) => a.startsWith('--max=')) || '').slice(6) || 120), COOKIE = process.env.SB_COOKIE || '';
const FILE = 'docs/cards/club-colors.json', old = J(FILE, {}) || {}, C = { ...(old.c || {}) }, miss = { ...(old.miss || {}) };
const put = (t, h, u) => { if (h != null && u != null && Number.isFinite(+h) && Number.isFinite(+u)) { C[t] = [+h, +u]; delete miss[t]; } };
for (const sn of fs.readdirSync(P('docs/seasons')).filter((x) => /^\d+$/.test(x)).sort((a, b) => a - b))
  for (const L of Object.values(J(`docs/seasons/${sn}/standings.json`, {}) || {})) for (const r of (L && L.rows) || []) put(r.team_id, r.hat, r.uni);
for (const [t, v] of Object.entries((J('docs/players/leaders.json', {}) || {}).teams || {})) if (v) put(t, v.hat, v.uni);
for (const sd of fs.readdirSync(P('docs/cards/packs')).filter((x) => /^\d+$/.test(x)).sort((a, b) => a - b))
  for (const f of fs.readdirSync(P('docs/cards/packs/' + sd)).filter((x) => /^\d+\.json$/.test(x))) { const c = (J(`docs/cards/packs/${sd}/${f}`, {}) || {}).club || {}; put(c.t, c.hat, c.uni); }
// clubs on the cards (plus the two clubs in Lore stories: Ryes Crew 7258, New York 9 #1)
const want = new Set(['7258', '1']);
for (const s of (J('docs/cards/sets.json', {}) || {}).sets || []) for (const c of s.cards || []) if (c.club) want.add(String(c.club));
const WEEK = 7 * 864e5, due = [...want].filter((t) => !C[t] && !(miss[t] && Date.now() - Date.parse(miss[t]) < WEEK)).slice(0, MAX);
let got = 0, none = 0;
if (COOKIE && due.length) for (const t of due) {
  try {
    const r = await fetch('https://play.smallball.com/teams/' + t + '/profile', { headers: { Accept: 'application/json', 'User-Agent': 'SmallBall-Tools card colours (github.com/slipnsliders/smallball-tools)', Cookie: COOKIE } });
    if (r.status === 401 || r.status === 403) { console.log('🎨 Paused: SmallBall needs a fresh log-in cookie (SB_COOKIE).'); break; }
    const pr = r.ok ? await r.json() : null;
    if (pr && pr.hat != null && pr.uni != null) { put(t, pr.hat, pr.uni); got++; } else { miss[t] = new Date().toISOString(); none++; }
  } catch { miss[t] = new Date().toISOString(); none++; }
  await new Promise((ok) => setTimeout(ok, 200));
}
const have = [...want].filter((t) => C[t]).length;
const sorted = (o) => Object.fromEntries(Object.entries(o).sort((a, b) => a[0] - b[0]));
const body = { c: sorted(C), miss: sorted(miss) };
if (JSON.stringify({ c: old.c, miss: old.miss }) === JSON.stringify(body)) console.log('🎨 No colour changes.');
else { fs.writeFileSync(P(FILE), JSON.stringify(body)); console.log(`🎨 ${Object.keys(C).length} clubs' colours saved.`); }
console.log(`🎨 Card clubs with colours: ${have} of ${want.size} (${got} read from SmallBall now, ${none} with none).`);
