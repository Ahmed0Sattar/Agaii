// Agaii daily reminder sender (Cloudflare Workers, free plan).
// It also keeps daily page totals for count.js (see Counter below).
// For reminders it stores only: the phone's push address and the chosen time(s). No names, no text, no health data.
// Messages carry no content: sw.js on the phone picks a neutral sentence by itself.
//
// Storage (KV), one empty value per key so sending needs no extra reads:
//   b:<bucket>:<id>  metadata {e: endpoint}   bucket = 2-minute step of the UTC day (0..719)
//   r:<id>           metadata {b: [buckets]}  so a change or an opt-out removes the old times
// The free plan allows 50 outside requests per run, so people who chose the same time
// are spread over SPREAD runs (30 minutes) and one run sends at most MAX messages.

const SITE = 'https://ahmed0sattar.github.io';
const SPREAD = 15, MAX = 45, STEPS = 720;
const HOSTS = [/^fcm\.googleapis\.com$/, /^updates\.push\.services\.mozilla\.com$/, /^([a-z0-9-]+\.)+push\.apple\.com$/, /^([a-z0-9-]+\.)+notify\.windows\.com$/];

export function goodEndpoint(value) {
  if (typeof value !== 'string' || value.length > 900) return false;
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && !u.port && !u.username && !u.password && HOSTS.some(h => h.test(u.hostname));
  } catch { return false; }
}

// Page counts: only totals per day are kept ("this page was opened 12 times"). Nothing about who opened it.
const LANGS = ['ckb', 'ar', 'en'], FROM = ['card', 'search', 'social', 'other', 'direct'];
// Asked once, on the first page of a visit. Each answer goes into its own daily total and is never joined to a page or to another answer.
//   u new/back (first opening today on this phone)   v kind of device   a home-screen app or browser   r which social site
//   g country, from Cloudflare   h hour in Iraq       The internet address itself is never kept.
const ASK = { u: ['new', 'back'], v: ['phone', 'tablet', 'computer'], a: ['app', 'browser'], r: ['instagram', 'facebook', 'tiktok', 'telegram', 'whatsapp', 'snapchat', 'youtube', 'x', 'linkedin'] };
const FEW = 3; // a country with fewer visits than this in 31 days is reported only as "other"
const KEEP_DAYS = 400, MAX_KEYS = 600;
const iraqDay = now => Math.floor((now + 3 * 36e5) / 864e5);

export class Counter {
  constructor(state) {
    this.sql = state.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS c (d INTEGER, k TEXT, n INTEGER, PRIMARY KEY (d, k)) WITHOUT ROWID');
  }
  async fetch(req) {
    const today = iraqDay(Date.now());
    if (req.method === 'GET') {
      const rows = [...this.sql.exec("SELECT d, k, n FROM c WHERE d > ? OR substr(k, 1, 2) IN ('f:', 'u:') ORDER BY d", today - 31)], land = {}, out = new Map();
      for (const r of rows) if (r.k.startsWith('g:')) land[r.k] = (land[r.k] || 0) + r.n;
      for (const r of rows) { const k = land[r.k] < FEW ? 'g:ZZ' : r.k, id = r.d + ' ' + k, x = out.get(id); if (x) x[2] += r.n; else out.set(id, [r.d, k, r.n]); }
      return Response.json({ today, rows: [...out.values()] });
    }
    const keys = await req.json();
    if (!this.seen || this.seen.day !== today) {
      this.sql.exec('DELETE FROM c WHERE d < ?', today - KEEP_DAYS);
      this.seen = { day: today, keys: new Set([...this.sql.exec('SELECT k FROM c WHERE d = ?', today)].map(r => r.k)) };
    }
    for (const k of keys) {
      if (!this.seen.keys.has(k)) { if (this.seen.keys.size >= MAX_KEYS) continue; this.seen.keys.add(k); }
      this.sql.exec('INSERT INTO c (d, k, n) VALUES (?, ?, 1) ON CONFLICT (d, k) DO UPDATE SET n = n + 1', today, k);
    }
    return new Response(null, { status: 204 });
  }
}

const b64url = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const enc = s => new TextEncoder().encode(s);
const pad = n => String(n).padStart(3, '0');
const hash = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', enc(s)));
const bucketsFor = (slots, h) => [...new Set(slots.map(m => (Math.floor(m / 2) + h[0] % SPREAD) % STEPS))];

async function forget(env, id, buckets) {
  await Promise.all([...buckets.map(b => env.SUBS.delete(`b:${pad(b)}:${id}`)), env.SUBS.delete('r:' + id)]);
}

