// 🤖 SmallBall Discord bot relay (Cloudflare Worker)
// Discord sends every button tap and slash command here. We check Discord's signature, answer within 3 seconds
// ("thinking…", only the player sees it), then hand the request to the right Apps Script, which edits that reply.
//
// Settings (Worker → Settings → Variables and Secrets):
//   DISCORD_PUBLIC_KEY  app's Public Key (General Information)          plain text is fine
//   APP_ID              app's Application ID                              plain text is fine
//   GUILD_ID            the Discord server ID                             plain text is fine
//   BOT_TOKEN           Bot → Reset Token                                 SECRET
//   SHARED_SECRET       from 🏆 Tournament → 🤖 Discord bot keys          SECRET
//   TOURNEY_URL         tournament script Web app URL (…/exec)            SECRET
//   HILL_URL            Hold the Hill script Web app URL (…/exec)         SECRET
// Once: open https://<worker>/register?key=<SHARED_SECRET> to add the slash commands to the server.

const API = 'https://discord.com/api/v10';
const BOARD = 'https://slipnsliders.github.io/smallball-tools/hill/board.json';
const EPHEMERAL = 64;

const ITEM_CHOICES = [
  ['🥊 Knockout Punch (Brass Knuckles, at the Ace)', 'knuckles'], ['🧽 Margin Eraser', 'eraser'], ['🪜 Ladder Jump', 'jump'],
  ['🪜 Ladder Jump+', 'jumpplus'], ['🔁 Mulligan', 'mulligan'], ['💰 Bounty Hunter', 'bounty'],
].map(([name, value]) => ({ name, value }));
const SHOP_CHOICES = ITEM_CHOICES.map((c) => (c.value === 'knuckles' ? { name: '🥊 Brass Knuckles', value: 'knuckles' } : c)).concat([{ name: '🌧️ Rain Delay', value: 'rain' }]);

