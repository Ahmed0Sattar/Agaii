# ئاگایی · Agaii — Kurdish Psychology & Mental Wellbeing Platform

> **تێگەیشتن لە دەروون، هەنگاوێک بۆ ئاگایی**  
> A free, privacy-first, offline-ready mental health, psychology, and everyday wellbeing platform in **Sorani Kurdish (کوردیی سۆرانی)**, **Arabic (العربية)**, and **English**.

**Live Site:** https://ahmed0sattar.github.io/Agaii/

---

## What Agaii Includes

### Home Page
- **Four first choices (`simple.js`):** Today, I need help now, Topics, and Games and learning. Every other section opens on its own, and the full page still shows if JavaScript is off.
- **Everyday Habit Hub (`daily-hub.js`, `daily-hub.css`):** Live time-of-day greeting, gentle late-night **Night Sanctuary** banner after 10 PM, 1-tap mood pulse with tailored tool links, rotating 3-part Daily Loop (5-min Mind Check-in, Today’s Daily 3D Challenge, Today’s Podcast Pick), 1-tap shortcuts to **5 Daily Cards**, **Daily 3D Seed**, and **Night Sanctuary**, opt-in daily tracking, and 1-tap Notification & App Install buttons.
- **One search in three languages:** topics, tools, games, courses, podcast episodes, daily cards, Night Sanctuary, and reminders.

### Everyday Life
- **Four guides in three languages:** money worries, job interviews, parenting without shouting or hitting, and family and in-law problems.

### Daily Wellbeing & Personal Tools
- **Everyday Psychology & Psychiatry Newsroom (`news.html`, `news-data.js`, `news-feed.json`, `.github/workflows/daily-news.yml`):** Trilingual daily clinical briefings with 60-second structured summaries (Finding · Everyday Takeaway · Clinical Caveat), Evidence Strength Tiers (1–4) + Strong Evidence filter + Evidence Pyramid Decoder, native `<details>` Headline-vs-Reality myth-checks, built-in Audio News Briefing (Web Speech + chimes), 1-tap `1080×1920` Story PNG export, opt-in reading list, and a Live Peer-Reviewed Research Wire updated automatically every morning via GitHub Actions (`scripts/fetch-news.mjs`) plus 1-tap in-browser Europe PMC live sync.
- **5 Daily Swipe Cards (`cards.html`, `cards.css`, `cards.js`):** Calm, deterministic daily 5-card psychology deck (Psychology Fact, What to Say, Calm Reframe, 60-Second Habit, Interactive True/False Quick Quiz) with an intentional Slide 6 hard stop ("Done for today"), 1-tap **1080×1920 vertical Story PNG** export for Instagram/TikTok/Snapchat Stories, and 1-tap WhatsApp text copy.
- **Night Sanctuary — Bedtime Mode (`night.html`, `night.css`, `night.js`):** Warm, dim amber interface with screen dimmer (`35–100%`), auto-dimming 4-7-8 sleep breathing orb, opt-in Worry Parking Lot, and offline Web Audio sleep soundscapes (Night Rain, Brown Noise, Warm Pad) with 15/30/45-minute fade-out sleep timer.
- **Bilingual Doctor Appointment Prep Builder (`visit.html`):** Lets patients select symptoms, duration, daily impact, sleep/medications, and questions in Sorani Kurdish, Arabic, or English, and generates a side-by-side Patient Copy + **Clinical English Summary for the Physician** with Fullscreen Doctor View, Print/PDF, Copy Text, and optional 1-tap 28-day Agaii Journal stats import.
- **3-Minute Personal CBT Thought Check (`thought.html`):** Interactive 4-step CBT worksheet to write your own anxious thought, rate intensity (`0–100%`), identify cognitive distortions, test evidence (Camera Fact + Compassionate Friend checks), craft a balanced thought, see the Before → After intensity shift, and optionally save to the Agaii Journal.
- **Short programmes (`program.html`):** 7 nights for sleep, 10 days for worry, 7 days for anger and 14 days for studying. One step a day, no lost streaks, and a before and after question. Progress is saved only if the visitor chooses.
- **Question of the day (`question.html`):** 63 questions for couples, families and friends, sent through WhatsApp or as a story picture. The link carries only the language, group and question number.
- **Smart Daily Notifications, Calendar Alarms, Web Push & App Install Hub (`remind.js`, `sw.js`, `app.webmanifest`, `push-worker/`):** Accessible from the homepage and `All tools` on every page — supports multi-slot schedules (Morning/Afternoon/Evening/Custom), neutral lock-screen privacy wording, instant test notifications, active-tab reminders, PWA App Icon Badges, Periodic Background Sync, exact-time Google Calendar & multi-slot `.ics` alarms, 1-tap PWA install with home-screen shortcuts, and an optional $0/month zero-dependency Cloudflare Worker (`push-worker/`) for privacy-first payloadless RFC 8292 Web Push lock-screen notifications.
- **Floating SOS Calm & Panic Reset (`sos.js`):** 1-tap access from any page to a 4-4-6 interactive breathing orb, offline Web Audio soft rain, 5-4-3-2-1 grounding checklist, 1-tap WhatsApp support message, and Kurdistan/Iraq emergency numbers (`122`, `104`, `119`).
- **Privacy PIN Lock & 1-Tap Backup Vault (`vault.js`):** Saves progress on the device only when the visitor chooses to, hides private pages behind a 4-digit PIN (notes are not encrypted), and supports 1-tap JSON backup & restore across devices.
- **Today (`daily.html`):** A five-minute routine with a mood check, one small step, a story and a question. My Day sits below it, with three priorities, a focus timer and habits.
- **My Wellness & Weekly Insights (`wellness.html`, `weekly.html`):** Private journal, 7-day challenge, and weekly mood/habit summary.
- **Agaii Oak Tree & 28-Day Heatmap (`garden.js`):** Compassionate, guilt-free progress tree on `daily.html` and `weekly.html` with a 28-day activity heatmap and a **1-Tap Printable/PDF Doctor Visit Summary**.

