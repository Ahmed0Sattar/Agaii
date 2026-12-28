// Asks the live sender the same questions a phone would. Adds one pretend address and removes it again.
import { readFile } from 'node:fs/promises';
const { endpoint } = JSON.parse(await readFile(new URL('../push-config.json', import.meta.url), 'utf8'));
const Origin = 'https://ahmed0sattar.github.io';
const pretend = 'https://updates.push.services.mozilla.com/wpush/v2/agaii-check';
const ask = async (path, body, origin = Origin) => {
  const r = await fetch(endpoint + path, { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(10000) });
  return r.status + ' ' + (await r.text()).slice(0, 120);
};
for (let n = 1; ; n++) {
  let got; try { got = await ask('/subscribe', {}); } catch (e) { got = String(e.cause?.code || e.message); }
  if (got.startsWith('400 {"ok":false}')) break;
  console.log('Try', n, '→', got);
  if (n === 30) { console.error('The sender does not answer yet.'); process.exit(1); }
  await new Promise(r => setTimeout(r, 10000));
}
const results = [
  ['other sites are refused', await ask('/subscribe', { endpoint: pretend, slots: [1080] }, 'https://example.com'), '403'],
  ['a phone can join', await ask('/subscribe', { endpoint: pretend, slots: [1080] }), '200'],
  ['an unnamed page is refused', await ask('/count', {}), '400'],
  ['totals can be read', await fetch(endpoint + '/totals', { headers: { Origin } }).then(async r => r.status + ' ' + (await r.text()).slice(0, 60)), '200'],
  ['a phone can leave', await ask('/unsubscribe', { endpoint: pretend }), '200']
];
for (const [what, got, want] of results) console.log(got.startsWith(want) ? '✓' : '✗', what, '→', got);
process.exit(results.every(([, got, want]) => got.startsWith(want)) ? 0 : 1);
