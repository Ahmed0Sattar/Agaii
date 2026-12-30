// node tests/push.mjs : checks the reminder sender and its setup script without touching Cloudflare
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import worker, { goodEndpoint, Counter } from '../push-worker/worker.js';

for (const bad of ['http://fcm.googleapis.com/x', 'https://evil.com/fcm.googleapis.com', 'https://fcm.googleapis.com.evil.com/x', 'https://fcm.googleapis.com:8080/x', 'https://a@fcm.googleapis.com/x', 'https://127.0.0.1/', '', null, 'https://fcm.googleapis.com/' + 'x'.repeat(900)]) assert.equal(goodEndpoint(bad), false, String(bad).slice(0, 60));
for (const ok of ['https://fcm.googleapis.com/fcm/send/a', 'https://web.push.apple.com/Qabc', 'https://updates.push.services.mozilla.com/wpush/v2/a', 'https://wns2-par02p.notify.windows.com/w/?token=a']) assert.ok(goodEndpoint(ok), ok);

const db = new Map(); let writes = 0;
const SUBS = {
  async getWithMetadata(k) { return { value: db.has(k) ? '' : null, metadata: db.get(k) ?? null }; },
  async put(k, v, o) { writes++; db.set(k, o.metadata); }, async delete(k) { db.delete(k); },
  async list({ prefix, limit }) { const all = [...db.keys()].filter(k => k.startsWith(prefix)).sort(); return { keys: all.slice(0, limit).map(name => ({ name, metadata: db.get(name) })), list_complete: all.length <= limit }; }
};
const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const env = { SUBS, VAPID_PUBLIC_KEY: 'pub', VAPID_PRIVATE_JWK: JSON.stringify(await crypto.subtle.exportKey('jwk', pair.privateKey)) };
const call = (path, body, origin = 'https://ahmed0sattar.github.io') => worker.fetch(new Request('https://w.dev' + path, { method: 'POST', headers: { Origin: origin }, body: JSON.stringify(body) }), env);
const E = n => 'https://fcm.googleapis.com/fcm/send/' + n;

assert.equal((await call('/subscribe', { endpoint: E(1), slots: [1080] }, 'https://evil.com')).status, 403);
assert.equal((await call('/subscribe', { endpoint: 'https://evil.com/', slots: [1080] })).status, 400);
assert.equal((await call('/subscribe', { endpoint: E(1), slots: [] })).status, 400);
assert.equal((await call('/test', { endpoint: E(1) })).status, 404);
assert.equal(db.size, 0);

for (let n = 0; n < 200; n++) assert.equal((await call('/subscribe', { endpoint: E(n), slots: [1080] })).status, 200); // 21:00 in Iraq
const before = writes; await call('/subscribe', { endpoint: E(1), slots: [1080] }); assert.equal(writes, before, 'no write when nothing changed');

let sent = [], reply = 201; const real = globalThis.fetch;
globalThis.fetch = async (url, o) => { sent.push({ url, o, at: clock }); return new Response(null, { status: reply }); };
let clock = 0;
const day = async () => { sent = []; for (let m = 0; m < 1440; m += 2) { clock = m; await worker.scheduled({ scheduledTime: Date.UTC(2026, 11, 29, 0, m) }, env); } };
await day();
assert.equal(new Set(sent.map(s => s.url)).size, 200); assert.equal(sent.length, 200, 'exactly one each');
assert.ok(sent.every(s => s.at >= 1080 && s.at < 1110), 'within 30 minutes of the chosen time');
const [, tok] = sent[0].o.headers.Authorization.match(/^vapid t=([^,]+), k=pub$/), [hd, cl, sg] = tok.split('.');
assert.ok(await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, pair.publicKey, Buffer.from(sg, 'base64url'), Buffer.from(hd + '.' + cl)));
assert.equal(JSON.parse(Buffer.from(cl, 'base64url')).aud, 'https://fcm.googleapis.com');
assert.equal(sent[0].o.body, undefined, 'no content is sent');

await call('/subscribe', { endpoint: E(0), slots: [360, 1439] }); await call('/unsubscribe', { endpoint: E(1) }); await day();
assert.equal(sent.filter(s => s.url === E(0)).length, 2); assert.equal(sent.filter(s => s.url === E(1)).length, 0); assert.equal(sent.length, 200);
reply = 410; await day(); if (db.size) console.log('left', [...db.entries()]); assert.equal(db.size, 0, 'people who left are deleted');
globalThis.fetch = real;

