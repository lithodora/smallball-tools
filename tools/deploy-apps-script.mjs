// Pushes one .gs file into an Apps Script project and moves its web app deployment to a new version,
// through Google's Apps Script API (no pasting, no Deploy dialog).
//   node tools/deploy-apps-script.mjs <file.gs> <label>
// Env: SCRIPT_ID, DEPLOYMENT_ID (optional: skip to only update the code), CLIENT_ID, CLIENT_SECRET, REFRESH_TOKEN.
import { readFileSync } from 'node:fs';

const [file, label = 'script'] = process.argv.slice(2);
const clean = (v) => String(v || '').trim().replace(/^["']|["']$/g, '');   // stray spaces, line breaks or quotes from pasting
const [SCRIPT_ID, DEPLOYMENT_ID, CLIENT_ID, CLIENT_SECRET, REFRESH_TOKEN] = ['SCRIPT_ID', 'DEPLOYMENT_ID', 'CLIENT_ID', 'CLIENT_SECRET', 'REFRESH_TOKEN'].map((k) => clean(process.env[k]));
const die = (m) => { console.error('❌ ' + label + ': ' + m); process.exit(1); };
if (!file) die('no file given');
if (!SCRIPT_ID) { console.log('⏭️ ' + label + ': no script ID set, skipping.'); process.exit(0); }
if (!CLIENT_ID || !CLIENT_SECRET || !REFRESH_TOKEN) die('missing CLIENT_ID / CLIENT_SECRET / REFRESH_TOKEN secrets');

const API = 'https://script.googleapis.com/v1/projects/' + SCRIPT_ID;
const source = readFileSync(file, 'utf8');
const version = (/\(v(\d+\.\d+)/.exec(source.slice(0, 400)) || [])[1] || '';

async function token() {
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: CLIENT_ID, client_secret: CLIENT_SECRET, refresh_token: REFRESH_TOKEN, grant_type: 'refresh_token' }) });
  const j = await r.json();
  if (!j.access_token) die('Google login failed: ' + JSON.stringify(j) + (j.error === 'invalid_client' ? ' → the Client ID or Client secret secret is off (Client ID ends in .apps.googleusercontent.com and is ' + CLIENT_ID.length + ' characters here)' : j.error === 'invalid_grant' ? ' → the refresh token is wrong or expired: make a new one in the OAuth Playground' : ''));
  return j.access_token;
}
async function call(tok, method, url, body) {
  const r = await fetch(url, { method, headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  const txt = await r.text();
  if (!r.ok) die(method + ' ' + url.replace(API, '') + ' → ' + r.status + ' ' + txt.slice(0, 600));
  return txt ? JSON.parse(txt) : {};
}

const tok = await token();
// 1. The project's files as they are now; replace the one code file, keep everything else (manifest, other files).
const content = await call(tok, 'GET', API + '/content');
const files = content.files || [];
const code = files.filter((f) => f.type === 'SERVER_JS');
const target = code.length === 1 ? code[0] : code.find((f) => f.name === 'Code');
if (!target) die('found ' + code.length + ' code files (' + code.map((f) => f.name).join(', ') + '); expected one, or one named Code');
if (target.source === source) console.log('ℹ️ ' + label + ': code already up to date.');
target.source = source;
await call(tok, 'PUT', API + '/content', { files });
console.log('✅ ' + label + ': code saved (' + target.name + '.gs, ' + Math.round(source.length / 1024) + ' KB' + (version ? ', v' + version : '') + ').');
if (!DEPLOYMENT_ID) { console.log('⏭️ ' + label + ': no deployment ID set, so the web app stays on its current version.'); process.exit(0); }

// 2. A new version, and the existing web app deployment moved onto it (same URL, so the bot keeps working).
const desc = (version ? 'v' + version + ' · ' : '') + 'from GitHub ' + (process.env.GITHUB_SHA || '').slice(0, 7);
const v = await call(tok, 'POST', API + '/versions', { description: desc });
const dep = await call(tok, 'GET', API + '/deployments/' + DEPLOYMENT_ID);
await call(tok, 'PUT', API + '/deployments/' + DEPLOYMENT_ID, { deploymentConfig: {
  scriptId: SCRIPT_ID, versionNumber: v.versionNumber, manifestFileName: (dep.deploymentConfig && dep.deploymentConfig.manifestFileName) || 'appsscript', description: desc } });
console.log('🚀 ' + label + ': web app deployment now on version ' + v.versionNumber + ' (' + desc + ').');