const STR = 3, INT = 4;
const COMMANDS = [
  // 🏆 tournaments → TOURNEY_URL
  { name: 'signup', description: '🏆 Sign up for the tournament in this channel', options: [
    { type: STR, name: 'club_id', description: 'Your SmallBall club ID (blank = your usual club)', required: false, max_length: 12 },
    { type: STR, name: 'club_name', description: 'Club name (only if we don\'t know it yet)', required: false, max_length: 60 },
    { type: INT, name: 'stars', description: 'Club stars (0-10)', required: false, min_value: 0, max_value: 10 },
    { type: STR, name: 'tournament', description: 'Which tournament (only outside its channel)', required: false, max_length: 60 }] },
  { name: 'withdraw', description: '👋 Take your club out of the tournament in this channel', options: [
    { type: STR, name: 'club_id', description: 'Which club (only if you have two in)', required: false, max_length: 12 },
    { type: STR, name: 'tournament', description: 'Which tournament (only outside its channel)', required: false, max_length: 60 }] },
  { name: 'entry', description: '🎟️ See which tournaments you\'re signed up for' },
  // ⛰️ Hold the Hill → HILL_URL
  { name: 'charge', description: '🥊 Charge the Hill (same rules as the Master Form)', options: [
    { type: STR, name: 'opponent', description: 'Who you\'re charging (start typing)', required: true, autocomplete: true },
    { type: STR, name: 'item', description: 'Use an item on this charge', required: false, choices: ITEM_CHOICES },
    { type: STR, name: 'club', description: 'Charging with (Farm club ID, only if you have several)', required: false, max_length: 12 }] },
  { name: 'item', description: '🛒 Buy an item with Brawl Bucks', options: [
    { type: STR, name: 'item', description: 'What to buy', required: true, choices: SHOP_CHOICES }] },
  { name: 'bet', description: '🎰 Place a sportsbook bet (play money)', options: [
    { type: STR, name: 'pick', description: 'Your bet (start typing)', required: true, autocomplete: true },
    { type: INT, name: 'stake', description: 'Brawl Bucks (0 = your daily free bet)', required: false, min_value: 0 }] },
  { name: 'reach', description: '🔎 Who can I charge?' },
  { name: 'me', description: '💰 My Brawl Bucks, items, charge and recovery' },
];
const ROUTE = { signup: 'tourney', withdraw: 'tourney', entry: 'tourney', charge: 'hill', item: 'hill', bet: 'hill', reach: 'hill', me: 'hill' };

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (req.method === 'GET' && url.pathname === '/register') return register(env, url.searchParams.get('key'));
    // The scripts post bot messages (the 🏆 Sign me up button) through here: Discord turns away Google's servers.
    if (req.method === 'POST' && url.pathname === '/send') {
      const o = await req.json().catch(() => ({}));
      if (!o.secret || o.secret !== env.SHARED_SECRET || !/^\d{15,21}$/.test(String(o.channel_id || ''))) return new Response('not allowed', { status: 403 });
      const r = await fetch(`${API}/channels/${o.channel_id}/messages`, { method: 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN }, body: JSON.stringify(o.body || {}) });
      return new Response(await r.text(), { status: r.status, headers: { 'content-type': 'application/json' } });
    }
    if (req.method !== 'POST') return new Response('SmallBall bot relay is up.', { status: 200 });
    const body = await req.text();
    if (!(await verify(env, req, body))) return new Response('bad signature', { status: 401 });
    const i = JSON.parse(body);
    if (i.type === 1) return json({ type: 1 });                      // PING
    if (i.type === 4) return json({ type: 8, data: { choices: await suggest(i) } });   // autocomplete
    const user = (i.member && i.member.user) || i.user || {};
    const base = { user: { id: user.id, username: user.username, global_name: user.global_name }, channel_id: i.channel_id, guild_id: i.guild_id, app_id: i.application_id, token: i.token };

    // 🏆 buttons on the tournament sign-up post
    if (i.type === 3) {
      const id = i.data.custom_id;
      if (id === 'tsignup') return json({ type: 9, data: { custom_id: 'tsignup_modal', title: '🏆 Sign me up', components: [
        { type: 1, components: [{ type: 4, custom_id: 'club_id', label: 'Club ID (blank = your usual club)', style: 1, required: false, max_length: 12, placeholder: 'e.g. 8897' }] },
        { type: 1, components: [{ type: 4, custom_id: 'stars', label: 'Club stars (optional)', style: 1, required: false, max_length: 3, placeholder: '0-10' }] }] } });
      const act = id === 'tentry' ? 'entry' : id === 'twithdraw' ? 'withdraw' : '';
      if (!act) return json({ type: 4, data: { flags: EPHEMERAL, content: 'That button is out of date.' } });
      ctx.waitUntil(forward(env, 'tourney', Object.assign(base, { action: act })));
      return json({ type: 5, data: { flags: EPHEMERAL } });
    }
    // 🏆 the sign-up box
    if (i.type === 5 && i.data.custom_id === 'tsignup_modal') {
      const v = {}; (i.data.components || []).forEach((row) => (row.components || []).forEach((c) => { v[c.custom_id] = c.value; }));
      ctx.waitUntil(forward(env, 'tourney', Object.assign(base, { action: 'signup', club_id: v.club_id || '', stars: v.stars || '' })));
      return json({ type: 5, data: { flags: EPHEMERAL } });
    }
    // slash commands
    if (i.type === 2) {
      const name = i.data.name, where = ROUTE[name];
      if (!where) return json({ type: 4, data: { flags: EPHEMERAL, content: 'Unknown command.' } });
      const opts = {}; (i.data.options || []).forEach((o) => { opts[o.name] = o.value; });
      console.log('cmd', name, JSON.stringify(opts));
      ctx.waitUntil(forward(env, where, Object.assign(base, opts, { action: name })));
      return json({ type: 5, data: { flags: EPHEMERAL } });
    }
    return json({ type: 4, data: { flags: EPHEMERAL, content: 'Not sure what to do with that.' } });
  },
};

const json = (o) => new Response(JSON.stringify(o), { headers: { 'content-type': 'application/json' } });
const hex = (h) => new Uint8Array(h.match(/../g).map((b) => parseInt(b, 16)));

