// Sets up the reminder sender on Cloudflare. Run by .github/workflows/notifications.yml. No packages needed.
// Safe to run again: it keeps the existing keys, so people stay subscribed.
import { readFile, writeFile } from 'node:fs/promises';
const API = process.env.CF_API || 'https://api.cloudflare.com/client/v4';
const TOKEN = (process.env.CLOUDFLARE_API_TOKEN || '').trim(), NAME = 'agaii-push';
const CONFIG = new URL('../push-config.json', import.meta.url);
if (!TOKEN) { console.error('The secret CLOUDFLARE_API_TOKEN is missing. Add it in GitHub: Settings > Secrets and variables > Actions.'); process.exit(1); }

async function cf(method, path, body, okMissing) {
  const form = body instanceof FormData;
  const res = await fetch(API + path, { method, headers: { Authorization: 'Bearer ' + TOKEN, ...(body && !form ? { 'Content-Type': 'application/json' } : {}) }, body: body ? (form ? body : JSON.stringify(body)) : undefined });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.success === false) {
    if (okMissing) return null;
    throw new Error(`${method} ${path.replace(/accounts\/[^/]+/, 'accounts/…')} → ${res.status} ${(data.errors || []).map(e => e.code + ' ' + e.message).join('; ')}`);
  }
  return data.result;
}

const accounts = await cf('GET', '/accounts');
if (accounts.length !== 1) throw new Error(`This token can see ${accounts.length} accounts. It must be limited to exactly one.`);
const base = '/accounts/' + accounts[0].id, script = base + '/workers/scripts/' + NAME;

const spaces = await cf('GET', base + '/storage/kv/namespaces?per_page=100');
const kv = spaces.find(n => n.title === NAME) || await cf('POST', base + '/storage/kv/namespaces', { title: NAME });

const config = JSON.parse(await readFile(CONFIG, 'utf8').catch(() => '{}'));
const secrets = (await cf('GET', script + '/secrets', null, true) || []).map(s => s.name);
const keep = !!config.vapidPublicKey && ['VAPID_PRIVATE_JWK', 'VAPID_PUBLIC_KEY'].every(n => secrets.includes(n));
let publicKey = config.vapidPublicKey;
const bindings = [{ type: 'kv_namespace', name: 'SUBS', namespace_id: kv.id }, { type: 'durable_object_namespace', name: 'COUNTER', class_name: 'Counter' }];
// The counter's small database is created once
const tag = (await cf('GET', base + '/workers/scripts')).find(s => s.id === NAME)?.migration_tag;
const migrations = tag ? undefined : { new_tag: 'v1', steps: [{ new_sqlite_classes: ['Counter'] }] };
if (!keep) {
  const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  publicKey = Buffer.from(await crypto.subtle.exportKey('raw', pair.publicKey)).toString('base64url');
  bindings.push({ type: 'secret_text', name: 'VAPID_PUBLIC_KEY', text: publicKey }, { type: 'secret_text', name: 'VAPID_PRIVATE_JWK', text: JSON.stringify(await crypto.subtle.exportKey('jwk', pair.privateKey)) });
}

const form = new FormData();
form.set('metadata', new Blob([JSON.stringify({ main_module: 'worker.js', compatibility_date: '2026-01-01', bindings, ...(migrations ? { migrations } : {}), ...(keep ? { keep_bindings: ['secret_text'] } : {}) })], { type: 'application/json' }));
form.set('worker.js', new Blob([await readFile(new URL('./worker.js', import.meta.url))], { type: 'application/javascript+module' }), 'worker.js');
await cf('PUT', script, form);

// A new Cloudflare account has no web address yet, and the timer needs one first
let sub = (await cf('GET', base + '/workers/subdomain', null, true))?.subdomain;
if (!sub) sub = (await cf('PUT', base + '/workers/subdomain', { subdomain: 'agaii-' + Math.random().toString(36).slice(2, 8) })).subdomain;
await cf('POST', script + '/subdomain', { enabled: true });
await cf('PUT', script + '/schedules', [{ cron: '*/2 * * * *' }]);

await writeFile(CONFIG, JSON.stringify({ endpoint: `https://${NAME}.${sub}.workers.dev`, vapidPublicKey: publicKey }, null, 1) + '\n');
console.log(keep ? 'Updated. Existing keys kept.' : 'Set up with new keys.');
