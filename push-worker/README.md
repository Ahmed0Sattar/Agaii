# Daily notifications

Sends one empty "wake up" message at the time each person chose. The phone shows a neutral sentence by itself.

**What is stored:** the phone's push address and the chosen time. No names, no text, no health data. Turning reminders off deletes it.

**Visitor totals:** `worker.js` also adds up daily totals for `count.js`: pages, languages, sources, device type, country, hour, first time or returning. Each is a separate number. No internet address, ID or link between them is kept. A country with fewer than 3 visits in 31 days is reported only as "other". The dashboard is `stats.html`.
After changing `worker.js`, run the "Turn on notifications" workflow again to update the live server. People stay subscribed.

## Turn it on
1. Cloudflare (free account): My Profile > API Tokens > Create Token > "Edit Cloudflare Workers" template, limited to one account.
2. GitHub repo: Settings > Secrets and variables > Actions > New repository secret, named `CLOUDFLARE_API_TOKEN`.
3. GitHub repo: Actions > "Turn on notifications" > Run workflow.

This fills in `push-config.json`, and the site then invites every visitor. While that file is empty, no invitation is shown.
Never paste the token in a chat, an issue or a file.

## Limits on the free plan
About 500 people for each chosen time, and roughly 500 new sign-ups a day. A reminder arrives within 30 minutes of the chosen time.

Test: `node tests/push.mjs`
