// Per story, one line each: title, scene, two branches (your words, their reply, two follow-ups with endings), a question to think about, and how the other person felt.
// The last story is about suicide: it is never the story of the day, and it always shows the urgent help link. Keep it last.
const lifeStories=`نامەی بێ وەڵام|رسالة بلا رد|Left on read
لەگەڵ ئاوات بڕیارتان دابوو لە قەڵای هەولێر یەکتر ببینن. نامەکەتی بینیوە. نیو کاتژمێرە چاوەڕێیت.|اتفقت مع آوات تلتقون عند قلعة أربيل. شاف رسالتك وصار لك نص ساعة تنتظر.|You agreed to meet Awat at Erbil Citadel. Your message says “seen.” You’ve waited half an hour.
چۆنیت؟ هێشتا دێیت؟|كلشي تمام؟ بعدك جاي؟|Everything okay? Are you still coming?
ببورە، پاسەکەم لەدەست چوو. بیست خولەکی ترم دەوێت.|آسف، فاتني الباص. أحتاج عشرين دقيقة بعد.|Sorry, I missed the bus. I need another twenty minutes.
چاوەڕێ دەکەم. جارێکی تر زووتر پێم بڵێ.|أنتظرك. المرة الجاية خبرني أبكر.|I’ll wait. Please tell me sooner next time.
ئاوات سوپاست دەکات. چایەک دەخۆیت تا دەگات، بەڵام کاتتان بۆ پیاسە کەمترە.|آوات يشكرك. تشرب چاي لحد ما يوصل، بس وقت المشي صار أقصر.|Awat thanks you. You have tea while you wait, leaving less time for your walk.
ئەمڕۆ دەبێت بڕۆم. سبەی چۆنە؟|لازم أروح اليوم. باچر يناسبك؟|I need to leave now. How about tomorrow?
ئاوات بۆ سبەی کاتێک پێشنیار دەکات. زانیوتە بۆچی دوا کەوت و بە کارەکەتیش دەگەیت.|آوات يقترح موعد لباچر. عرفت السبب ولحقت شغلك.|Awat suggests a time tomorrow. You know what happened and can still make your next appointment.
دیارە کاتی من هیچ بایەخێکی نییە.|واضح وقتي ما يهمك.|Clearly my time means nothing to you.
چۆن وا دەڵێیت؟ پاسەکەم لەدەست چوو!|شلون تحچي هيچ؟ فاتني الباص!|How can you say that? I missed the bus!
ببورە، پەلەم کرد. بێدەنگییەکەت بێزاری کردم.|آسف استعجلت. ضايقني إنك ما رديت.|Sorry, I jumped to conclusions. I was upset by the silence.
ئاوات دان بەوەدا دەنێت کە دەبوو نامەیەک بنێرێت. ئێستا دەتوانن باسی کات بکەن.|آوات يعترف إن كان لازم يراسلك. هسه تگدرون تتفقون على الوقت.|Awat agrees a message would have helped. You can talk about timing again.
هەمیشە بیانووت هەیە.|دائماً عندك عذر.|You always have an excuse.
باسەکە دەگاتە دواكەوتنێکی مانگی ڕابردوو. هێشتا نازانیت چاوەڕێ بکەیت یان نا.|النقاش يرجع لتأخير الشهر الماضي. بعدك ما تعرف تنتظر لو تروح.|You end up arguing about last month. You still don’t know whether to wait.
کامیان دڵنیا بوو؟ دوا کەوت یان ڕێزت لێ ناگرێت؟|شنو الشي المؤكد؟ تأخر لو ما يحترمك؟|Which did you know for sure, that Awat was late or that Awat didn’t respect you?
ئاوات: «دەمزانی هەڵەم کردووە. کاتێک لێت پرسیم، نەک تاوانبارت کردم، ئاسانتر بوو ڕاستی بڵێم.»|آوات: «جنت أعرف غلطت. من سألتني وما لمتني، صار أسهل أگول الصدگ.»|Awat: “I knew I’d messed up. Being asked, not blamed, made it easier to be honest.”

پرسیارێک لەسەر سفرە|سؤال على السفرة|At the family table
لە نانی نیوەڕۆی هەینیدا پوورت دەپرسێت «کەی هاوسەرگیری دەکەیت؟» هەموو بێدەنگ دەبن.|بغداء الجمعة خالتك تسأل «إمتى تتزوج؟» والكل يسكت.|At Friday lunch your aunt asks when you’ll get married. Everyone goes quiet.
دەزانم خێرم دەوێت. حەز ناکەم لە کۆڕدا باسی بکەم.|أعرف تريدين مصلحتي. ما أحب أحچي بهالموضوع گدام الكل.|I know you care. I’d prefer to keep that private.
تەنها دەمویست دڵنیا بمەوە کە باشیت.|بس حبيت أتطمن عليك.|I just wanted to know you’re okay.
باشم، سوپاس. گەشتەکەت چۆن بوو؟|بخير، شكراً. شلون كانت سفرتچ؟|I’m okay, thanks. How was your trip?
پوورت وێنەکانی گەشتەکە پیشان دەدات. بێ ئەوەی نهێنییەکەت بڵێیت، گفتوگۆکە بەردەوامە.|خالتك تعرض صور السفر. الحديث يستمر وخصوصيتك محفوظة.|She gets out her travel photos. You stay in the conversation and keep your privacy.
دواتر بە تەنها قسە بکەین.|نحچي بعدين بيناتنا.|Let’s speak privately later.
دوای نان تەنها ئەوەی دەتەوێت دەیڵێیت. پوورت گوێ دەگرێت.|بعد الغداء تحچي بالقدر اللي يناسبك وخالتك تسمع.|After lunch you share as much as you want. She listens.
بە گاڵتە دەڵێیت «کە کەسێک دۆزراوە!»|تمزح وتگول «بس نلگه أحد!»|Joke, “When someone finds me a match!”
پوورت دەڵێت «کەسێک دەناسم!» و مۆبایلەکەی دەردەهێنێت.|خالتك تگول «أعرف شخص!» وتطلع الموبايل.|Your aunt says, “I know someone!” and reaches for her phone.
گاڵتەم کرد، تکایە ژمارەکەم بە کەس مەدە.|چنت أمزح، رجاءً لا تنطين رقمي لأحد.|I was joking. Please don’t share my number.
پوورت مۆبایلەکەی دادەنێت. داواکەت ئێستا ڕوونە.|خالتك تنزّل الموبايل. هسه طلبك واضح.|She puts her phone down. Your request is now clear.
بە پێکەنین بێدەنگ دەبیت.|تبتسم وتسكت.|Smile and say nothing.
پوورت پرسیاری تر دەکات. بۆ ئەو پێکەنینەکەت نیشانەی ئارەزوو بوو.|تسأل أسئلة أكثر. فهمت ابتسامتك على أنها اهتمام.|She asks more questions. She read your smile as interest.
چۆن بە یەک ڕستە هەم ڕێز دەگریت و هەم سنوور دادەنێیت؟|شلون تجمع الاحترام والحدود بجملة وحدة؟|What one sentence would express both warmth and a boundary?
پوورت: «نەمدەزانی ئەو پرسیارە ناڕەحەتت دەکات. لە سەردەمی مندا هەمووان دەیانپرسی.»|خالتك: «ما جنت أدري السؤال يضايقك. بأيامنا الكل جان يسأل.»|Your aunt: “I didn’t know it bothered you. In my day everyone asked that.”

شەوی پێش تاقیکردنەوە|ليلة الامتحان|The night before finals
کاژێر ١١ی شەوە. هاوپۆلەکەت دەڵێت «هیچم لەبیر نییە، دەتوانیت هەموو وانەکەم بۆ بڵێیتەوە؟»|الساعة ١١ بالليل. زميلك يگول «نسيت كلشي، تشرح لي المحاضرة كلها؟»|It’s 11 pm. Your classmate says, “I’ve forgotten everything. Can you teach me the whole lecture?”
بەڵێ، با لە لاپەڕەی یەک دەست پێ بکەین.|إي، نبدأ من أول صفحة.|Sure, let’s start on page one.
دوای نیو کاتژمێر هێشتا لە پێشەکیدان. تۆش ماندوویت.|بعد نص ساعة بعدكم بالمقدمة وإنت تعبان.|Half an hour later you’re still on the introduction. You’re tired too.
با یەک پرسیار هەڵبژێرین و کۆتایی پێ بهێنین.|نختار سؤال واحد ونختم.|Let’s finish with one question.
هاوپۆلەکەت بە زمانی خۆی وەڵام دەدات. ڕوون دەبێتەوە کام خاڵی ماوە.|زميلك يجاوب بكلامه ويبين شنو النقطة الناقصة.|Your classmate answers in their own words. You spot the missing point.
خۆم بە خێرایی هەمووی دەخوێنمەوە.|أقرأها كلها بسرعة.|I’ll read it all out quickly.
وانەکە تەواو دەکەیت، بەڵام کات نامێنێت بزانیت چی لەبیری ماوە.|تخلص القراءة بس ما يبقى وقت تعرف شنو تذكّر.|You finish the slides, with no time to check what your friend remembers.
دە خولەکم هەیە. کام بەش زەحمەتە؟|عندي عشر دقايق. أي جزء صعب؟|I have ten minutes. Which part feels hardest?
دوو چەمکەکە هەمیشە تێکەڵ دەکەم.|دائماً أخلط بين هذني الفكرتين.|I keep mixing up two concepts.
بۆ هەر یەک نموونەیەکم بدەرێ.|انطيني مثال على كل وحدة.|Give me one example of each.
بە نموونەکان جیاوازییەکە دەبینن. کاتیشتان بۆ یەک تاقیکردنەوەی تر ماوە.|الأمثلة توضح الفرق ويبقى وقت لمحاولة ثانية.|The examples reveal the difference. There’s time for one more try.
وێنەی خشتەکەت بۆ دەنێرم.|أدز لك صورة الجدول.|I’ll send you a photo of the table.
هاوپۆلەکەت سەرچاوەیەکی هەیە بۆ بەیانی. هێشتا خۆی تاقی نەکردووەتەوە.|صار عنده مرجع للصبح، بس بعده ما اختبر نفسه.|Your classmate has a reference for the morning but hasn’t tested their recall yet.
چۆن دەتوانیت یارمەتی بدەیت و کاتی خۆشت بپارێزیت؟|شلون تساعد وتحافظ على وقتك؟|How could you help while protecting your own time?
هاوپۆلەکەت: «کاتێک خۆم وەڵامم دایەوە، هەستم کرد شتێک دەزانم.»|زميلك: «من جاوبت وحدي، حسّيت إني أعرف شي.»|Your classmate: “When I answered by myself, I felt I actually knew something.”

لە دەرگای کلینیک|على باب العيادة|At the clinic door
بۆ ناساندنی کەرەستەیەکی نوێ هاتوویت. پزیشکەکە دەڵێت «ئەمڕۆ نەخۆشی زۆرم هەیە.»|جيت تعرّف بجهاز جديد. الطبيبة تگول «عندي مرضى هواية اليوم».|You’re visiting to introduce new equipment. The doctor says, “I have a full waiting room.”
کاتێکی تر بۆت باشترە؟|وقت ثاني يناسبچ أكثر؟|Would another time work better?
سێشەممە دوای کۆتا نەخۆش، بەڵام تەنها پێنج خولەک.|الثلاثاء بعد آخر مريض، بس خمس دقايق.|Tuesday after the last patient. I’ll have five minutes.
کام پرسیارت هەیە تا ئامادە بم؟|شنو السؤال اللي تحبين أحضّر له؟|What question should I prepare for?
داوای زانیاری لەسەر چاککردنەوە دەکات. بۆ سێشەممە ئامانجێکی ڕوونت هەیە.|تسأل عن الصيانة. صار عندك هدف واضح للثلاثاء.|She asks about maintenance. You have a clear focus for Tuesday.
زۆر باشە، هەموو تیمەکەم دەهێنم.|تمام، أجيب الفريق كله.|Great, I’ll bring the whole team.
پزیشکەکە وەستا. بۆ پێنج خولەک ژوورەکە جێی تیمێک ناکات.|تتردد، الغرفة ما تسع فريق كامل لخمس دقايق.|She hesitates. The room can’t accommodate a team for a five-minute visit.
تەنها یەک خولەک، با نیشانت بدەم.|بس دقيقة، خلي أوريچ.|Just one minute, let me show you.
پەرستارەکە بانگی پزیشکەکە دەکات. پزیشکەکە سەیری کاتژمێر دەکات.|الممرضة تنادي الطبيبة وهي تشوف الساعة.|A nurse calls her. She checks her watch.
ئێستا دەڕۆم. لەگەڵ پێشوازی کات دیاری بکەم؟|أستأذن هسه. أرتب موعد ويا الاستقبال؟|I’ll leave you to it. May I arrange a time at reception?
ڕازی دەبێت و دەچێتە لای نەخۆشەکەی. کاتێکی گونجاو دیاری دەکەیت.|توافق وترجع للمريض. ترتب وقت أنسب.|She agrees and returns to her patient. You arrange a better time.
بە خێرایی سلایدی دووەم بکەرەوە.|افتح الشريحة الثانية بسرعة.|Quickly open slide two.
دەبێت لە نیوەی قسەکەت بڕوات. کاتێکی ترتان دیاری نەکرد.|تضطر تروح بنص كلامك. ما اتفقتوا على موعد ثاني.|She has to leave mid-sentence. You haven’t agreed on a follow-up.
کام نیشانە پێی وتیت کە کاتی وەستانە؟|أي إشارة فهمتك إن الوقت مو مناسب؟|Which cue told you it was time to pause?
پزیشکەکە: «ئەوەی ڕێزی کاتم دەگرێت، دەرگام بۆی کراوەیە.»|الطبيبة: «اللي يحترم وقتي، بابي مفتوح إله.»|The doctor: “My door stays open to people who respect my time.”

دوای دۆڕان|بعد الخسارة|After the final
هاوڕێکەت یاریی کۆتایی تێنسی سەر مێزی دۆڕاند. دەڵێت «هەمووی تاوانی من بوو.»|صديقك خسر نهائي تنس الطاولة. يگول «كله بسببي».|Your friend lost a table tennis final. “It was all my fault,” they say.
لە سێرڤەکەتدا هەڵەیەکم بینی.|شفت خطأ بإرسالك.|I noticed a problem with your serve.
ئێستا حەزی شیکردنەوەم نییە.|ما أريد تحليل هسه.|I don’t want a breakdown right now.
ببورە. حەز دەکەیت پیاسەیەک بکەین؟|آسف. نتمشى شوية؟|Sorry. Want to go for a walk?
لە یانەکە دەردەچن. لە ڕێگادا خۆی دەست بە قسە دەکات.|تطلعون من النادي وبالطريق يبدي يحچي.|You leave the club. On the walk your friend starts talking.
بەڵام ئەگەر گوێ بگریت سوودت لێ دەبێت.|بس إذا تسمع راح تستفاد.|But it’ll help if you listen.
هاوڕێکەت جانتاکەی هەڵدەگرێت و بە تەنها دەڕوات.|يشيل جنطته ويروح وحده.|Your friend picks up their bag and leaves alone.
دەزانم ئەم یارییە چەند گرنگ بوو بۆت.|أدري شكد كانت هالمباراة مهمة إلك.|I know how much this match meant to you.
هاوڕێکەت دەڵێت «تەنها دوو خاڵم مابوو.»|يگول «باقي لي نقطتين بس».|“I was only two points away.”
دەتەوێت گوێت لێ بگرم یان پێکەوە سەیری ڤیدیۆکە بکەین؟|تحب أسمعك لو نشوف الفيديو سوا؟|Want me to listen or watch the replay with you?
ئێستا قسە دەکات. بۆ بەیانی داوای بینینی ڤیدیۆکە دەکات.|يحچي هسه ويطلب تشوفون الفيديو باچر.|They talk now and ask to watch the replay tomorrow.
گرنگ نییە، تەنها یارییەکە.|مو مهم، مجرد لعبة.|It doesn’t matter. It’s only a game.
هاوڕێکەت بە هێواشی دەڵێت «بۆ من گرنگ بوو.»|يگول بهدوء «بالنسبة إلي كانت مهمة».|Your friend quietly says, “It mattered to me.”
پێش پێشنیارکردنی چارەسەر، چۆن دەزانیت چی پێویستە؟|قبل ما تقترح حل، شلون تعرف شنو يحتاج؟|Before offering advice, how can you find out what they need?
هاوڕێکەت: «پێویستم بە مامۆستا نەبوو. پێویستم بە هاوڕێ بوو.»|صديقك: «ما جنت محتاج مدرّب. جنت محتاج صديق.»|Your friend: “I didn’t need a coach. I needed a friend.”

دەرمانە گیاییەکە لە گرووپدا|علاج الأعشاب بالكروب|The cure in the family group
پوورت لە گرووپی خێزاندا دەنووسێت: «ئەم گیایە شەکرە چاک دەکاتەوە. من حەبەکانم وەستاند!»|خالتك تكتب بكروب العائلة: «هالعشبة تشفي السكر. آني وكّفت حبوبي!»|Your aunt writes in the family group: “This herb cures diabetes. I’ve stopped my tablets!”
بە نامەی تایبەت: «پووری گیان، نیگەرانتم. کەی حەبەکانت وەستاند؟»|برسالة خاصة: «خالة، أنا قلقان عليچ. شوكت وكّفتي الحبوب؟»|In private: “Auntie, I’m worried about you. When did you stop the tablets?”
دەڵێت: «سێ ڕۆژە. حەبەکان گەدەم ئازار دەدەن.»|تكول: «من ثلاث أيام. الحبوب تأذي معدتي.»|She says: “Three days ago. They hurt my stomach.”
با ئەمڕۆ پێکەوە پەیوەندی بە پزیشکەکەت بکەین. ڕەنگە حەبێکی تری هەبێت.|خلي نتصل بطبيبچ اليوم سوا. يجوز عنده حبوب ثانية.|Let’s call your doctor together today. There may be another tablet.
هۆکاری ڕاستەقینە دەرکەوت: ئازاری گەدە. پزیشک چارەیەکی بۆ دەدۆزێتەوە و پوورت هەست ناکات شەرمەزار کراوە.|طلع السبب الحقيقي: ألم المعدة. الطبيب يلگى حل وخالتك ما حسّت إنها انحرجت.|The real reason came out: stomach pain. The doctor can find a solution, and she doesn’t feel shamed.
یەکسەر دەست پێ بکەرەوە و دوو هێندە بخۆ.|ارجعيله هسة واخذي الضعف.|Start again right now and take double.
مەترسیدارە: دوو هێندە خواردن دەتوانێت شەکری خوێن زۆر دابەزێنێت. گۆڕانکاریی دەرمان کاری پزیشکە.|خطر: مضاعفة الجرعة ممكن تنزّل السكر هواية. تغيير الدواء شغل الطبيب.|That’s dangerous: doubling can drop blood sugar too far. Changing medicine is the doctor’s job.
لە گرووپەکەدا: «ئەمە درۆیە، چۆن باوەڕ بەمانە دەکەن؟»|بالكروب: «هذا چذب، شلون تصدّگون هيچ أشياء؟»|In the group: “That’s a lie. How can you believe this stuff?”
پوورت وەڵام ناداتەوە. کەسێکی تر دەنووسێت: «خۆی باشتر دەزانێت.»|خالتك ما ترد. واحد ثاني يكتب: «هي أدرى بحالها.»|She doesn’t answer. Someone else writes: “She knows best.”
پەیوەندی پێوە دەکەیت: «ببوورە توند بووم. تەندروستیت بۆم گرنگە.»|تتصل بيها: «آسف چنت قاسي. صحتچ تهمني.»|You call her: “Sorry I was harsh. Your health matters to me.”
نەرم دەبێتەوە و باسی ئازاری گەدەی دەکات. ئێستا دەتوانن پەیوەندی بە پزیشک بکەن.|تلين وتحچي عن ألم معدتها. هسة تگدرون تتصلون بالطبيب.|She softens and tells you about her stomach. Now you can call the doctor.
سێ بەستەری تر لە گرووپەکەدا دادەنێیت.|تنشر ثلاث روابط بعد بالكروب.|You post three more links in the group.
ڕاست دەکەیت، بەڵام پوورت لە گرووپەکە دەردەچێت. هێشتا حەبەکانی ناخوات.|إنت صح، بس خالتك تطلع من الكروب. وبعدها ما تاخذ حبوبها.|You’re right, but she leaves the group. She still isn’t taking her tablets.
ئامانجت چی بوو: بردنەوەی گفتوگۆکە، یان ئەوەی پوورت سەلامەت بێت؟|شنو جان هدفك: تربح النقاش لو خالتك تبقى بخير؟|What was your goal: winning the argument, or keeping her safe?
پوورت: «شەرمم کرد بڵێم گەدەم ئازاری هەیە. کاتێک بە تەنیا پرسیت، ئاسانتر بوو.»|خالتك: «استحيت أكول معدتي توجعني. من سألتني وحدي صار أسهل.»|Your aunt: “I was embarrassed about my stomach. It was easier when you asked me alone.”

تۆ هیچ ناکەیت|إنت ما تسوي شي|“You never help”
ماندوو لە کار دەگەڕێیتەوە. هاوسەرەکەت دەڵێت: «تۆ هەرگیز یارمەتیم نادەیت!»|ترجع تعبان من الشغل. شريك حياتك يكول: «إنت أبد ما تساعدني!»|You come home tired from work. Your spouse says: “You never help me!”
دیارە ڕۆژێکی قورست هەبووە. چی لە هەمووی قورستر بوو؟|يبيّن يومك جان صعب. شنو أصعب شي بيه؟|It sounds like a hard day. What was the hardest part?
بێدەنگ دەبێت، پاشان: «منداڵەکە هەموو ڕۆژەکە گریا. یەک خولەک دانەنیشتم.»|يسكت شوية، بعدين: «الطفل بچى طول النهار. ما گعدت دقيقة.»|A pause, then: “The baby cried all day. I haven’t sat down for a minute.”
تۆ دابنیشە. دە خولەکم بدەرێ، پاشان منداڵەکە لای من.|إنت ارتاح. انطيني عشر دقايق، وبعدها الطفل يمّي.|You sit down. Give me ten minutes, then I’ll take the baby.
دوای دە خولەک بەڵێنەکەت دەبەیتە سەر. ئێوارەکە هێمنتر دەبێت، هەرچەندە کارەکان تەواو نەبوون.|بعد عشر دقايق توفي بوعدك. المسا يصير أهدأ، رغم إن الشغل ما خلص.|Ten minutes later you keep your word. The evening gets calmer, even with chores unfinished.
منیش ماندووم، تۆ نازانیت لە کاردا چی دەکێشم.|آني هم تعبان، إنت ما تعرف شنو أعاني بالشغل.|I’m tired too. You don’t know what work is like.
دەبێتە پێشبڕکێی ماندووێتی. هەردووکتان ڕاست دەکەن و هیچتان گوێی لێ نەگیرا.|تصير مسابقة منو أتعب. الاثنين صح ومحد انسمع.|It becomes a contest of who is more tired. You’re both right, and neither feels heard.
هەرگیز؟ دوێنێ قاپەکانم نەشۆرد؟|أبد؟ مو البارحة غسلت المواعين؟|Never? Didn’t I wash the dishes yesterday?
ئەویش لیستێکی درێژی هەیە: «هەفتەی پێشوو، مانگی پێشوو...»|هو هم عنده قائمة طويلة: «الأسبوع الفات، الشهر الفات...»|Now there’s a long list: “Last week, last month…”
با بوەستین. نامەوێت شەڕ بکەین. ئێستا چی پێویستە بکرێت؟|خلي نوقف. ما أريد نتعارك. شنو لازم يصير هسة؟|Let’s stop. I don’t want to fight. What needs doing right now?
شتێکی دیاریکراو دەڵێت: «نان بۆ سبەی.» ئەمە دەکرێت؛ «هەرگیز» نەدەکرا.|يكول شي محدد: «الخبز لباچر.» هذا ينحل؛ «أبد» ما ينحل.|You get something specific: “Bread for tomorrow.” That can be done; “never” couldn’t.
دەچیتە ژوورەکەی تر و دەرگاکە دادەخەیت.|تروح للغرفة الثانية وتسد الباب.|You go to the other room and shut the door.
بێدەنگی هەیە، بەڵام ئاشتی نییە. ئەگەر پێویستت بە کاتە، بڵێ کەی دەگەڕێیتەوە.|أكو سكوت بس ماكو صلح. إذا محتاج وقت، گول شوكت ترجع.|It’s quiet, but it isn’t peace. If you need a break, say when you’ll be back.
لە ژێر وشەی «هەرگیز»دا چ پێویستییەک شاراوە بوو؟|شنو الحاجة اللي جانت ورا كلمة «أبد»؟|What need was hiding under the word “never”?
هاوسەرەکەت: «نەمدەویست تاوانبارت بکەم. دەمویست بزانیت چەند ماندووم.»|شريك حياتك: «ما ردت ألومك. ردت تعرف شكد تعبان.»|Your spouse: “I wasn’t trying to blame you. I wanted you to know how tired I was.”

نمرە شاراوەکە|الدرجة المخفية|The hidden exam mark
لە جانتای کوڕەکەتدا کاغەزی تاقیکردنەوەیەک دەدۆزیتەوە: ٣٥. ئەو وتبووی هەموو شتێک باشە.|بجنطة ابنك تلگى ورقة امتحان: ٣٥. وهو جان گايل كلشي تمام.|In your son’s bag you find a test paper: 35. He had told you everything was fine.
کاغەزەکەم دۆزییەوە. تووڕە نیم لە نمرەکە. بۆچی پێت نەوتم؟|لگيت الورقة. مو زعلان من الدرجة. ليش ما گلتلي؟|I found the paper. I’m not angry about the mark. Why didn’t you tell me?
سەر دادەخات: «ترسام وەک جاری پێشوو هاوار بکەیت.»|ينزّل راسه: «خفت تصيّح مثل المرة الفاتت.»|He looks down: “I was scared you’d shout like last time.”
سوپاس کە ڕاستیت وت. جاری پێشوو هەڵە بووم. با پێکەوە ببینین کوێی قورسە.|شكراً لأنك گلت الصدگ. المرة الفاتت جنت غلطان. خلي نشوف وين الصعوبة.|Thank you for telling the truth. I was wrong last time. Let’s see together what’s hard.
سێ بابەتی قورس دەدۆزنەوە. دواجار کاتێک نمرەیەکی خراپ دەهێنێت، خۆی پێت دەڵێت.|تلگون ثلاث مواضيع صعبة. والمرة الجاية من تجيه درجة سيئة، هو يگلك.|You find three hard topics. Next time he gets a bad mark, he tells you himself.
باشە، بەڵام لە ئەمڕۆوە مۆبایل نییە.|زين، بس من اليوم ماكو موبايل.|All right, but from today there’s no phone.
فێر دەبێت کە ڕاستگۆیی سزای هەیە. ئەگەر سنوورێک پێویستە، با پەیوەندی بە خوێندنەوە هەبێت و ماوەکەی دیار بێت.|يتعلّم إن الصدگ عليه عقوبة. إذا لازم حدود، خلي تكون عن الدراسة ومدتها واضحة.|He learns that honesty gets punished. If a limit is needed, tie it to study and say how long it lasts.
تۆ درۆم لەگەڵ دەکەیت؟ شەرم ناکەیت؟|تچذب عليّ؟ ما تستحي؟|You lied to me? Aren’t you ashamed?
دەگریێت و هیچ ناڵێت.|يبچي وما يحچي شي.|He cries and says nothing.
قووڵ هەناسە دەدەیت: «ببوورە دەنگم بەرز بوو. با دوای نان قسە بکەین.»|تاخذ نفس: «آسف عليت صوتي. نحچي بعد العشا.»|You take a breath: “Sorry I raised my voice. Let’s talk after dinner.”
دوای نان قسە دەکات. ئەو دەبینێت کە گەورەکانیش دەتوانن هەڵەکانیان چاک بکەنەوە.|بعد العشا يحچي. يشوف إن الكبار هم يگدرون يصلّحون غلطهم.|After dinner he talks. He sees that adults can repair their mistakes too.
سەیری کوڕی مامت بکە، هەمیشە یەکەمە!|شوف ابن عمك، دايماً الأول!|Look at your cousin, always top of the class!
ئێستا دوو کێشەی هەیە: وانەکە، و هەستی ئەوەی کە بەس نییە.|هسة عنده مشكلتين: الدرس، وإحساسه إنه مو كافي.|Now he has two problems: the lesson, and feeling he isn’t good enough.
دەتەوێت لێت بترسێت، یان کاتێک کێشەی هەیە بێت بۆ لات؟|تريده يخاف منك، لو يجيك من تصير مشكلة؟|Do you want him to fear you, or to come to you when something is wrong?
کوڕەکەت: «نمرەکە ناخۆش بوو، بەڵام شاردنەوەکەی ناخۆشتر بوو.»|ابنك: «الدرجة جانت تضوّج، بس إخفاءها أصعب.»|Your son: “The mark was bad, but hiding it was worse.”

هەینییەکی بەکار|دوام الجمعة|Work on Friday
بەڕێوەبەرەکەت بۆ سێیەم جار دەڵێت: «هەینی وەرە، کارێکی بەپەلەمان هەیە.» بەڵێنت بە خێزانەکەت داوە.|مديرك للمرة الثالثة يكول: «تعال الجمعة، عدنا شغل مستعجل.» وإنت واعد أهلك.|For the third time your manager says: “Come in on Friday, it’s urgent.” You’ve promised your family the day.
ئەم هەینییە ناتوانم. پێنجشەممە کاتژمێرێک زیاتر دەمێنمەوە، باشە؟|هالجمعة ما أگدر. الخميس أبقى ساعة زيادة، يصير؟|I can’t this Friday. I can stay an extra hour on Thursday. Would that work?
بێدەنگ دەبێت: «هەموو کەس دێت جگە لە تۆ.»|يسكت شوية: «الكل يجي إلا إنت.»|He pauses: “Everyone else is coming.”
تێدەگەم قورسە. هەینی ناتوانم، بەڵام پێنجشەممە تەواوی دەکەم.|أفهم إنها صعبة. الجمعة ما أگدر، بس الخميس أخلّصها.|I understand it’s tough. I can’t on Friday, but I’ll finish it on Thursday.
ڕازی نییە، بەڵام قبوڵی دەکات. سنوورت پاراست بەبێ شەڕ. هەموو شوێنێک وا ئاسان نییە، بەڵام داواکردنی ڕوون دەستپێکە.|مو راضي، بس يقبل. حافظت على حدودك بلا عركة. مو كل مكان بهالسهولة، بس الطلب الواضح بداية.|He isn’t pleased, but accepts. You kept your limit without a fight. Not every workplace is this easy, but a clear request is a start.
باشە باشە، دێم.|زين زين، أجي.|Fine, fine, I’ll come.
فێر بوو کە بە یەک ڕستە دەتوانێت «نەخێر»ەکەت بگۆڕێت. مانگی داهاتووش داوا دەکات.|تعلّم إن جملة وحدة تغيّر «لا» مالتك. والشهر الجاي راح يطلب بعد.|He’s learned that one sentence can change your “no”. Next month he’ll ask again.
باشە... هەوڵ دەدەم.|زين... أحاول.|Okay… I’ll try.
ئەو وای دادەنێت کە بەڵێت وتووە. ماڵەوەش پرسیار دەکەن.|هو يعتبرها موافقة. والبيت هم ديسألون.|He takes it as a yes. At home they’re asking too.
سبەی بەیانی ڕوون بە: «ببوورە، دوێنێ ڕوون نەبووم. هەینی ناتوانم.»|باچر الصبح كن واضح: «آسف، البارحة ما وضّحت. الجمعة ما أگدر.»|Next morning, be clear: “Sorry, I wasn’t clear yesterday. I can’t do Friday.”
کاتی هەیە کەسێکی تر بدۆزێتەوە. «نەخێر»ی زوو باشترە لە «هەوڵ دەدەم»ی درەنگ.|عنده وقت يلگى واحد غيرك. «لا» مبكرة أحسن من «أحاول» متأخرة.|He has time to find someone else. An early “no” is kinder than a late “I’ll try”.
هەینی بەیانی مۆبایلەکەت دادەخەیت.|الجمعة الصبح تطفّي الموبايل.|On Friday morning you switch off your phone.
ڕۆژەکەت بە نیگەرانی تێدەپەڕێت و شەممە باسەکە قورستر دەبێت.|يومك يمر بقلق والسبت الموضوع يصير أصعب.|You spend the day worrying, and on Saturday the talk is harder.
چۆن دەڵێیت «نەخێر» بەبێ ئەوەی درۆ بکەیت یان هێرش بکەیت؟|شلون تكول «لا» بلا چذب وبلا هجوم؟|How can you say no without lying or attacking?
بەڕێوەبەرەکەت: «کاتێک دەڵێیت هەوڵ دەدەم، پلانم لەسەر دادەنێم. "نەخێر"ی ڕوون یارمەتیم دەدات.»|مديرك: «من تكول أحاول، أبني عليها خطتي. "لا" الواضحة تساعدني.»|Your manager: “When you say ‘I’ll try’, I plan around it. A clear ‘no’ helps me.”

یەکەم سەردانی پزیشکی دەروونی|أول زيارة لطبيب نفسي|The first visit to a psychiatrist
برازاکەت دەڵێت مانگێکە ناخەوێت و دەیەوێت بچێتە لای پزیشکی دەروونی. پێت دەڵێت: «تکایە بە کەس مەڵێ.»|ابن أخوك يكول صار له شهر ما ينام ويريد يروح لطبيب نفسي. يگلك: «رجاءً لا تگول لأحد.»|Your nephew says he hasn’t slept properly for a month and wants to see a psychiatrist. He adds: “Please don’t tell anyone.”
ئازایەتییە کە وتت. لەنێوان خۆماندا دەبێت. دەتەوێت لەگەڵت بێم؟|شجاعة إنك گلت. يبقى بيناتنا. تحب أجي وياك؟|It took courage to say that. It stays between us. Want me to come with you?
دەڵێت: «دەترسم حەبی خەوم بدەنێ و ئیتر ناتوانم واز بهێنم.»|يكول: «أخاف ينطوني حبوب نوم وما أگدر أتركها.»|He says: “I’m afraid they’ll give me sleeping pills and I’ll never stop.”
پرسیارێکی باشە. با بینووسین و لە پزیشکەکەی بپرسین.|سؤال زين. خلي نكتبه ونسأل الطبيب.|Good question. Let’s write it down and ask the doctor.
لە سەردانەکەدا خۆی دەپرسێت. پزیشکەکە ڕوونی دەکاتەوە کە چارەسەری بێ دەرمانیش بۆ خەو هەیە.|بالزيارة هو يسأل. الطبيب يوضّح إن أكو علاج للنوم بلا دواء هم.|At the visit he asks it himself. The doctor explains that there are treatments for sleep without tablets too.
حەبەکانی من بەکاربهێنە، زۆر باشن.|استعمل حبوبي، كلّش زينة.|Use my tablets, they’re great.
مەترسیدارە: دەرمانی کەسێکی تر ڕەنگە بۆ ئەو گونجاو نەبێت. هێشتا پێویستی بە پزیشکە.|خطر: دواء غيره يجوز ما يناسبه. وبعده محتاج طبيب.|That’s risky: someone else’s medicine may not be right for him. He still needs a doctor.
پزیشکی دەروونی؟ خۆ شێت نیت!|طبيب نفسي؟ قابل إنت مخبّل!|A psychiatrist? You’re not crazy!
دەڵێت: «ڕاست دەکەیت، گاڵتەم کرد.» و بابەتەکە دەگۆڕێت.|يكول: «صح، جنت أمزح.» ويغيّر الموضوع.|He says: “You’re right, I was joking,” and changes the subject.
ببوورە، قسەیەکی هەڵە بوو. کەسی دانا کاتێک ماندووە داوای یارمەتی دەکات.|آسف، حچيت غلط. الواعي يطلب مساعدة من يتعب.|Sorry, that was the wrong thing to say. Wise people ask for help when they’re worn out.
دوای کەمێک دەڵێت: «کەواتە لەگەڵم دێیت؟» دەرگاکە دووبارە کرایەوە.|بعد شوية يكول: «يعني تجي وياي؟» الباب انفتح مرة ثانية.|After a while he says: “So will you come with me?” The door is open again.
باشە، تۆ هەر زۆر بیر دەکەیتەوە.|زين، إنت بس تفكر هواية.|Good. You just think too much.
مانگێکی تر بێ خەو تێدەپەڕێت. بە وشەیەکی بچووک دەرگایەک داخرا. هێشتا دەتوانیت خۆت پەیوەندی پێوە بکەیت.|شهر ثاني يمر بلا نوم. كلمة صغيرة سدّت باب. بعدك تگدر إنت تتصل بيه.|Another month passes without sleep. One small word closed a door. You can still call him yourself.
کام وشەت وا دەکات کەسێک یارمەتی وەربگرێت، و کامیان وا دەکات بیشارێتەوە؟|يا كلمة تخلّي الواحد ياخذ مساعدة، ويا كلمة تخلّيه يخفي؟|Which words help someone get help, and which make them hide?
برازاکەت: «یەک هەفتە هێزم کۆ دەکردەوە بۆ وتنی ئەو ڕستەیە.»|ابن أخوك: «أسبوع وآني أجمع قوتي حتى أگول هالجملة.»|Your nephew: “It took me a week to find the strength to say that one sentence.”

لە پاسەکەدا|بالباص|On the bus
ژنێک لە تەنیشتت بە خێرایی هەناسە دەدات، دەستی دەلەرزێت و دەڵێت: «ناتوانم هەناسە بدەم!»|مرأة يمّك تتنفس بسرعة، إيدها ترجف وتكول: «ما أگدر أتنفس!»|A woman beside you is breathing fast, her hands shaking. She says: “I can’t breathe!”
من لێرەم. پێشتر ئەمەت بەسەردا هاتووە؟ ئازاری سنگت هەیە؟|آني هنا. صار وياچ هيچ قبل؟ عندچ ألم بالصدر؟|I’m here. Has this happened before? Any chest pain?
دەڵێت: «بەڵێ، پزیشک وتی نۆبەی پانیکە. ئازارم نییە.»|تكول: «إي، الطبيب گال نوبة هلع. ماكو ألم.»|She says: “Yes, the doctor called it a panic attack. No pain.”
لەگەڵتدا دەمێنمەوە. با هەناسەدانەوەکەمان هێواش بکەینەوە، پێکەوە.|أبقى وياچ. خلي نطلّع النفس على كيفنا، سوا.|I’ll stay with you. Let’s slow the breath out, together.
دوای چەند خولەکێک هێمن دەبێتەوە. ئەگەر ئازاری سنگ، بێهۆشبوون یان یەکەم جار بووایە، پەیوەندیت بە فریاکەوتن دەکرد.|بعد كم دقيقة تهدأ. لو جان أكو ألم صدر أو إغماء أو أول مرة، جنت تتصل بالإسعاف.|After a few minutes she settles. With chest pain, fainting or a first episode, you would have called an ambulance.
لە کیسێکی کاغەزدا هەناسە بدە.|تنفسي بكيس ورق.|Breathe into a paper bag.
کۆنە و مەترسیدارە: ئەگەر کێشەکە دڵ یان ڕبۆ بێت، زیانی هەیە. هەناسەدانەوەی هێواش بەسە.|طريقة قديمة وخطرة: إذا المشكلة قلب أو ربو، تضر. يكفي نفَس هادئ.|That’s old and risky advice: it can harm someone with a heart problem or asthma. Slow breathing is enough.
هێمن بەرەوە! هیچ نییە!|اهدئي! ماكو شي!|Calm down! It’s nothing!
زیاتر دەترسێت. خەڵک کۆ دەبنەوە و سەیری دەکەن.|تخاف أكثر. الناس تتجمع وتباوع عليها.|She gets more scared. People gather and stare.
بە خەڵکەکە بڵێ کەمێک دوور بکەونەوە و بە هێمنی پێی بڵێ: «لێرەم.»|گول للناس يبتعدون شوية، وگللها بهدوء: «آني هنا.»|Ask people to step back and quietly tell her: “I’m here.”
هەوا و بۆشایی یارمەتی دەدات. ئێستا دەتوانیت دەربارەی ئازاری سنگ بپرسیت.|الهوا والمسافة يفيدون. هسة تگدر تسأل عن ألم الصدر.|Air and space help. Now you can ask about chest pain.
ئاوی سارد بەسەر ڕوخساریدا بڕژێنە.|رش ماي بارد على وجهها.|Splash cold water on her face.
شۆک دەبێت و هەست بە شەرم دەکات. پێش هەر کارێک لەسەر جەستەی کەسێک، مۆڵەت وەربگرە.|تنصدم وتستحي. قبل أي شي على جسم أحد، خذ موافقته.|She’s startled and humiliated. Ask before doing anything to someone’s body.
کەسێک کاتێک دەترسێت، پێویستی بە چارەسەری تۆیە یان بە ئامادەبوونت؟|اللي خايف يحتاج حلك لو يحتاج وجودك؟|When someone is frightened, do they need your solution or your presence?
ژنەکە: «قسەکانتم لەبیر نەماوە. لەبیرمە دەنگت هێمن بوو.»|المرأة: «ما أتذكر كلامك. أتذكر صوتك جان هادئ.»|The woman: “I don’t remember your words. I remember that your voice was calm.”

نامەیەکی قورس لە نیوەشەودا|رسالة ثقيلة بنص الليل|A heavy message at midnight
کاتژمێر ١٢ی شەو هاوڕێیەکت دەنووسێت: «لە هەموو شتێک ماندووم. باشترە من نەبم.»|الساعة ١٢ بالليل صديقك يكتب: «تعبت من كلشي. أحسن لو ما أكون موجود.»|At midnight a friend writes: “I’m tired of everything. It would be better if I weren’t here.”
قسەکەت نیگەرانی کردم. بیر لە خۆکوشتن دەکەیتەوە؟|كلامك قلّقني. تفكر بالانتحار؟|What you said worries me. Are you thinking about suicide?
دوای بێدەنگییەک: «هەندێک جار... بە کەسم نەوتووە.»|بعد سكوت: «أحياناً... ما گلت لأحد.»|After a silence: “Sometimes… I haven’t told anyone.”
سوپاس کە پێت وتم. بە تەنیا نابیت. ئێستا کێ لە لاتە؟|شكراً لأنك گلتلي. ما راح تبقى وحدك. منو يمّك هسة؟|Thank you for telling me. You won’t be alone with this. Who’s with you right now?
براکەی لە ماڵە. پێکەوە لەگەڵی دەمێننەوە و بەیانی دەچن بۆ لای پزیشک. ئەگەر مەترسییەکە نزیک بێت، هەر ئێستا پەیوەندی بە ١٢٢ (لە بەشەکانی تری عێراق ٩١١) دەکەن.|أخوه بالبيت. تبقون وياه سوا والصبح يروحون للطبيب. إذا الخطر قريب، تتصلون هسة بـ١٢٢ (وبباقي العراق ٩١١).|His brother is home. Together you stay with him, and in the morning he sees a doctor. If danger is close, call 122 right away (911 in the rest of Iraq).
بەڵێن دەدەم بە هیچ کەسێک نەڵێم.|أوعدك ما أگول لأي أحد.|I promise I won’t tell anyone.
متمانەت پێ دەکات، بەڵام ئێستا هەردووکتان بە تەنیان. هێشتا دەتوانیت بڵێیت: «ژیانت لە نهێنییەکە گرنگترە، دەبێت کەسێکی تر بزانێت.»|يثق بيك، بس هسة انتو الاثنين وحدكم. بعدك تگدر تگول: «حياتك أهم من السر، لازم واحد ثاني يعرف.»|He trusts you, but now you’re both alone with it. You can still say: “Your life matters more than the secret. Someone else has to know.”
وا مەڵێ! تۆ هەموو شتێکت هەیە.|لا تگول هيچ! عندك كلشي.|Don’t say that! You have everything.
دەنووسێت: «باشە، گرنگ نییە.» و بێدەنگ دەبێت.|يكتب: «زين، مو مهم.» ويسكت.|He writes: “Okay, never mind,” and goes quiet.
یەکسەر پەیوەندی پێوە دەکەیت: «ببوورە، باش گوێم نەگرت. پێم بڵێ.»|تتصل بيه فوراً: «آسف، ما سمعتك زين. احچيلي.»|You call him at once: “Sorry, I didn’t really listen. Tell me.”
وەڵام دەداتەوە و قسە دەکات. ئێستا دەتوانیت ڕاستەوخۆ دەربارەی خۆکوشتن بپرسیت و کەسێک بدۆزیتەوە ئەمشەو لە لای بێت.|يجاوب ويحچي. هسة تگدر تسأله مباشرة عن الانتحار وتلگى واحد يبقى يمّه الليلة.|He answers and talks. Now you can ask directly about suicide and find someone to be with him tonight.
با بنوێت، سبەی قسە دەکەین.|خلي ينام، نحچي باچر.|Let him sleep. We’ll talk tomorrow.
ئەمشەو بە تەنیا دەمێنێتەوە. درەنگ نییە: هەر ئێستا پەیوەندی پێوە بکە. ئەگەر وەڵامی نەدایەوە، بە خێزانەکەی بڵێ یان پەیوەندی بە ١٢٢ (لە بەشەکانی تری عێراق ٩١١) بکە.|يبقى وحده الليلة. مو متأخر: اتصل بيه هسة. إذا ما جاوب، خبّر أهله أو اتصل بـ١٢٢ (وبباقي العراق ٩١١).|He’s alone tonight. It isn’t too late: call him now. If he doesn’t answer, tell his family or call 122 (911 in the rest of Iraq).
پرسیارکردنی ڕاستەوخۆ دەربارەی خۆکوشتن ئەو بیرە دروست ناکات. دەرگایەک دەکاتەوە. تۆ چۆن دەیپرسیت؟|السؤال المباشر عن الانتحار ما يزرع الفكرة. يفتح باب. إنت شلون تسأل؟|Asking directly about suicide doesn’t plant the idea. It opens a door. How would you ask?
هاوڕێکەت: «کاتێک ئەو وشەیەت وت، هەستم کرد کەسێک ناترسێت گوێم لێ بگرێت.»|صديقك: «من گلت هالكلمة، حسّيت أكو واحد ما يخاف يسمعني.»|Your friend: “When you said that word, I felt there was someone who wasn’t afraid to hear me.”`.split('\n\n').map(block=>block.split('\n'));