// Page counts
const lite = new DatabaseSync(':memory:');
const counter = new Counter({ storage: { sql: { exec: (q, ...v) => { const s = lite.prepare(q); return /^SELECT/.test(q) ? s.all(...v) : (s.run(...v), []); } } } });
env.COUNTER = { idFromName: x => x, get: () => ({ fetch: (u, o) => counter.fetch(new Request(u, o)) }) };
for (const bad of [{ p: '../x', l: 'en' }, { p: 'gad', l: 'fr' }, { l: 'en' }, null]) assert.equal((await call('/count', bad)).status, 400);
assert.equal((await call('/count', { p: 'gad', l: 'en' }, 'https://evil.com')).status, 403);
for (let n = 0; n < 3; n++) assert.equal((await call('/count', { p: 'gad', l: 'ckb', f: n ? undefined : 'social', name: 'secret' })).status, 204);
const totals = await (await worker.fetch(new Request('https://w.dev/totals', { headers: { Origin: 'https://ahmed0sattar.github.io' } }), env)).json();
assert.deepEqual(totals.rows.map(r => r.slice(1)).filter(r => !r[0].startsWith('h:')).sort(), [['f:social', 1], ['l:ckb', 3], ['p:gad', 3]]);
assert.equal(totals.rows.filter(r => /^h:([0-9]|1[0-9]|2[0-3])$/.test(r[1])).length, 1, 'the hour is counted once a visit');
// First page of a visit: separate totals, only known answers, rare countries hidden
const visit = async (cc, b) => { const r = new Request('https://w.dev/count', { method: 'POST', headers: { Origin: 'https://ahmed0sattar.github.io' }, body: JSON.stringify({ p: 'index', l: 'en', ...b }) }); Object.defineProperty(r, 'cf', { value: { country: cc, city: 'Erbil' } }); return worker.fetch(r, env); };
for (let n = 0; n < 3; n++) await visit('IQ', { f: 'social', r: 'instagram', v: 'phone', a: 'app', u: 'new' });
await visit('SE', { f: 'direct', r: 'evil', v: '<b>', a: 5, u: 'back' });
await visit('IQ', { v: 'phone', u: 'new' }); // not the first page: nothing extra
await call('/count', { p: 'o-reset-low-1-4-2', l: 'en' });
const more = Object.fromEntries((await (await worker.fetch(new Request('https://w.dev/totals', { headers: { Origin: 'https://ahmed0sattar.github.io' } }), env)).json()).rows.map(r => r.slice(1)));
assert.equal(more['g:IQ'], 3); assert.equal(more['g:ZZ'], 1); assert.equal(more['g:SE'], undefined);
assert.equal(more['r:instagram'], 3); assert.equal(more['v:phone'], 3); assert.equal(more['a:app'], 3); assert.equal(more['u:new'], 3); assert.equal(more['u:back'], 1);
assert.equal(more['l:en'], 5, 'ratings are not counted as pages in a language'); assert.ok(!JSON.stringify(more).match(/evil|<b>|Erbil/));
for (let n = 0; n < 700; n++) await call('/count', { p: 'junk-' + n, l: 'en' });
assert.ok(lite.prepare('SELECT count(*) c FROM c').get().c <= 600, 'junk names cannot fill the store');

// Setup script against a pretend Cloudflare
const cfg = new URL('../push-config.json', import.meta.url), saved = await readFile(cfg, 'utf8');
let log = [], secretsSet = false;
const srv = createServer((q, r) => { let b = ''; q.setEncoding('latin1'); q.on('data', d => b += d).on('end', () => {
  log.push(q.method + ' ' + q.url); assert.equal(q.headers.authorization, 'Bearer T');
  const out = (s, x) => { r.writeHead(s, { 'Content-Type': 'application/json' }); r.end(JSON.stringify({ success: s < 400, errors: s < 400 ? [] : [{ code: 1, message: 'missing' }], result: x })); };
  if (q.url === '/accounts') return out(200, [{ id: 'A' }]);
  if (q.url.includes('namespaces?')) return out(200, secretsSet ? [{ title: 'agaii-push', id: 'K' }] : []);
  if (q.url.endsWith('namespaces')) return out(200, { id: 'K' });
  if (q.url.endsWith('/workers/scripts')) return out(200, secretsSet ? [{ id: 'agaii-push', migration_tag: 'v1' }] : []);
  if (q.url.endsWith('/secrets')) return secretsSet ? out(200, [{ name: 'VAPID_PUBLIC_KEY' }, { name: 'VAPID_PRIVATE_JWK' }]) : out(404);
  if (q.method === 'PUT' && q.url.endsWith('/agaii-push')) { assert.equal(b.includes('VAPID_PRIVATE_JWK","text'), !secretsSet); assert.equal(b.includes('keep_bindings'), secretsSet); assert.ok(b.includes('"namespace_id":"K"')); assert.equal(b.includes('new_sqlite_classes'), !secretsSet); secretsSet = true; return out(200, {}); }
  if (q.method === 'GET' && q.url.endsWith('/workers/subdomain')) return log.filter(x => x === 'GET ' + q.url).length > 1 ? out(200, { subdomain: 'sub' }) : out(404);
  if (q.url.endsWith('/schedules') && !log.some(x => x === 'PUT /accounts/A/workers/subdomain')) return out(403);
  if (q.method === 'PUT' && q.url.endsWith('/workers/subdomain')) return out(200, { subdomain: 'sub' });
  out(200, {});
}); }).listen(0);
await new Promise(r => srv.once('listening', r));
const run = () => new Promise(r => { let o = ''; const p = spawn(process.execPath, [new URL('../push-worker/deploy.mjs', import.meta.url).pathname], { env: { PATH: process.env.PATH, CLOUDFLARE_API_TOKEN: 'T', CF_API: 'http://127.0.0.1:' + srv.address().port } }); p.stdout.on('data', d => o += d); p.stderr.on('data', d => o += d); p.on('close', c => r([c, o])); });
try {
  await writeFile(cfg, '{"endpoint":"","vapidPublicKey":""}');
  let [code, o] = await run(); assert.equal(code, 0, o);
  const one = JSON.parse(await readFile(cfg, 'utf8')); assert.equal(one.endpoint, 'https://agaii-push.sub.workers.dev'); assert.equal(Buffer.from(one.vapidPublicKey, 'base64url').length, 65);
  [code, o] = await run(); assert.equal(code, 0, o); assert.match(o, /keys kept/);
  assert.deepEqual(JSON.parse(await readFile(cfg, 'utf8')), one);
} finally { await writeFile(cfg, saved); srv.close(); }
console.log('All notification checks passed.');