async function verify(env, req, body) {
  const sig = req.headers.get('X-Signature-Ed25519'), ts = req.headers.get('X-Signature-Timestamp');
  if (!sig || !ts || !env.DISCORD_PUBLIC_KEY) return false;
  try {
    const key = await crypto.subtle.importKey('raw', hex(env.DISCORD_PUBLIC_KEY), { name: 'Ed25519' }, false, ['verify']);
    return await crypto.subtle.verify('Ed25519', key, hex(sig), new TextEncoder().encode(ts + body));
  } catch (e) {
    const key = await crypto.subtle.importKey('raw', hex(env.DISCORD_PUBLIC_KEY), { name: 'NODE-ED25519', namedCurve: 'NODE-ED25519' }, false, ['verify']);
    return await crypto.subtle.verify('NODE-ED25519', key, hex(sig), new TextEncoder().encode(ts + body));
  }
}

// Hand the request to Apps Script. It edits the reply itself; we only step in if it never answered.
async function forward(env, where, payload) {
  const target = where === 'hill' ? env.HILL_URL : env.TOURNEY_URL;
  let content = '';
  try {
    const r = await fetch(target, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ secret: env.SHARED_SECRET }, payload)), redirect: 'follow' });
    const o = await r.json().catch(() => null);
    if (o && o.replied) return;
    content = (o && o.content) || '❌ The ' + (where === 'hill' ? 'Hill' : 'tournament') + ' didn\'t answer. Try again in a minute.';
  } catch (e) { content = '❌ Couldn\'t reach the ' + (where === 'hill' ? 'Hill' : 'tournament') + '. Try again in a minute.'; }
  await fetch(`${API}/webhooks/${payload.app_id}/${payload.token}/messages/@original`, { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ content, allowed_mentions: { parse: [] } }) });
}

// Pick lists while typing (/charge opponent, /bet pick), from the public HtH Leaderboard data.
let boardCache = { at: 0, d: null };
async function board() {
  if (boardCache.d && Date.now() - boardCache.at < 60000) return boardCache.d;
  try { const r = await fetch(BOARD + '?t=' + Math.floor(Date.now() / 60000), { cf: { cacheTtl: 30 } }); if (r.ok) boardCache = { at: Date.now(), d: await r.json() }; } catch (e) { }
  return boardCache.d || {};
}
const cut = (s) => String(s).slice(0, 100);
async function suggest(i) {
  const focus = (i.data.options || []).find((o) => o.focused) || {}, typed = String(focus.value || '').toLowerCase().trim();
  const D = await board();
  let list = [];
  if (i.data.name === 'charge') {
    if (D.ace) list.push({ name: '♠ THE ACE: ' + D.ace.name + ' (title shot)', value: 'ace' });
    (D.ladder || []).forEach((p) => p.opt && list.push({ name: p.opt, value: p.opt }));
    if (D.farm) { if (D.farm.ace) list.push({ name: '🌱 🐕 THE FARM DOG: ' + D.farm.ace.name, value: 'farmdog' }); (D.farm.ladder || []).forEach((p) => p.opt && list.push({ name: p.opt, value: p.opt })); }
  } else if (i.data.name === 'bet') {
    (D.betOpts || []).forEach((l) => list.push({ name: l, value: l }));
  }
  if (typed) list = list.filter((c) => c.name.toLowerCase().indexOf(typed) >= 0);
  return list.slice(0, 25).map((c) => ({ name: cut(c.name), value: cut(c.value) }));
}

async function register(env, key) {
  if (!key || key !== env.SHARED_SECRET) return new Response('not allowed', { status: 403 });
  const r = await fetch(`${API}/applications/${env.APP_ID}/guilds/${env.GUILD_ID}/commands`, { method: 'PUT', headers: { 'content-type': 'application/json', Authorization: 'Bot ' + env.BOT_TOKEN }, body: JSON.stringify(COMMANDS) });
  const t = await r.text();
  return new Response(r.ok ? '✅ ' + COMMANDS.length + ' slash commands added: /' + COMMANDS.map((c) => c.name).join(' /') : '❌ Discord said ' + r.status + ': ' + t.slice(0, 500), { status: r.ok ? 200 : 500, headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
