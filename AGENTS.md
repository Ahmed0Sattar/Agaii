# Rules for any person or AI tool that edits Agaii

People may open this site on the worst day of their life. Safety comes before new features.

1. **Before changing `chat.js`, and again before publishing, run** `node tests/chat-safety.mjs`. If it fails, don't publish. Add phrases to `tests/chat-phrases.json`; never remove any.
2. In the chat, danger and violence are checked before everything else. The emergency buttons stay visible at the top and first in every reply. When the chat doesn't understand, it shows emergency help. It never gives a diagnosis or medicine advice.
3. **Emergency numbers:** Kurdistan Region 122 (ambulance), 104 (police), 119 (family violence). The rest of Iraq: 911. Always show both 122 and 911. Don't change a number without an official source.
4. Every health article keeps its red "get help right away" box and its sources. No doses, no self-harm methods, and no weights, calories or diet tips on the eating disorder pages.
5. Keep the label that says no doctor has reviewed the text until a real doctor has.
6. Every change goes in Kurdish Sorani, Arabic and English together.
7. When a file changes, raise the number in `cacheName` in `sw.js`, and add new pages to its list.
8. Nothing a visitor writes is sent anywhere. Only two things are ever sent: after a clear yes, the phone’s notification address and time; and by `count.js`, the name of the page opened. Never add names, IDs, cookies, search words or answers to either. Every new page needs `<script defer src="count.js"></script>`, except the chat. Saving on their device is opt-in.
9. Facts and numbers need a real source. If you can’t check a percentage, leave it out. Say “can help”, not “proven” or “instantly”.
10. Any place that asks for worries or feelings shows the emergency numbers next to it.
11. After changing `remind.js`, `sw.js` or `push-worker/`, run `node tests/push.mjs`. Never put a key or token in a file.
12. `news-feed.json` updates itself every day. Keep the `SKIP` list, use journals and official bodies only (no press-release sites), and never give an old story a new date.

- Labyrinth boards are in `arena-levels.js`. After changing one, run `node tests/labyrinth.mjs`; it proves every board can be finished.
- Family Health (`health.html`, `card.html`, `health-data.js`): printed emergency cards store list positions. Only add to the END of `CONDITIONS`, `ALLERGIES`, `ALERTS`, `BLOOD` and `LETTERS`. Never reorder or delete, or old cards will show the wrong illness. Never give doses, never claim two medicines are safe together, never show brand promotion, and keep “not recorded” different from “none known”. No counting or network calls on `card.html`.
- First aid (`firstaid.js`): people follow it while someone may be dying. Never change a step, number or order without checking the sources on that card again. Keep 122 and 911 on every screen, keep adult, child and baby steps separate, and never add medicine doses.
- Self-check (`check.js`): never show a severity label in Kurdish or Arabic until a tested translation is used. Never add the Insomnia Severity Index (copyrighted). Question 9 must always open the help box at once.
- `reviews.js`: add a reviewer only after a real named professional agreed in writing.
- `seal.js`: locked notes cannot be recovered. Run `python3 tests/seal.py` after any change, and never delete a note before its box is stored.
- Danger words live only in `chat.js`. After changing them run `node tests/safety-words.mjs --write`, then `node tests/safety-words.mjs`.
- Before creating a file, check that the name is free (`ls`). After changing `sw.js` run `node tests/offline.mjs`.

