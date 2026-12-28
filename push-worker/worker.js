// Agaii Free Lock-Screen Web Push Worker (Cloudflare Workers — $0/month free tier)
// Zero npm dependencies: uses native Web Crypto ES256 VAPID (RFC 8292) with privacy-first payloadless push.
// Your server stores ONLY anonymous push endpoints + preferred hour & timezone offset (zero names, zero health data).
// When the Worker pings a device, Agaii's local Service Worker (sw.js) renders the localized neutral reminder on-device.

const ALLOWED_ORIGINS = new Set([
  'https://ahmed0sattar.github.io',
  'http://localhost:8000',
  'http://127.0.0.1:8000'
]);

function corsHeaders(req) {
  const origin = req.headers.get('Origin') || '';
  const allow = ALLOWED_ORIGINS.has(origin) ? origin : 'https://ahmed0sattar.github.io';
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

function b64url(bytes) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let bin = '';
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64urlToBytes(str) {
  const pad = '='.repeat((4 - (str.length % 4)) % 4);
  const bin = atob((str + pad).replace(/-/g, '+').replace(/_/g, '/'));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function importVapidPrivateKey(jwkJson) {
  const jwk = typeof jwkJson === 'string' ? JSON.parse(jwkJson) : jwkJson;
  return crypto.subtle.importKey(
    'jwk',
    jwk,
    { name: 'ECDSA', namedCurve: 'P-256' },
    false,
    ['sign']
  );
}

async function signVapidJwt(audience, subject, privKey) {
  const header = b64url(new TextEncoder().encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const exp = Math.floor(Date.now() / 1000) + 12 * 3600;
  const payload = b64url(new TextEncoder().encode(JSON.stringify({ aud: audience, exp, sub: subject })));
  const unsigned = `${header}.${payload}`;
  const sig = await crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    privKey,
    new TextEncoder().encode(unsigned)
  );
  return `${unsigned}.${b64url(sig)}`;
}

async function sendTicklePush(endpoint, env, privKey) {
  const aud = new URL(endpoint).origin;
  const jwt = await signVapidJwt(aud, env.VAPID_SUBJECT || 'mailto:agaii@example.com', privKey);
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Authorization': `vapid t=${jwt}, k=${env.VAPID_PUBLIC_KEY}`,
      'TTL': '3600',
      'Urgency': 'normal',
      'Content-Length': '0'
    }
  });
  return res.status;
}

async function keyFor(endpoint) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(endpoint));
  return 'sub:' + b64url(digest);
}

export default {
  async fetch(req, env) {
    const headers = corsHeaders(req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers });

    const url = new URL(req.url);
    let body;
    try { body = await req.json(); } catch { return new Response('Invalid JSON', { status: 400, headers }); }

    const endpoint = body?.subscription?.endpoint || body?.endpoint;
    if (typeof endpoint !== 'string' || !endpoint.startsWith('https://')) {
      return new Response('Invalid push endpoint', { status: 400, headers });
    }
    const id = await keyFor(endpoint);

    if (url.pathname === '/subscribe') {
      const hours = Array.isArray(body.hours)
        ? [...new Set(body.hours.map(Number).filter(h => Number.isInteger(h) && h >= 0 && h <= 23))].slice(0, 4)
        : [21];
      const tzOffsetMin = Number.isFinite(Number(body.tzOffsetMin)) ? Math.max(-840, Math.min(840, Number(body.tzOffsetMin))) : -180;
      await env.SUBS.put(id, JSON.stringify({ endpoint, hours, tzOffsetMin, updatedAt: Date.now() }));
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { ...headers, 'Content-Type': 'application/json' } });
    }

    if (url.pathname === '/unsubscribe') {
      await env.SUBS.delete(id);
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { ...headers, 'Content-Type': 'application/json' } });
    }

    if (url.pathname === '/test') {
      const privKey = await importVapidPrivateKey(env.VAPID_PRIVATE_JWK);
      const status = await sendTicklePush(endpoint, env, privKey);
      return new Response(JSON.stringify({ ok: status >= 200 && status < 300, status }), {
        status: 200,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }

    return new Response('Not Found', { status: 404, headers });
  },

  // Runs every hour via wrangler.toml [triggers] crons = ["0 * * * *"]
  async scheduled(_event, env) {
    if (!env.VAPID_PRIVATE_JWK || !env.VAPID_PUBLIC_KEY) return;
    const privKey = await importVapidPrivateKey(env.VAPID_PRIVATE_JWK);
    const nowUtcMin = new Date().getUTCHours() * 60 + new Date().getUTCMinutes();
    let cursor;
    do {
      const page = await env.SUBS.list({ prefix: 'sub:', cursor });
      cursor = page.list_complete ? undefined : page.cursor;
      for (const k of page.keys) {
        const raw = await env.SUBS.get(k.name);
        if (!raw) continue;
        let rec;
        try { rec = JSON.parse(raw); } catch { continue; }
        // JS getTimezoneOffset() returns UTC - local (e.g. -180 for UTC+3 Iraq)
        const localHour = Math.floor((((nowUtcMin - (rec.tzOffsetMin || 0)) % 1440) + 1440) % 1440 / 60);
        if (!Array.isArray(rec.hours) || !rec.hours.includes(localHour)) continue;
        const status = await sendTicklePush(rec.endpoint, env, privKey).catch(() => 0);
        if (status === 404 || status === 410) await env.SUBS.delete(k.name);
      }
    } while (cursor);
  }
};