### Psychology Library & Education
- **51 Mental Health Topics** in Sorani Kurdish, Arabic, and English — covering depression, anxiety, ADHD, OCD, sleep, trauma, relationships, grief, CBT, medications, and more, linked to primary WHO, NIMH, NHS, and CDC references.
- **CBT Course (`course.html`):** 24 structured lessons from core principles to advanced practice.
- **Kurdish Psychology Dictionary (`dictionary.html`):** Searchable 60-term English ↔ Sorani Kurdish ↔ Arabic psychology glossary with category filters, everyday examples, full-guide links, and 1-tap shareable cards.
- **Agaii Academy (`academy.html`) & Learning Paths (`paths.html`)**
- **Poli 12 & Student Survival Centre (`study.html`):** Ministerial exam countdown, 3-minute pre-exam panic reset, spaced-repetition flashcards, and a shareable Kurdish **Parents' Guide**.
- **Kurdistan Mental Health Directory:** Filterable across Erbil, Sulaymaniyah, Duhok, Halabja, and Kirkuk (including verified Hawler Medical University profiles) + a *"What happens at your first appointment?"* anti-stigma guide.
- **Story Card Creator Studio (`creator.html`) & Podcast RSS (`podcast.xml`):** 1-click 1080×1920 vertical card exporter for Instagram/TikTok/Snapchat Stories and an RSS feed covering all 18 visual podcast episodes (`podcast.xml`).

### Interactive 3D Games, Lab & Visual Video Podcast Studio
- **3D Mind Games Arena (`arena.html`, `arena-3d.js`):** Zero-dependency WebGL 1.0 arcade featuring 3 full 3D games — *3D Spatial Cube Matrix* (mental rotation memory), *3D Focus Tunnel Runner* (Stroop decoy gates & rule shifts), and *3D Mind Labyrinth* (5 handcrafted balance levels with moving gates, crystals, hazards, and exit portals) — plus **Daily Seed & Friend Challenge Mode** (`arena.html#daily`) with deterministic date-seeded courses, spoiler-free emoji score cards, 1-tap Friend Challenge links (`?seed=...&game=...&beat=...`), procedural Web Audio SFX, and opt-in high scores.
- **Memory Palace (`palace.html`):** A 3D palace with 10 rooms and 100 stations for remembering words, numbers or your own list. Built on a small WebGL engine (`palace-3d.js`) with no libraries.
- **Life Simulator (`life.html`):** Interactive branching stories (*What would you do?*) with 5 scenarios and 20 endings.
- **Agaii Mind Arcade (`arcade.html`):** Daily Kurdish Mind Connections puzzle (with shareable emoji grid), CBT Thought Trap Detector (2-step reframe game), 30-second Stroop Sprint with Personal Best, and Emotional Nuance Wheel.
- **Memory and focus gym (`gym.html`):** 8 focused drills teaching evidence-based techniques: story chain, number pegs, chunking, names and faces, vanishing text, read-close-recall, go/stop, and n-back.
- **Psychology Lab (`lab.html`):** Interactive 3D brain model, optical illusions (Ebbinghaus, Müller-Lyer), and framing bias choice experiment.
- **Visual Video Podcast Studio & 5-Layer Studio Sound Mixer (`media.html`, `media-studio-engine.js`, `podcast-data.js`):** Zero robotic TTS or low-bitrate audio — 6 topic series and **18 trilingual 16:9 HD Visual Video episodes** covering every core topic (Anxiety, Panic, GAD, Depression, Burnout, Grief, Sleep, OCD, Social Anxiety, Trauma, Boundaries, Listening, Gratitude, Parenting, Study/Poli 12, ADHD, and Psychiatry & Antidepressants) with 8 animated visual themes, synced kinetic captions, clickable chapter timeline, fullscreen theatre mode, studio-mastered stereo-reverb felt-piano & nature soundscapes, 1-tap **WebM video clip** and **1080×1920 Story PNG** export, a 5-layer offline Studio Soundscape Mixer, and 6 animated Visual Psychology Guides.
- **Relationship & Communication Tools:** *What should I say?* (`say.html`), *Conversation practice* (`conversations.html`), *100 Questions Before Marriage* (`bonds.html`), *How well do we know each other?* (`together.html`), *Discover Yourself* (`discover.html` with shareable story cards), and *Why do people behave this way?* (`why.html`).

---

## Tech Stack & Architecture
- **Zero-dependency Vanilla HTML, CSS, and JavaScript** — loads fast even on slow mobile networks.
- **Progressive Web App (PWA):** Installable on iOS and Android with full offline caching via [`sw.js`](sw.js).
- **Privacy-First:** 100% client-side (`localStorage`), zero tracking cookies, optional 4-digit Privacy PIN lock, and local JSON export/import.

---

## Run Locally

```bash
python3 -m http.server 8000
# Then open http://localhost:8000
```

---

## Disclaimer & Attribution
The content was prepared with AI assistance, and no independent clinical review is documented yet. Agaii is an educational wellbeing guide and does not replace professional medical diagnosis, clinical care, or emergency services. If you are in immediate danger, please contact local emergency services or visit the nearest hospital.

Founded by [@ahmed__starr](https://www.instagram.com/ahmed__starr/).