## Rules for the topic modules (`data/`, `mod.js`)
- Words live in `data/*.js`, one file per module; read `data/README.md` first and run `node tests/modules.mjs` after a change.
- Never build: public confession walls or comments, automatic diagnoses or severity labels, a chatbot posing as a psychiatrist, medicine adverts, sponsors or brand names, doctor rankings or stars, marriage compatibility scores, or explanations that blame everything on childhood.
- Never ask for a login, a name or an email. Nothing typed in these pages is saved.
- Directory (`data/directory.js`): never invent a person, address or phone. `verified` is only for entries confirmed by phone or in person. Entries with `[VERIFY` in the name stay hidden.
- Medicine page: generic names only, no doses. Faith page: keep `draft:true` until both a clinician and a religious scholar have checked it, and keep the two perspectives on separate cards.
- The safety bar (urgent help and quick exit) in `seal.js` stays on every page except `card.html`.
- Every tool has an entry in `data/guide.js` (what it is for, how to use it, what to watch for). It feeds `guide.html` and the Guide button. A new page needs a new entry; a changed page needs its entry checked.
- One bar only: `seal.js` draws the top bar (home, urgent help, menu, exit) and hides the old header and tool row. Don't add another bar. New global links go in `menu.js`.
- "Ask Agaii" (`ask.js`) answers from `data/find.js`, made by `node scripts/build-find.mjs`. Add everyday words there, add the sentence to `tests/find.mjs`, and run it after changing a page title. Danger words (`safety-words.js`) must always win. Never send, save or count what is typed.
- Games: each game is listed once, on the home page (`simple.js`, `groups`). Do not add cards that link one game page to another; `seal.js` adds one "All games" button. Answers in a quiz must be shown in random order.
- Science cards (`news-data.js`): `src` must name exactly what `url` opens. No evidence grades, no journal names beside another link. Run `node tests/science.mjs`.
- Podcast (`media.js`): one shared `Audio` element for every episode, so two voices can never overlap. Run `node tests/podcast.mjs` after changing an episode. The voices are computer-made; never write that they are human.
- Kurdish words used here: jaw = شەویلگە (چەناگە is the chin); emergency = حاڵەتی فریاکەوتن; nightmare = خەونی ناخۆش; shake a baby = ڕاوەشاندن; lay on the side = خستنە سەر لا; missing person = بێسەروشوێن; blood thinner = شلکەرەوەی خوێن.
- More Kurdish words: tumour or cancer = شێرپەنجە (وەرەم also means tuberculosis); fever = تای بەرز or تای لەش, never تا alone; psychosis = سایکۆز; stubbornness = کەللەڕەقی; mute an account = بێدەنگکردن. Emergency lines are full sentences: «پەیوەندی بە ١٢٢ بکە», never «١٢٢» alone.
- Kurdish commands with -ەوە: «بکەرەوە، بخەرەوە، بدەرەوە، دوور بکەوەرەوە». Never «بکەوە» (it can mean "fall"), «بخەوە» for "put back" or «بدەوە». Correct as they are: «بخەوە» (sleep) and «ڕێک بکەوە» (agree).
- Arabic text: write names with Arabic letters only (هيمن, ريژين), never name a person «شنو» (it means "what" in Iraqi Arabic), spell «كوردستان», stroke = «جلطة دماغية». Emergency lines are full sentences: «اتصل بـ١٢٢ أو اذهب إلى المستشفى», never «١٢٢» or «طوارئ» alone.
- Arabic names people really use: anorexia = «فقدان الشهية العصبي», bulimia = «الشره العصبي», GAD = «القلق المعمّم», mute an account = «اكتم الحساب».
- Length of antidepressant treatment: at least 6 months after symptoms clear (NICE, and WHO since 2023). The older WHO "9 to 12 months" is out of date.
- 3D arena: arena-3d.js keeps a log of right and wrong answers by kind, arena-coach.js turns it into one finding and one technique, arena.js shows it. Levels carry over between rounds; the daily challenge always starts at level 1 so scores can be compared. Never claim that a game trains everyday memory. Test: node tests/arena.mjs
- Memory reviews: recall-box.js holds every saved list (stories, pegs, faces, palaces) in `agaii.review.v1`, and `gym.html#review` shows them with the bazaar and study cards. Saved lists store positions, so never reorder or remove entries in `palaceData.words`, the palace stations or the faces name list; only add at the end. A list is saved only when the player presses save. Run `node tests/recall.mjs` after a change.
- Word games and Mind Detective: questions are in `arcade-data.js` and `detective-data.js`. In the detective, the best answer and best next step are always first in the data; the page mixes them. Keep some thoughts in Thought Traps that are true ("not a trap"). A word on a board may fit one group only. Run `node tests/wordgames.mjs` after a change.
- Psychology lab: experiments are in `lab-more.js`; each needs a source link, and the text never says what one round means about a person. The picture in the attention test switches about once a second: never faster than three times a second (seizure risk).
- `life-stories.js`: 16 lines per story. The suicide story stays last, is never the story of the day, always shows the urgent link, never names a method, and no choice ends in death.
- In Kurdish and Arabic, never put " · " right beside a number: with Arabic digits it reads as a zero. Use a colon or brackets.
- Night of Lanterns (in development, six stages, not linked from the site yet): lantern-levels.js = levels, lantern-loop.js = rules with no drawing, later lantern-world.js, lantern-walker.js, lantern-sound.js, lantern.js, lantern.html. Drawing uses lantern-gfx.js (WebGL2, HDR, real reflections; three quality levels that step down by themselves); arena-gfx.js stays as it is for the older games until they are moved over one by one. lantern-world.js builds streets in code; its street must stay within 7 cm of height zero where puddles reflect. Use ?q=0, 1 or 2 to force a quality level.
  lantern-night.js: what happens (lamps, breath, fog, gust, townspeople with a small behaviour tree, lines of speech), with no drawing. Nothing may hurt or stop the player: no enemy, no losing, no timer. The breath button is never the only way: standing still must always light a lamp, one breath out is six seconds at most, and nobody is ever asked to hold their breath. After a change run node tests/lantern-night.mjs (a robot plays it four ways). lantern-sound.js makes every sound in code; nothing may start suddenly or be needed to play (every important sound also has a line of text).
  lantern-walker.js: body() is the movement with no drawing (planted feet never slide, legs must reach, the lantern is a real pendulum), figure() rebuilds the coat and limbs each frame (keep it under 1 ms here), camera() follows. After a change run node tests/lantern-walk.mjs. New things in the street go in `solids` in lantern-world.js. Nobody falls or is hurt, so there is no ragdoll.
  Never add enemies, death, blood, jump scares, a timer or flashes faster than three a second. Every level can be opened at any time. It teaches skills and never claims to treat anyone. Assets: our own or CC0 only; Fab and Megascans files must not go into this public repo. Test: node tests/lantern.mjs
