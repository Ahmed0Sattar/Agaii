# Agaii Free Lock-Screen Web Push Worker ($0/month)

Enables true background lock-screen Push Notifications on **iPhone (installed PWA)** and **Android** even when the browser is closed — with **zero personal data** stored on any server.

## How Privacy Works
- The Worker stores only an anonymous browser push endpoint, chosen hour(s), and timezone offset.
- No names, emails, notes, or health text ever leave the user's device.
- Each hour, the Worker sends a **payloadless Web Push** ping; Agaii’s local Service Worker (`sw.js`) wakes up on the phone and shows a neutral, localized Kurdish/Arabic/English reminder.

## 4-Step Free Deployment (Cloudflare Free Tier)

1. **Generate VAPID keys (Node 22+):**
   ```bash
   node -e "
   const { webcrypto: c } = require('crypto');
   (async () => {
     const kp = await c.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
     const pub = Buffer.from(await c.subtle.exportKey('raw', kp.publicKey)).toString('base64url');
     const priv = JSON.stringify(await c.subtle.exportKey('jwk', kp.privateKey));
     console.log('VAPID_PUBLIC_KEY=' + pub);
     console.log('VAPID_PRIVATE_JWK=' + priv);
   })();
   "
   ```

2. **Create a free KV namespace & paste its ID into `wrangler.toml`:**
   ```bash
   cd push-worker
   npx wrangler login
   npx wrangler kv namespace create SUBS
   ```

3. **Save your VAPID secrets and deploy:**
   ```bash
   npx wrangler secret put VAPID_PUBLIC_KEY
   npx wrangler secret put VAPID_PRIVATE_JWK
   npx wrangler secret put VAPID_SUBJECT   # e.g. mailto:your-email@example.com
   npx wrangler deploy
   ```

4. **Connect Agaii (`remind.js`):**
   Copy your deployed `https://agaii-push.<your-subdomain>.workers.dev` URL and `VAPID_PUBLIC_KEY` into `PUSH_CONFIG` near the top of `remind.js`, then push to GitHub Pages.
