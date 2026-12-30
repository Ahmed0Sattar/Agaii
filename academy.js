(()=>{
const dg=v=>document.documentElement.lang==='en'?String(v):String(v).replace(/\d/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]);
const courses=['بیرهێنانەوە|تذكّر المعلومات|Remembering what you learn','بیرکردنەوەی ورد|التفكير الدقيق|Thinking clearly','گوێگرتن|الإصغاء|Listening with care'];
const lessons=`بێ سەیرکردن|من دون النظر|Recall before looking
دوای خوێندنەوە کتێبەکە دابخە. سێ خاڵ بنووسە، پاشان بە دەقەکە بەراوردیان بکە.|أغلق الكتاب بعد القراءة. اكتب ثلاث نقاط ثم قارنها بالنص.|Close the book. Write three points from memory, then compare them with the text.
چۆن دەزانیت پێناسەیەکت لەبیرە؟|كيف تختبر تذكّرك لتعريف؟|How can you check whether you remember a definition?
دایبپۆشە و بە وشەی خۆت بیڵێ|غطّه واشرحه بكلماتك|Cover it and explain it in your own words
لە کاتی خوێندنەوەدا هێڵی بەژێردا بکێشە|ضع خطاً تحته وأنت تقرأ|Underline it while reading
بێ سەیرکردن دەردەکەوێت کام بەش لەبیرت چووە.|الشرح من الذاكرة يكشف الجزء الذي نسيته.|Explaining from memory reveals which part you missed.

ماوە لە نێوان ڕاهێنانەکان|توزيع المراجعة|Space your practice
هەمان بابەت لە چەند کاتێکی جیاوازدا بەبیر بهێنەوە. نموونەیەک بریتییە لە ئەمڕۆ، سبەی و هەفتەی داهاتوو.|استرجع الفكرة في أوقات متباعدة. جرّب اليوم وغداً والأسبوع القادم.|Revisit an idea in separate sessions. For example, recall it today, tomorrow and next week.
کام پلان ماوە لە نێوان دانیشتنەکاندا دەهێڵێت؟|أي خطة تترك فاصلاً بين الجلسات؟|Which plan spaces three reviews apart?
سێ ڕۆژی جیاواز|ثلاثة أيام مختلفة|Three different days
سێ جار لە یەک دانیشتندا|ثلاث مرات في جلسة واحدة|Three rounds in one sitting
دوای ماوەیەک دووبارە زانیارییەکە لە بیرەوە دەردەهێنیت.|بعد فاصل تحاول استرجاع الفكرة من جديد.|A gap gives you another chance to retrieve the idea later.

ڕاستکردنەوە|تصحيح الأخطاء|Use feedback
کاتێک هەڵە دەکەیت، وەڵامەکەت بە سەرچاوەکە بەراورد بکە. جیاوازییەکە بڵێ و دواتر دووبارە تاقی بکەرەوە.|قارن إجابتك بالمصدر. حدّد الفرق ثم اختبر نفسك لاحقاً.|Compare your answer with the source. Name the difference and test yourself again later.
دوو زاراوەت تێکەڵ کرد. چی دەکەیت؟|خلطت بين مصطلحين. ماذا تفعل؟|You confused two terms. What comes next?
بۆ هەر یەک نموونەیەک بنووسە و بپشکنە|اكتب مثالاً لكل منهما وتحقّق منه|Write and check an example of each
تەنها نمرەکە تۆمار بکە|سجّل الدرجة فقط|Record only the score
نموونە جیاوازیی نێوان دوو واتاکە پیشان دەدات.|المثال يوضّح الفرق بين المعنيين.|Examples show how the meanings differ.

تێکەڵکردنی بابەتەکان|خلط الموضوعات|Mix your topics
لە جیاتی ٢٠ پرسیاری هەمان جۆر، جۆرەکان تێکەڵ بکە. مێشک فێر دەبێت کام ڕێگا بۆ کام پرسیار بەکاربهێنێت.|بدل ٢٠ سؤالاً من النوع نفسه، اخلط الأنواع. يتعلّم دماغك أي طريقة تناسب أي سؤال.|Instead of 20 questions of one kind, mix the kinds. You learn which method fits which question.
کام دانیشتن تێکەڵە؟|أي جلسة مختلطة؟|Which session mixes topics?
٣ پرسیاری بیرکاری، ٣ فیزیا، پاشان دووبارە|٣ أسئلة رياضيات و٣ فيزياء ثم نعيد|3 maths, 3 physics, then again
٢٠ پرسیاری هەمان یاسا|٢٠ سؤالاً على القانون نفسه|20 questions on one formula
تێکەڵکردن قورستر هەست پێ دەکرێت، بەڵام جیاکردنەوەی جۆرەکان ڕاهێنان دەکات.|الخلط يبدو أصعب لكنه يدرّب على التمييز بين الأنواع.|Mixing feels harder, yet it trains you to tell the types apart.

بۆچی و چۆن|لماذا وكيف|Ask why and how
بۆ هەر ڕاستییەک بپرسە «بۆچی وایە؟» و بیبەستەوە بە شتێک کە پێشتر دەیزانیت.|لكل معلومة اسأل «لماذا؟» واربطها بشيء تعرفه من قبل.|For each fact ask “Why is that so?” and link it to something you already know.
دەخوێنیتەوە «خەو یارمەتیی بیرەوەری دەدات». کام پرسیار قووڵترە؟|تقرأ «النوم يساعد الذاكرة». أي سؤال أعمق؟|You read “Sleep helps memory.” Which question goes deeper?
بۆچی؟ لە خەودا چی بەسەر زانیارییەکەدا دێت؟|لماذا؟ ماذا يحدث للمعلومة أثناء النوم؟|Why? What happens to the information during sleep?
ئەم ڕستەیە چەند وشەیە؟|كم كلمة في الجملة؟|How many words are in the sentence?
پرسیاری «بۆچی» ڕاستییەکە بە زانیاریی تر دەبەستێتەوە.|سؤال «لماذا» يربط المعلومة بغيرها.|“Why” connects the fact to other knowledge.

وشە و وێنە|الكلمة والصورة|Words and pictures
بیرۆکەیەک بە وشە و بە وێنەیەکی سادە تۆمار بکە. وێنەکە پێویست ناکات جوان بێت.|سجّل الفكرة بالكلمات وبرسم بسيط. لا يلزم أن يكون الرسم جميلاً.|Record an idea in words and in a simple drawing. The drawing needn’t be pretty.
چۆن سووڕی خوێن فێر دەبیت؟|كيف تتعلّم الدورة الدموية؟|How would you learn blood circulation?
وێنەیەک دەکێشم و بەشەکانی ناو دەنێم|أرسمها وأسمّي أجزاءها|Draw it and label the parts
دەقەکە پێنج جار دەنووسمەوە|أنسخ النص خمس مرات|Copy the text five times
وێنەکێشان ناچارت دەکات پەیوەندیی نێوان بەشەکان ڕوون بکەیتەوە.|الرسم يجبرك على توضيح العلاقة بين الأجزاء.|Drawing makes you work out how the parts connect.

دەزانم یان ناسراوە؟|أعرفها أم مألوفة؟|Known or just familiar?
خوێندنەوەی دووبارە هەستی «دەیزانم» دروست دەکات. پێش سەیرکردنی وەڵام، نمرەی دڵنیایی بدە و پاشان بپشکنە.|تكرار القراءة يعطي شعور «أعرفها». قيّم ثقتك قبل رؤية الإجابة ثم تحقّق.|Rereading creates a feeling of “I know this”. Rate your confidence before you see the answer, then check.
٩٠٪ دڵنیا بوویت و هەڵە بوو. ئەمە چیت پێ دەڵێت؟|كنت واثقاً ٩٠٪ وأخطأت. ماذا يخبرك هذا؟|You were 90% sure and wrong. What does that tell you?
ئەم بابەتە ناسراو بوو، پێویستی بە ڕاهێنانە|كان مألوفاً ويحتاج إلى تدريب|It was only familiar, so I need to practise it
دەبێت واز لە خوێندن بهێنم|يجب أن أترك الدراسة|I should give up studying
هەڵەی بە دڵنیایی باشترین شوێن پیشان دەدات بۆ ڕاهێنانی داهاتوو.|الخطأ مع الثقة يدلّك على أفضل مكان للتدريب التالي.|A confident mistake shows exactly where to practise next.

بینین و لێکدانەوە|الملاحظة والتفسير|Observation or interpretation
ئەوەی کامێرا تۆماری دەکات لەوەی تۆ لێکی دەدەیتەوە جیا بکەرەوە. بێدەنگی چاوەدێری دەکرێت، هۆکارەکەی نا.|افصل ما تسجّله الكاميرا عن تفسيرك. يمكنك ملاحظة الصمت دون معرفة سببه.|Separate what a camera could record from what you infer. You can observe silence without knowing its cause.
کامەیان چاوەدێرییە؟|أيّهما ملاحظة؟|Which is an observation?
لە کۆبوونەوەکەدا قسەی نەکرد|لم تتكلّم في الاجتماع|She said nothing in the meeting
حەزی لە بیرۆکەکەم نەبوو|لم تعجبها فكرتي|She disliked my idea
بێدەنگی بە تەنها هەڵوێستی ئەو دیاری ناکات.|الصمت وحده لا يحدّد رأيها.|Silence alone cannot tell you her opinion.

لێکدانەوەی تر|تفسيرات بديلة|Find another explanation
کاتێک هۆکار نازانیت، دوو ئەگەری جیاواز دابنێ. هەردووکیان گریمانەن تا بەڵگە دەدۆزیتەوە.|عندما تجهل السبب اقترح احتمالين. يظل كل منهما فرضية حتى تجد دليلاً.|When the cause is unclear, think of two possibilities. Keep both tentative until you have evidence.
هاوڕێکەت درەنگ هات. کام ڕستە جێ بۆ ئەگەری تر دەهێڵێت؟|تأخّر صديقك. أي جملة تترك مجالاً لاحتمالات أخرى؟|A friend is late. Which thought leaves room for uncertainty?
ڕەنگە ڕێگا قەرەباڵغ بێت، دەپرسیم|ربما الطريق مزدحم، سأسأله|Traffic might be heavy. I’ll ask
بە دڵنیایی لەبیری چووە|بالتأكيد نسي الموعد|He definitely forgot
وشەی ڕەنگە گریمانە لە ڕاستی جیا دەکاتەوە.|كلمة ربما تميّز الاحتمال عن الحقيقة.|“Might” marks the explanation as a possibility.

بەڵگەی پێچەوانە|الدليل المخالف|Look for counterexamples
کاتێک دەڵێیت هەمیشە، بگەڕێ بۆ جارێک کە جیاواز بوو. نموونەیەک بەسە بۆ پێداچوونەوەی حوکمێکی گشتی.|عندما تقول دائماً، ابحث عن مرة اختلف فيها الأمر. مثال واحد يكفي لمراجعة التعميم.|When you say “always”, look for one exception. A single counterexample can challenge an absolute claim.
من هەرگیز لە کاتیدا ناگەم. چی ئەمە دەخاتە ژێر پرسیار؟|لا أصل في الموعد أبداً. ما الذي يتحدّى هذه الفكرة؟|“I’m never on time.” What challenges that claim?
دوێنێ زوو گەیشتم|وصلت مبكراً أمس|I was early yesterday
ئەمڕۆ دواکەوتم|تأخّرت اليوم|I was late today
یەک جار زوو گەیشتن دژی وشەی هەرگیزە.|وصولك مبكراً مرة يناقض كلمة أبداً.|One early arrival contradicts “never”.

پەیوەندی یان هۆکار؟|ارتباط أم سبب؟|Link or cause?
دوو شت پێکەوە ڕوو دەدەن مانای ئەوە نییە یەکێکیان هۆکاری ئەوی ترە. ڕەنگە شتێکی سێیەم هەبێت.|حدوث شيئين معاً لا يعني أن أحدهما سبب الآخر. قد يوجد عامل ثالث.|Two things happening together doesn’t mean one causes the other. There may be a third factor.
لە هاویندا بەستەنی و مەلەکردن زیاد دەکەن. بۆچی؟|يزداد المثلج والسباحة صيفاً. لماذا؟|Ice cream and swimming both rise in summer. Why?
گەرما هەردووکیان زیاد دەکات|الحر يزيد كليهما|Heat increases both
بەستەنی خەڵک فێری مەلە دەکات|المثلج يعلّم السباحة|Ice cream teaches people to swim
گەرما هۆکاری هاوبەشە.|الحر هو السبب المشترك.|Heat is the shared cause.

یەک چیرۆک بەس نییە|قصة واحدة لا تكفي|One story isn’t enough
چیرۆکی کەسێک کاریگەرە، بەڵام بەڵگەی گشتی نییە. بپرسە: لە چەند کەسدا؟ بە چی بەراورد کراوە؟|قصة شخص مؤثرة لكنها ليست دليلاً عاماً. اسأل: كم شخصاً؟ وبماذا قورن؟|One person’s story is moving but isn’t general proof. Ask: how many people? Compared with what?
«مامم بەم گیایە چاک بووەوە.» چی دەپرسیت؟|«شُفي عمي بهذه العشبة.» ماذا تسأل؟|“This herb cured my uncle.” What do you ask?
لە خەڵکی تردا تاقی کراوەتەوە و بەراورد کراوە؟|هل جُرّبت على آخرين وقورنت؟|Has it been tested and compared in other people?
لە کوێ بیکڕم؟|من أين أشتريها؟|Where can I buy it?
لەوانەیە بەبێ گیاکەش چاک بووبێتەوە. بەراورد ئەوە ڕوون دەکاتەوە.|ربما كان سيشفى دونها. المقارنة توضّح ذلك.|He might have recovered anyway. A comparison helps you tell.

سەرچاوەکە بپشکنە|تحقّق من المصدر|Check the source
پێش ناردنی هەواڵێک سێ پرسیار بکە: کێ گوتوویەتی؟ کەی؟ لە شوێنێکی تری متمانەپێکراویش هەیە؟|قبل إرسال خبر اسأل: من قاله؟ متى؟ وهل يوجد في مصدر موثوق آخر؟|Before you share news, ask: who said it? When? Is it in another trusted place?
نامەیەکی واتساپ دەڵێت «بە پەلە بینێرە». چی دەکەیت؟|رسالة واتساب تقول «أرسلها فوراً». ماذا تفعل؟|A WhatsApp message says “Send this urgently.” What do you do?
سەرەتا سەرچاوەیەکی فەرمی دەدۆزمەوە|أبحث أولاً عن مصدر رسمي|Find an official source first
بۆ هەمووانی دەنێرم|أرسلها للجميع|Send it to everyone
وشەی «بە پەلە» زۆرجار بۆ ئەوەیە کە بیر نەکەیتەوە.|كلمة «فوراً» غالباً كي لا تفكّر.|“Urgent” is often there to stop you thinking.

بیر گۆڕین|تغيير الرأي|Changing your mind
بیرکردنەوەی ورد واتە ئامادەبیت بیرت بگۆڕیت. بپرسە: «چی ببینم بیرم دەگۆڕێت؟»|التفكير الدقيق يعني الاستعداد لتغيير رأيك. اسأل: «ما الذي لو رأيته لغيّرت رأيي؟»|Clear thinking means being ready to change your mind. Ask, “What would I need to see to change it?”
بەڵگەیەکی نوێ دژی بیرەکەتە. کام وەڵام وردە؟|دليل جديد يخالف رأيك. أي رد أدق؟|New evidence goes against your view. Which response is careful?
سەیری دەکەم و دڵنیاییەکەم کەمتر دەکەمەوە|أفحصه وأخفّف يقيني|Look at it and lower my certainty
دیارە درۆیە|بالتأكيد كذب|It must be a lie
دەکرێت هەنگاو بە هەنگاو دڵنیاییەکەت بگۆڕیت، نەک تەنها ڕاست یان هەڵە.|يمكن تعديل اليقين تدريجياً، لا صح أو خطأ فقط.|Certainty can move by degrees. It needn’t be all or nothing.

پرسیاری کراوە|السؤال المفتوح|Open questions
پرسیاری کراوە بوار دەدات کەسەکە بە وشەی خۆی وەڵام بدات. لە جیاتی پێشنیارکردنی هەستێک، لە ئەزموونەکەی بپرسە.|السؤال المفتوح يتيح للشخص وصف تجربته بكلماته. اسأل عن التجربة دون اقتراح شعور محدّد.|An open question lets someone describe their experience in their own words. Ask about the experience without suggesting an emotion.
کام پرسیار بوار بۆ چیرۆک دەهێڵێت؟|أي سؤال يفتح المجال للسرد؟|Which question invites a story?
ڕۆژی یەکەمت چۆن بوو؟|كيف كان يومك الأول؟|What was your first day like?
ترسابوویت، وایە؟|كنت خائفاً، صحيح؟|You were scared, right?
پرسیاری یەکەم هەستێک دیاری ناکات.|السؤال المفتوح لا يفترض شعوراً.|Asking about the day leaves the emotion open.

پشکنینی تێگەیشتن|التحقّق من الفهم|Reflect and check
ئەوەی بیستووتە بە کورتی بڵێوە و بوار بۆ ڕاستکردنەوە بهێڵەوە.|لخّص ما سمعته واترك مجالاً للتصحيح.|Summarize what you heard and give the speaker a chance to correct you.
دەڵێت چاوەڕوانی ماندووی کردووم. چی دەڵێیت؟|يقول إن الانتظار أتعبه. كيف تتحقّق من فهمك؟|“The waiting wore me out.” How do you check your understanding?
چاوەڕوانییەکە قورس بوو، ڕاست تێگەیشتم؟|كان الانتظار شاقاً، هل فهمتك؟|The wait was hard. Did I get that right?
دەزانم لە کێ تووڕەیت|أعرف ممن أنت غاضب|I know who you’re angry with
دەربارەی چاوەڕوانی قسەی کرد، نەک تووڕەیی.|ذكر الانتظار ولم يذكر الغضب.|The speaker mentioned waiting and never mentioned anger.

پێش ئامۆژگاری|قبل النصيحة|Ask before advising
کەسێک لەوانەیە تەنها گوێگرێکی بوێت. پێش پێشنیاری چارەسەر بپرسە چی دەوێت.|قد يحتاج الشخص إلى من يستمع فقط. اسأل قبل اقتراح الحلول.|Someone may just want to be heard. Ask what would help before offering a solution.
هاوڕێکەت باسی کێشەیەک دەکات. چۆن هەڵبژاردنی پێ دەدەیت؟|يحكي صديقك عن مشكلة. كيف تمنحه خياراً؟|A friend describes a problem. Which reply offers a choice?
گوێت لێ بگرم یان بیرۆکەت دەوێت؟|أستمع لك أم تحب أن أقترح أفكاراً؟|Would you like me to listen or suggest ideas?
دەبێت ئەم پلانە جێبەجێ بکەیت|عليك تنفيذ هذه الخطة|You need to follow this plan
بپرسە و پاشان ڕێز لە وەڵامەکەی بگرە.|اسأل ثم احترم اختياره.|Ask, then respect the answer.

بێدەنگی|الصمت|Let silence work
دوای پرسیارێک چەند چرکەیەک بوەستە. زۆر کەس لە بێدەنگیدا گرنگترین شت دەڵێن.|انتظر بضع ثوانٍ بعد السؤال. كثيرون يقولون الأهم بعد الصمت.|Wait a few seconds after a question. Many people say the most important thing after a silence.
هاوڕێکەت بێدەنگ بوو. چی دەکەیت؟|صمت صديقك. ماذا تفعل؟|Your friend goes quiet. What do you do?
بە ئارامی چاوەڕێ دەکەم|أنتظر بهدوء|Wait calmly
زوو باسی خۆم دەکەم|أبدأ بالحديث عن نفسي|Start talking about myself
بێدەنگی کات دەدات بۆ دۆزینەوەی وشە.|الصمت يمنح وقتاً لإيجاد الكلمات.|Silence gives time to find the words.

ناوی هەست، بە نەرمی|سمِّ الشعور بلطف|Name the feeling gently
دەتوانیت هەستێک پێشنیار بکەیت ئەگەر وەک پرسیار بیڵێیت، بۆ ئەوەی کەسەکە بتوانێت ڕاستی بکاتەوە.|يمكنك اقتراح شعور إن قلته كسؤال، ليتمكّن الشخص من تصحيحه.|You can suggest a feeling if you phrase it as a question, so the person can correct you.
کام ڕستە بوار بۆ ڕاستکردنەوە دەهێڵێت؟|أي جملة تترك مجالاً للتصحيح؟|Which sentence leaves room for correction?
وا دیارە بێهیوا بوویت، ڕاستە؟|يبدو أنك شعرت بخيبة، صحيح؟|It sounds like you were disappointed. Is that right?
تۆ ئیرەیی دەبەیت|أنت تشعر بالغيرة|You’re jealous
پرسیار دەرگا بە کراوەیی دەهێڵێتەوە. حوکم دایدەخات.|السؤال يُبقي الباب مفتوحاً والحكم يغلقه.|A question keeps the door open. A verdict closes it.

بەراورد مەکە|لا تقارن|Don’t compare
«ئەوە هیچ نییە، من …» قسەکە دەبات بۆ لای تۆ. ئازاری هەر کەسێک بە پێوەری خۆی گەورەیە.|«هذا لا شيء، أنا…» تنقل الحديث إليك. ألم كل شخص كبير بمقياسه.|“That’s nothing, I once …” moves the talk to you. Each person’s pain is big on their own scale.
دەڵێت «تاقیکردنەوەکە زۆر قورس بوو.» وەڵامێکی باش؟|يقول «كان الامتحان صعباً جداً». رد جيد؟|“The exam was really hard.” A good reply?
کام بەشی زۆرترین ماندووی کردیت؟|أي جزء أتعبك أكثر؟|Which part was the hardest for you?
هی من قورستر بوو|امتحاني كان أصعب|Mine was harder
پرسیارێک لەبارەی ئەزموونی خۆی سەرنجەکە لای ئەو دەهێڵێتەوە.|سؤال عن تجربته يُبقي الانتباه معه.|A question about their experience keeps the focus on them.

سنووری گوێگرتن|حدود الإصغاء|Limits of listening
دەتوانیت گوێ بگریت و هێشتا سنوورت هەبێت. ئەگەر کەسێک باسی مردن یان ئازاردانی خۆی دەکات، بەتەنها هەڵی مەگرە: لەگەڵی بمێنەوە و یارمەتی بهێنە.|يمكنك الإصغاء مع وجود حدود. إن تحدّث شخص عن الموت أو إيذاء نفسه فلا تحمل ذلك وحدك: ابقَ معه واطلب المساعدة.|You can listen and still have limits. If someone talks about dying or hurting themselves, don’t carry it alone: stay with them and get help.
هاوڕێکەت دەڵێت «نامەوێت بژیم، بە کەس مەڵێ.» چی دەکەیت؟|يقول صديقك «لا أريد أن أعيش، لا تخبر أحداً». ماذا تفعل؟|“I don’t want to live. Don’t tell anyone.” What do you do?
لەگەڵی دەمێنمەوە و کەسێکی متمانەپێکراو یان فریاکەوتن ئاگادار دەکەمەوە|أبقى معه وأخبر شخصاً موثوقاً أو الطوارئ|Stay with them and tell a trusted person or emergency services
نهێنییەکە دەپارێزم|أحفظ السر|Keep the secret
سەلامەتیی ژیان لە نهێنی گرنگترە. ڕاستگۆ بە و پێی بڵێ بۆچی یارمەتی دەهێنیت.|سلامة الحياة أهم من السر. كن صادقاً واشرح سبب طلبك المساعدة.|A life matters more than a secret. Be honest about why you’re getting help.`.split('\n\n').map(x=>x.split('\n'));
const langs=['ckb','ar','en'],$=id=>document.getElementById(id),t=s=>s.split('|')[i],box=$('lesson'),key='agaii.academy.1';
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang'))),group=0,stage='read',wrong=false,name='',N=lessons.length/3,done=Array(lessons.length).fill(0),save=false;
const issue=()=>$('error').textContent=t('کێشە لە پاشەکەوتکردن|تعذّر تحديث الحفظ|Could not update saved progress');
try{const a=JSON.parse(localStorage.getItem(key));if(Array.isArray(a)&&(a.length===9||a.length===done.length)&&a.every(x=>Number.isSafeInteger(x)&&x>=0&&x<=Date.now())){if(a.length===9)a.forEach((v,k)=>done[(k/3|0)*N+k%3]=v);else done=a;save=true}}catch{}
function write(){try{if(save)localStorage.setItem(key,JSON.stringify(done));else localStorage.removeItem(key);$('error').textContent='';return true}catch{issue();return false}}
const part=g=>done.slice(g*N,g*N+N),count=g=>part(g).filter(Boolean).length;
let pos=0,flip=false;
function add(parent,tag,label,fn){let e=document.createElement(tag);e.textContent=label;if(fn)e.onclick=fn;parent.append(e);return e}
const item=(tag,label,fn)=>add(box,tag,label,fn),go=(label,fn)=>item('button',t(label),fn).className='go';
function show(mode){stage=mode;wrong=false;render();box.focus({preventScroll:true});box.scrollIntoView({block:'nearest'})}
function openGroup(g,initial=false){group=g;pos=part(g).indexOf(0);let mode=pos<0?'award':'read';if(pos<0)pos=0;if(initial){stage=mode;render()}else show(mode)}
function award(){
 const label=item('label',t('ناو بۆ بڕوانامە (ئارەزوومەندانە، پاشەکەوت ناکرێت)|الاسم للشهادة (اختياري ولا يُحفظ)|Name for certificate (optional, never saved)'));
 const input=add(label,'input','');input.maxLength=60;input.autocomplete='off';input.dir='auto';input.value=name;
 const cert=item('div','');cert.id='award';
 const img=add(cert,'img','');img.src='bloom.svg';img.width=66;img.alt='Agaii';
 add(cert,'h2',t('بڕوانامەی تەواوکردن|شهادة إتمام|Certificate of completion'));
 const recipient=add(cert,'strong',name);recipient.dir='auto';input.oninput=()=>recipient.textContent=name=input.value;
 add(cert,'p',t('تەواوکردنی حەوت وانە و حەوت تاقیکردنەوەی کورت|إتمام سبعة دروس وسبعة تمارين|Completed seven lessons and seven knowledge checks'));
 add(cert,'strong',t(courses[group]));
 add(cert,'p','Agaii · '+new Date(Math.max(...part(group))).toLocaleDateString(langs[i],{dateStyle:'long'}));
 add(cert,'small',t('تەنها بۆ فێربوونی تاکەکەسی. هیچ بایەخێکی ئەکادیمی یان پیشەیی نییە.|للتعلّم الذاتي فقط. لا تمنح اعتماداً أكاديمياً أو مهنياً.|For personal learning only. No academic credit or professional accreditation.'));
 go('چاپکردن|طباعة الشهادة|Print certificate',()=>window.print());
 item('button',t('پێداچوونەوە|مراجعة الدروس|Review lessons'),()=>{pos=0;show('read')})
}
function render(){
 document.documentElement.lang=langs[i];document.documentElement.dir=i===2?'ltr':'rtl';
 document.querySelectorAll('nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',j===i);b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]);render()}});
 $('home').href=['./','ar.html','en.html'][i];$('well').href='paths.html?lang='+langs[i];$('well').textContent=t('ڕێگای فێربوونم|مسارات التعلّم|My learning paths');
 $('title').textContent=document.title=t('ئەکادیمیای دەروونناسی|أكاديمية علم النفس|Psychology Academy');
 $('intro').textContent=t('کۆرسێک هەڵبژێرە. هەر کۆرسێک حەوت وانەی کورتە. بە وەڵامی ڕاست بڕوانامەی تەواوکردن وەربگرە.|اختر دورة. في كل دورة سبعة دروس قصيرة. أجب عن أسئلتها بشكل صحيح لتحصل على شهادة إتمام.|Choose a course. Each has seven short lessons. Answer the questions correctly to unlock a printable completion certificate.');
 $('paths').replaceChildren();box.replaceChildren();$('summary').replaceChildren();
 courses.forEach((s,j)=>{let b=add($('paths'),'button',t(s),()=>openGroup(j));b.setAttribute('aria-pressed',j===group);b.prepend(topicArt(['memory','reframe','relations'][j]));add(b,'bdi',dg(count(j))+' / '+dg(N))});
 const idx=group*N+pos,l=lessons[idx];
 if(stage==='award'&&count(group)===N)award();
 else{
 const steps=item('div','');steps.id='steps';
 part(group).forEach((v,j)=>{let b=add(steps,'button',(v?'✓ ':'')+dg(j+1),()=>{pos=j;show('read')});b.setAttribute('aria-label',t(lessons[group*N+j][0])+(v?' ✓':''));if(j===pos)b.setAttribute('aria-current','step')});
 if(stage==='read'){
 item('h2',t(l[0]));item('p',t(l[1]));
 go('خۆت تاقی بکەرەوە|اختبر نفسك|Test yourself',()=>{flip=Math.random()<.5;show('quiz')});
 }else if(stage==='quiz'){
 item('h2',t(l[2]));
 for(const good of [flip,!flip])item('button',t(l[good?3:4]),()=>{if(good){if(!done[idx])done[idx]=Date.now();if(save)write();show('correct')}else{wrong=true;render();$('feedback').focus()}});
 if(wrong){let msg=item('p',t('جارێکی تر تاقی بکەرەوە|حاول مجدداً|Try again')+' · '+t(l[5]));msg.id='feedback';msg.tabIndex=-1}
 item('button',t('گەڕانەوە بۆ وانە|العودة للدرس|Review lesson'),()=>show('read'))
 }else{
 item('h2','✓ '+t(l[0]));item('p',t(l[5]));
 if(count(group)<N)go('وانەی دواتر|الدرس التالي|Next lesson',()=>openGroup(group))
 }
 if(count(group)===N)go('بڕوانامە|الشهادة|View certificate',()=>show('award'))
 }
 {const c=add($('summary'),'a',t('کۆرسی تەواوی CBT: ٢٤ وانە|دورة CBT كاملة: ٢٤ درساً|Full CBT course: 24 lessons')+(i===2?' →':' ←'));c.href='course.html?lang='+langs[i]}
 add($('summary'),'p',t('ئەگەر پاشەکەوت بکەیت بەکارهێنەرانی ئەم وێبگەڕە پێشکەوتنت دەبینن.|إذا حفظت تقدمك فسيراه من يستخدم هذا المتصفح.|If you save progress, anyone using this browser can see it.'));
 add($('summary'),'button',save?t('سڕینەوەی پاشەکەوت|حذف النسخة المحفوظة|Remove saved copy'):t('پاشەکەوتکردن لەم وێبگەڕە|حفظ في المتصفح|Save progress in browser'),()=>{save=!save;if(!write())save=!save;render()})
}
openGroup(0,true)
})();
