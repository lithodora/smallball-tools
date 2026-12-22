// 🤖 Puts discord-bot/worker.js live on Cloudflare (code only). Run by .github/workflows/deploy-bot.yml.
// Uses Cloudflare's "put script content" call, which swaps the code and leaves the Worker's settings alone
// (KV / R2 / email bindings, secrets, variables, cron triggers). As a guard it reads the Worker's bindings
// before and after, and fails loudly if any went missing.
// Needs: CF_API_TOKEN (repo secret). Optional: CF_ACCOUNT_ID, CF_WORKER (found by themselves when left out).
import { readFileSync, readdirSync } from 'node:fs';

const TOKEN = process.env.CF_API_TOKEN;
if (!TOKEN) { console.error('❌ The repo secret CF_API_TOKEN is missing. See docs/DEPLOY-SETUP.md (Discord bot).'); process.exit(1); }
const API = 'https://api.cloudflare.com/client/v4';
async function cf(path, opt = {}) {
  const r = await fetch(API + path, { ...opt, headers: { Authorization: 'Bearer ' + TOKEN, ...(opt.headers || {}) } });
  let j = null; try { j = await r.json(); } catch (e) { }
  if (!r.ok || !j || j.success === false) {
    const why = j && j.errors ? j.errors.map((e) => e.code + ' ' + e.message).join('; ') : 'HTTP ' + r.status;
    throw new Error(path.replace(/accounts\/[^/]+/, 'accounts/…') + ': ' + why);
  }
  return j.result;
}

let account = process.env.CF_ACCOUNT_ID;
if (!account) {
  const list = await cf('/accounts?per_page=50');
  if (list.length !== 1) throw new Error('This token sees ' + list.length + ' Cloudflare accounts; set the repo secret CF_ACCOUNT_ID to pick one.');
  account = list[0].id;
}
let name = process.env.CF_WORKER;
if (!name) {
  const scripts = (await cf('/accounts/' + account + '/workers/scripts')).map((s) => s.id);
  const pick = scripts.length === 1 ? scripts : [/bot/i, /discord/i].map((re) => scripts.filter((s) => re.test(s))).find((l) => l.length === 1) || [];
  if (pick.length !== 1) throw new Error('Could not tell which Worker is the bot. Workers found: ' + scripts.join(', ') + '. Set the repo variable or secret CF_WORKER to its name.');
  name = pick[0];
}
console.log('🤖 Worker: ' + name);

const base = '/accounts/' + account + '/workers/scripts/' + encodeURIComponent(name);
const names = async () => ((await cf(base + '/settings')).bindings || []).map((b) => b.type + ':' + b.name).sort();
const before = await names();
// Guard: the bot Worker has the bot's secrets (BOT_TOKEN, SHARED_SECRET); refuse to overwrite any other Worker.
if (!before.some((b) => /:(BOT_TOKEN|SHARED_SECRET)$/.test(b))) throw new Error('Worker "' + name + '" has no BOT_TOKEN or SHARED_SECRET, so it does not look like the Discord bot. Nothing was uploaded. Set CF_WORKER to the bot Worker\'s name.');
console.log('Bindings before (' + before.length + '): ' + before.join(', '));

const code = readFileSync('discord-bot/worker.js', 'utf8');
if (!/export default\s*\{/.test(code)) throw new Error('discord-bot/worker.js is not a module Worker (no export default).');
const fd = new FormData();
fd.append('metadata', new Blob([JSON.stringify({ main_module: 'worker.js' })], { type: 'application/json' }));
fd.append('worker.js', new Blob([code], { type: 'application/javascript+module' }), 'worker.js');
// 🎨 The drawing kit for club cards and matchup graphics (discord-bot/art/), loaded by worker.js only when needed.
const TYPES = { mjs: 'application/javascript+module', wasm: 'application/wasm', ttf: 'application/octet-stream', png: 'application/octet-stream' };
for (const f of readdirSync('discord-bot/art')) { const t = TYPES[f.split('.').pop()]; if (t) fd.append('art/' + f, new Blob([readFileSync('discord-bot/art/' + f)], { type: t }), 'art/' + f); }
await cf(base + '/content', { method: 'PUT', body: fd });
console.log('✅ Code uploaded (' + code.length + ' bytes).');

const after = await names();
const lost = before.filter((b) => after.indexOf(b) < 0);
if (lost.length) { console.error('❌ Bindings missing after the upload: ' + lost.join(', ') + '. Re-add them in Cloudflare → the Worker → Settings → Bindings.'); process.exit(1); }
console.log('✅ All ' + after.length + ' bindings still there. The bot is live.');