export default {
  async fetch(req, env) {
    const headers = { 'Access-Control-Allow-Origin': SITE, 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Content-Type': 'application/json', 'Vary': 'Origin' };
    const say = (status, body) => new Response(JSON.stringify(body), { status, headers });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (req.headers.get('Origin') !== SITE) return say(403, { ok: false });
    const path = new URL(req.url).pathname, counter = () => env.COUNTER.get(env.COUNTER.idFromName('all'));
    if (req.method === 'GET' && path === '/totals') return say(200, await (await counter().fetch('https://counter/')).json());
    if (req.method !== 'POST') return say(405, { ok: false });
    if (Number(req.headers.get('Content-Length') || 0) > 4000) return say(413, { ok: false });

    let body;
    try { body = await req.json(); } catch { return say(400, { ok: false }); }

    if (path === '/count') {
      if (typeof body?.p !== 'string' || !/^[a-z0-9-]{1,40}$/.test(body.p) || !LANGS.includes(body.l)) return say(400, { ok: false });
      const keys = body.p.startsWith('o-') ? [] : ['l:' + body.l];
      if (FROM.includes(body.f)) { // sent only on the first page of a visit
        keys.push('f:' + body.f, 'h:' + new Date(Date.now() + 3 * 36e5).getUTCHours());
        for (const k in ASK) if (ASK[k].includes(body[k])) keys.push(k + ':' + body[k]);
        if (/^[A-Z]{2}$/.test(req.cf?.country || '')) keys.push('g:' + req.cf.country);
      }
      keys.push('p:' + body.p);
      await counter().fetch('https://counter/', { method: 'POST', body: JSON.stringify(keys) });
      return new Response(null, { status: 204, headers });
    }

    if (!goodEndpoint(body?.endpoint)) return say(400, { ok: false });

    const h = await hash(body.endpoint), id = b64url(h);
    const old = (await env.SUBS.getWithMetadata('r:' + id)).metadata?.b || [];

    if (path === '/unsubscribe') {
      await forget(env, id, old);
      return say(200, { ok: true });
    }
    if (path !== '/subscribe') return say(404, { ok: false });

    const slots = Array.isArray(body.slots) ? body.slots.filter(m => Number.isInteger(m) && m >= 0 && m < 1440).slice(0, 4) : [];
    if (!slots.length) return say(400, { ok: false });
    const next = bucketsFor(slots, h);
    if (next.length === old.length && next.every(b => old.includes(b))) return say(200, { ok: true });
    await Promise.all(next.filter(b => !old.includes(b)).map(b => env.SUBS.put(`b:${pad(b)}:${id}`, '', { metadata: { e: body.endpoint } })));
    await env.SUBS.put('r:' + id, '', { metadata: { b: next } });
    await Promise.all(old.filter(b => !next.includes(b)).map(b => env.SUBS.delete(`b:${pad(b)}:${id}`)));
    return say(200, { ok: true });
  },

  // Every 2 minutes (see deploy.mjs)
  async scheduled(event, env) {
    const now = new Date(event.scheduledTime);
    const bucket = Math.floor((now.getUTCHours() * 60 + now.getUTCMinutes()) / 2);
    const prefix = `b:${pad(bucket)}:`;
    const page = await env.SUBS.list({ prefix, limit: MAX });
    if (!page.keys.length) return;
    if (!page.list_complete) console.warn('More people than one run can reach at', prefix);

    const key = await crypto.subtle.importKey('jwk', JSON.parse(env.VAPID_PRIVATE_JWK), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
    const tokens = {};
    const token = aud => tokens[aud] ??= (async () => {
      const head = b64url(enc(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
      const claims = b64url(enc(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: SITE + '/Agaii/' })));
      const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc(head + '.' + claims));
      return head + '.' + claims + '.' + b64url(sig);
    })();

    await Promise.all(page.keys.map(async k => {
      const endpoint = k.metadata?.e, id = k.name.slice(prefix.length);
      if (!goodEndpoint(endpoint)) return env.SUBS.delete(k.name);
      try {
        const res = await fetch(endpoint, { method: 'POST', redirect: 'manual', headers: { Authorization: `vapid t=${await token(new URL(endpoint).origin)}, k=${env.VAPID_PUBLIC_KEY}`, TTL: '7200', Urgency: 'normal' } });
        await res.body?.cancel();
        // The person removed the app or blocked notifications: forget them completely
        if (res.status === 404 || res.status === 410) await forget(env, id, (await env.SUBS.getWithMetadata('r:' + id)).metadata?.b || [bucket]);
      } catch { /* try again tomorrow */ }
    }));
  }
};
