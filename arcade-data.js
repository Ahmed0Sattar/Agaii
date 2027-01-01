// Word and thinking games: all questions. Every text is 'Kurdish|Arabic|English'. Run node tests/wordgames.mjs after a change.
// A word may fit only one group of its board. In thought traps, some thoughts are true: never make every one a trap.
(()=>{
const BOARDS=[
  [
    {name:'نیشانەکانی فشار لە جەستە|علامات التوتر في الجسد|Body signs of stress',words:['لێدانی خێرای دڵ|خفقان القلب|Racing heart','گرژیی شان|تشنّج الكتفين|Tight shoulders','ژانەسەر|صداع|Headache','هەناسەکورتی|ضيق النفس|Shallow breath']},
    {name:'تەڵەکانی بیرکردنەوە (CBT)|فخاخ التفكير (CBT)|Cognitive traps',words:['خوێندنەوەی مێشک|قراءة الأفكار|Mind reading','ڕەش و سپی|الكل أو لا شيء|All-or-nothing','گەورەکردنی کارەسات|التهويل|Catastrophizing','خۆتاوانبارکردن|لوم الذات|Self-blame']},
    {name:'یارمەتیدەرەکانی خەوی باش|مساعدات النوم الجيد|Good sleep helpers',words:['ژووری تاریک|غرفة مظلمة|Dark room','کاتی جێگیر|وقت ثابت|Fixed wake time','کەمکردنەوەی کافایین|تقليل الكافيين|Less caffeine','دورکەوتنەوە لە شاشە|ترك الشاشة|Screen break']},
    {name:'سنووری تەندروست لە پەیوەندی|حدود صحية في العلاقات|Healthy boundaries',words:['وتنی نەخێر|قول لا|Saying no','داوای کات|طلب مهلة|Asking for time','گوێگرتنی چالاک|الإصغاء الفعّال|Active listening','بەڕێزەوە دەربڕین|التعبير باحترام|Respectful honesty']}
  ],
  [
    {name:'هەستە تێکەڵاوەکان|مشاعر دقيقة|Nuanced emotions',words:['شەرم|خجل|Shame','تاوانباری|ذنب|Guilt','تەنیایی|وحدة|Loneliness','بێزاری|ملل|Restlessness']},
    {name:'ڕێگاکانی ئارامبوونەوە|طرق التهدئة السريعة|Quick calm tools',words:['هەناسەی ٤-٤-٦|تنفّس ٤-٤-٦|4-4-6 breathing','ئاوی سارد|ماء بارد|Cool water','پیاسەی کورت|مشي قصير|Short walk','پێنج هەست|الحواس الخمس|5-4-3-2-1 grounding']},
    {name:'فشاری خوێندن و پۆلی ١٢|ضغط الدراسة والامتحانات|Study & exam hurdles',words:['دواخستن|التسويف|Procrastination','ترسی تاقیکردنەوە|رهبة الامتحان|Exam anxiety','کەم‌خەوی|قلة النوم|Sleep loss','بەراوردکردن|المقارنة|Comparison']},
    {name:'شتەکان بۆ بەیانی ئارام|عادات صباح هادئ|Calm morning habits',words:['تیشکی خۆر|ضوء الشمس|Morning light','پەرداخێک ئاو|كوب ماء|Glass of water','سێ ئەرکی گرنگ|٣ أولويات|Top 3 priorities','پێنج خولەک بێدەنگی|٥ دقائق هدوء|5 quiet minutes']}
  ],
  [
    {name:'نیشانەکانی ماندووێتی دەروونی|علامات الإرهاق النفسي|Signs of burnout',words:['نەمانی وزە|نفاد الطاقة|Exhaustion','سڕبوونی هەست|تبلّد المشاعر|Emotional numbness','کەمبوونەوەی سەرنج|ضعف التركيز|Brain fog','هەستی بێسوودی|الشعور بالعجز|Helplessness']},
    {name:'پشتگیریی باش بۆ هاوڕێ|دعم حقيقي لصديق|Good friend support',words:['تەنها گوێبگرە|استمع فقط|Just listen','بپرسە چیت دەوێت|اسأل ما يحتاجه|Ask what helps','ئامادەبوون|الحضور|Being present','بێ حوکمدان|بلا أحكام|No judgment']},
    {name:'بەشەکانی مێشک|أجزاء الدماغ|Brain regions',words:['بەشی پێشەوە|الفص الجبهي|Frontal lobe','مێشکۆڵە|المخيخ|Cerebellum','قەدی مێشک|جذع الدماغ|Brainstem','بەشی لاوەکی|الفص الصدغي|Temporal lobe']},
    {name:'ڕێگاکانی فێربوونی کاریگەر|طرق تعلّم فعّالة|Effective study methods',words:['بیرهێنانەوەی چالاک|الاسترجاع النشط|Active recall','کاتی ٢٥ خولەک|جلسة ٢٥ دقيقة|25-min focus','پشووی کورت|استراحة قصيرة|Short breaks','ڕوونکردنەوە بە وشەی خۆت|الشرح بكلماتك|Teach it back']}
  ],
  [
    {name:'پرسیاری باش پێش هاوسەرگیری|مواضيع مهمة قبل الزواج|Pre-marriage topics',words:['چۆنیەتی ناکۆکی|إدارة الخلاف|Handling conflict','ئابووریی خێزان|الميزانية|Finances','پەیوەندی لەگەڵ خێزان|علاقة الأهل|Family boundaries','ئامانجی داهاتوو|أهداف المستقبل|Future goals']},
    {name:'ڕاستییەکان دەربارەی چارەسەر|حقائق عن العلاج النفسي|Therapy facts',words:['نهێنیپارێزی|السرية|Confidentiality','هەنگاو بە هەنگاو|خطوة بخطوة|Step by step','گفتوگۆی زانستی|حوار علمي|Evidence-based','بێ لاوازییە|ليس ضعفاً|Not weakness']},
    {name:'دزەکانی سەرنج|سارقو الانتباه|Attention thieves',words:['ئاگادارکردنەوەی مۆبایل|إشعارات الهاتف|Notifications','سکرۆڵی بێکۆتا|التمرير اللانهائي|Endless scroll','فرەکاری|تعدد المهام|Multitasking','ژاوەژاو|الضوضاء|Background noise']},
    {name:'شتە بچووکەکانی دڵخۆشی|أشياء صغيرة تبهج اليوم|Small daily joys',words:['چایەکی گەرم|شاي دافئ|Warm tea','پێکەنینی هاوڕێ|ضحكة صديق|Friend’s laugh','هەوای ئێوارە|نسيم المساء|Evening breeze','سوپاسگوزاری|الامتنان|Gratitude']}
  ]
  ,[
    {name:'ئەوەی بەڕاستی ڕوویدا|ما حدث فعلاً|What actually happened',words:['نامەکەی بینی|قرأ الرسالة|He read the message','دوو جار زەنگم لێدا|اتصلتُ مرتين|I called twice','درەنگ گەیشت|وصل متأخراً|She came late','دەنگی بەرز بوو|كان صوته عالياً|His voice was loud']},
    {name:'گریمانە لەسەر دڵی خەڵک|تخمين ما في قلوب الناس|Guessing what others think',words:['لێم تووڕەیە|هو غاضب مني|He’s angry with me','حەزی لێم نییە|هي لا تحبني|She dislikes me','پێی وایە گەمژەم|يظنني غبياً|He thinks I’m stupid','لێم بێزار بووە|ملّت مني|She’s tired of me']},
    {name:'پێشبینیی داهاتوو|توقّع المستقبل|Predicting the future',words:['هەرگیز دەرناچم|لن أنجح أبداً|I’ll never pass','سبەی خراپ دەبێت|غداً سيكون سيئاً|Tomorrow will go badly','کەس نایەت|لن يأتي أحد|No one will come','هەمووی لەبیر دەکەم|سأنسى كل شيء|I’ll forget it all']},
    {name:'یاسا توندەکان بۆ خۆم|قواعد قاسية على نفسي|Harsh rules for myself',words:['دەبێت بێ کەموکوڕی بم|يجب أن أكون كاملاً|I must be perfect','نابێت بگریم|يجب ألا أبكي|I mustn’t cry','دەبێت هەمیشە بەهێز بم|يجب أن أكون قوياً دائماً|I must always be strong','نابێت هەڵە بکەم|يجب ألا أخطئ|I mustn’t make mistakes']}
  ],
  [
    {name:'نەورۆز|نوروز|Newroz',words:['ئاگر|النار|Bonfire','جلی کوردی|الزي الكردي|Kurdish dress','هەڵپەڕکێ|الدبكة الكردية|Kurdish dance','سەیران|نزهة الربيع|Spring picnic']},
    {name:'لەسەر سفرە|على السفرة|On the table',words:['یاپراخ|الدولمة|Dolma','کوبە|الكبة|Kubba','ماست|اللبن|Yoghurt','نانی تیری|خبز الرقاق|Thin flatbread']},
    {name:'چیاکانی کوردستان|جبال كوردستان|Mountains of Kurdistan',words:['هەڵگورد|هلكورد|Halgurd','سەفین|سفين|Safin','پیرەمەگروون|بيره مكرون|Piramagrun','ئەزمەڕ|أزمر|Azmar']},
    {name:'ڕووبارەکان|الأنهار|Rivers',words:['زێی گەورە|الزاب الكبير|Great Zab','زێی بچووک|الزاب الصغير|Little Zab','سیروان|سيروان|Sirwan','خابوور|الخابور|Khabur']}
  ],
  [
    {name:'نیگەرانی لە جەستەدا|القلق في الجسد|Worry in the body',words:['ئارەقکردنەوە|التعرّق|Sweating','لەرزینی دەست|ارتجاف اليدين|Shaky hands','وشکبوونی دەم|جفاف الفم|Dry mouth','گرژیی گەدە|شدّ المعدة|Tight stomach']},
    {name:'ئەوەی نیگەرانی بەردەوام دەکات|ما يُبقي القلق|What keeps worry going',words:['خۆدوورخستنەوە|التجنّب|Avoiding it','پشکنینی دووبارە|التحقق المتكرر|Checking again','داوای دڵنیایی هەموو جارێک|طلب الطمأنة كل مرة|Always asking for reassurance','گەڕان بەدوای نیشانەکاندا|البحث عن الأعراض|Googling symptoms']},
    {name:'ئەوەی بە کات کەمی دەکاتەوە|ما يخففه مع الوقت|What shrinks it over time',words:['ڕووبەڕووبوونەوەی هەنگاو بە هەنگاو|مواجهة تدريجية|Facing it in steps','کاتی دیاریکراو بۆ نیگەرانی|وقت محدد للقلق|A set worry time','نووسینی بیرەکە|كتابة الفكرة|Writing the thought down','تاقیکردنەوەی پێشبینییەکە|اختبار التوقّع|Testing the prediction']},
    {name:'هەستە نزیکەکانی نیگەرانی|مشاعر قريبة من القلق|Cousins of worry',words:['ترس|الخوف|Fear','شڵەژان|الارتباك|Fluster','بێئارامی|عدم الارتياح|Unease','دوودڵی|التردد|Hesitation']}
  ],
  [
    {name:'ڕستەی دەرگا کردنەوە|جمل تفتح الحديث|Words that open a talk',words:['زیاترم بۆ باس بکە|أخبرني أكثر|Tell me more','دیارە زۆر قورس بووە|يبدو أن الأمر كان صعباً|That sounds hard','چی یارمەتیت دەدات؟|ما الذي يساعدك؟|What would help you?','گوێم لێتە|أنا أسمعك|I’m listening']},
    {name:'ڕستەی دەرگا داخستن|جمل تغلق الحديث|Words that close a talk',words:['گەورەی مەکە|لا تكبّرها|Don’t exaggerate','خەڵک لە تۆ خراپترن|غيرك حاله أسوأ|Others have it worse','هەر لەبیری بکە|انسَ الأمر|Just forget it','پیاو ناگری|الرجال لا يبكون|Men don’t cry']},
    {name:'چاککردنەوە دوای ناکۆکی|إصلاح بعد الخلاف|Repair after a fight',words:['ببوورە، هەڵە بووم|آسف، أخطأت|Sorry, I was wrong','با سەرلەنوێ دەست پێ بکەین|لنبدأ من جديد|Let’s start over','مەبەستم ئەوە نەبوو|لم أقصد ذلك|I didn’t mean it like that','لەوەدا ڕاستت کرد|كنت محقاً في ذلك|You had a point there']},
    {name:'سنووری بەڕێز|حدود باحترام|Respectful limits',words:['ئێستا ناتوانم|لا أستطيع الآن|I can’t right now','ئەمشەو نا، سبەی|ليس الليلة، غداً|Not tonight, tomorrow','ئەمەم پێ ناخۆشە|هذا يزعجني|I’m not OK with that','پێویستم بە کەمێک کاتە|أحتاج بعض الوقت|I need some time']}
  ],
  [
    {name:'جۆرەکانی بیرەوەری|أنواع الذاكرة|Kinds of memory',words:['ڕووداوەکانی ژیانم|أحداث حياتي|Events of my life','لێخوڕینی پایسکل|ركوب الدراجة|Riding a bicycle','پایتەختی وڵاتان|عواصم الدول|Capitals of countries','ژمارەیەک بۆ چەند چرکە|رقم لبضع ثوانٍ|A number for a few seconds']},
    {name:'تەکنیکی لەبەرکردن|تقنيات الحفظ|Memory techniques',words:['کۆشکی بیرەوەری|قصر الذاكرة|Memory palace','بەشکردن بۆ پارچە|التجزئة|Chunking','زنجیرەی چیرۆک|سلسلة القصة|Story chain','پێداچوونەوەی بە ماوە|المراجعة المتباعدة|Spaced review']},
    {name:'بۆچی لەبیر دەچێت؟|لماذا ننسى؟|Why we forget',words:['سەرنج لەسەری نەبوو|لم ننتبه له|We didn’t pay attention','کەم‌خەوی|قلة النوم|Too little sleep','تێکەڵبوونی شتە هاوشێوەکان|تداخل المتشابهات|Similar things mix','ماوەیەکی زۆر بەکارنەهێنان|عدم الاستعمال طويلاً|Long unused']},
    {name:'کاتێک بیرەوەری هەڵە دەکات|حين تخطئ الذاكرة|When memory gets it wrong',words:['وردەکاریی زیادکراو|تفاصيل مضافة|Added details','دڵنیایی، بەڵام هەڵە|واثق لكن مخطئ|Certain but wrong','لەبیرچوونی سەرچاوە|نسيان المصدر|Forgetting the source','قسەی خەڵک تێکەڵ دەبێت|كلام الناس يختلط بها|Others’ words blend in']}
  ],
  [
    {name:'پلەکانی تووڕەیی|درجات الغضب|Shades of anger',words:['بێزاربوون|انزعاج|Irritated','تووڕە|غاضب|Angry','هەڵچوو|هائج|Furious','ڕقی کۆبووەوە|استياء متراكم|Resentful']},
    {name:'پلەکانی خەم|درجات الحزن|Shades of sadness',words:['دڵتەنگ|ضيّق الصدر|Downhearted','خەمبار|حزين|Sad','نائومێد لە ئەنجامێک|خائب الأمل|Disappointed','تاسە|حنين|Longing']},
    {name:'پلەکانی ترس|درجات الخوف|Shades of fear',words:['دوودڵ لە مەترسی|متوجّس|Wary','نیگەران|قلق|Worried','ترساو|خائف|Afraid','تۆقیو|مرعوب|Terrified']},
    {name:'پلەکانی خۆشی|درجات الفرح|Shades of joy',words:['ئارام|مطمئن|Peaceful','ڕازی|راضٍ|Content','دڵخۆش|سعيد|Happy','لە خۆشیدا دەفڕێت|يطير من الفرح|Overjoyed']}
  ],
  [
    {name:'دزەکانی خەو|سارقو النوم|Sleep thieves',words:['چای درەنگی شەو|شاي آخر الليل|Late-night tea','خەوی درێژی نیوەڕۆ|قيلولة طويلة|A long nap','کارکردن لەسەر جێگا|العمل في السرير|Working in bed','سەیرکردنی کاتژمێر|مراقبة الساعة|Watching the clock']},
    {name:'هاوڕێکانی خەو|أصدقاء النوم|Friends of sleep',words:['هەستان لە هەمان کاتدا|الاستيقاظ في وقت ثابت|The same wake time','ڕووناکیی بەیانی|ضوء الصباح|Morning light','ژووری فێنک|غرفة باردة|A cool room','چوونە جێگا کاتێک خەوت دێت|السرير عند النعاس فقط|Bed only when sleepy']},
    {name:'وشەکانی زانستی خەو|كلمات علم النوم|Words of sleep science',words:['میلاتۆنین|الميلاتونين|Melatonin','قۆناغی REM|مرحلة REM|REM stage','کاتژمێری جەستە|الساعة البيولوجية|Body clock','خەوی قووڵ|النوم العميق|Deep sleep']},
    {name:'ئەفسانەکانی خەو|خرافات عن النوم|Sleep myths',words:['هەمووان ڕێک ٨ کاتژمێریان پێویستە|الكل يحتاج ٨ ساعات بالضبط|Everyone needs exactly 8 hours','کحول خەو باشتر دەکات|الكحول يحسّن النوم|Alcohol improves sleep','بەئاگاهاتنەوەی شەو هەمیشە نەخۆشییە|الاستيقاظ ليلاً مرض دائماً|Waking at night is always illness','بەساڵاچوو پێویستی بە خەو نییە|كبار السن لا يحتاجون النوم|Older people don’t need sleep']}
  ],
  [
    {name:'کێ یارمەتی دەدات؟|من يساعد؟|Who helps?',words:['پزیشکی دەروونی|الطبيب النفسي|Psychiatrist','دەروونناس|الأخصائي النفسي|Psychologist','توێژەری کۆمەڵایەتی|الباحث الاجتماعي|Social worker','پەرستار|الممرض|Nurse']},
    {name:'چارەسەری دەروونی|علاجات نفسية|Psychological treatments',words:['چارەسەری مەعریفی ڕەفتاری|العلاج المعرفي السلوكي|CBT','چارەسەری خێزانی|العلاج الأسري|Family therapy','ڕووبەڕووبوونەوەی پلە بە پلە|التعرّض التدريجي|Graded exposure','چالاککردنی ڕەفتاری|التنشيط السلوكي|Behavioural activation']},
    {name:'پەیامبەرە کیمیاییەکانی مێشک|نواقل كيميائية في الدماغ|Chemical messengers',words:['سیرۆتۆنین|السيروتونين|Serotonin','دۆپامین|الدوبامين|Dopamine','نۆرئەدرینالین|النورأدرينالين|Noradrenaline','گابا (GABA)|غابا (GABA)|GABA']},
    {name:'هەڵەکانی بڕیاردان|أخطاء اتخاذ القرار|Decision errors',words:['لەنگەر (یەکەم ژمارە)|الإرساء (أول رقم)|Anchoring','لایەنگریی پشتڕاستکردنەوە|الانحياز التأكيدي|Confirmation bias','«زۆرم تێدا خەرج کردووە»|«صرفتُ عليه الكثير»|Sunk cost','لایەنگریی ڕزگاربووان|انحياز الناجين|Survivorship bias']}
  ]
];
// 1 easy, 2 medium, 3 hard. Ordered by board, so each day's board changes.
const LEVELS=[1,1,1,1,2,1,3,2,3,2,2,3];
const TRAPS=[
  {
    scene:'نامەت بۆ هاوڕێیەک نارد، بینیی (Seen) و ٥ کاتژمێرە وەڵامی نەداوەتەوە. مێشکت دەڵێت: «دڵنیام لێم تووڕەیە و ئیتر حەزی لە قسەکردن لەگەڵم نییە.»|أرسلت رسالة لصديق، قرأها ولم يرد منذ ٥ ساعات. يقول ذهنك: «بالتأكيد هو غاضب مني ولا يريد التحدث معي.»|You texted a friend. They left it on Seen for 5 hours. Your mind says: “They’re definitely mad at me and don’t want to talk anymore.”',
    opts:['خوێندنەوەی مێشک|قراءة الأفكار|Mind reading','گەورەکردنی کارەسات|التهويل|Catastrophizing','بەراوردکردنی ناڕەوا|المقارنة|Social comparison'],
    ans:0,
    reframes:['لەوانەیە سەرقاڵ بێت یان کاتی نەبێت وەڵامێکی دروست بنووسێت؛ تا نەپرسم هۆکارەکە نازانم.|ربما هو مشغول أو يريد وقتاً للرد بتركيز؛ لا أعرف السبب قبل أن أسأل.|They might be busy or waiting until they can reply properly; I don’t know the reason until I ask.','دەبێت دەستبەجێ نامەیەکی تووڕە بنێرم بۆ ئەوەی بزانێت دڵم شکاوە.|يجب أن أرسل رسالة غاضبة فوراً ليعرف أنني انزعجت.|I should send an angry text right now so they know I’m hurt.'],
    refAns:0,
    why:'بینینی نامە (Seen) تەنها ڕووداوە؛ «لێم تووڕەیە» گریمانەیە. جیاکردنەوەی ڕووداو لە لێکدانەوە نیگەرانی کەم دەکات.|قراءة الرسالة حقيقة، أما «هو غاضب» فافتراض. الفصل بين الحدث والتفسير يهدئ القلق.|“Seen” is the fact; “they’re angry” is a mind-reading guess. Separating fact from story lowers anxiety.',
    topic:'reframe'
  },
  {
    scene:'لە تاقیکردنەوەیەکی پۆلی ١٢ یان زانکۆ نمرەیەکی کەمتر لە چاوەڕوانیت هێنا. مێشکت دەڵێت: «تەواو، هەموو داهاتووم فەوتا و هیچ کات سەرناکەوم.»|حصلت على درجة أقل من المتوقع في امتحان. يقول ذهنك: «انتهى الأمر، ضاع مستقبلي بالكامل ولن أنجح أبداً.»|You scored lower than expected on an exam. Your mind says: “That’s it, my whole future is ruined and I’ll never succeed.”',
    opts:['تاکەپێوەر|التصفية السلبية|Mental filtering','گەورەکردنی کارەسات|التهويل|Catastrophizing','خوێندنەوەی مێشک|قراءة الأفكار|Mind reading'],
    ans:1,
    reframes:['نمرەیەکی ناخۆشە، بەڵام تەنها یەک تاقیکردنەوەیە. دەتوانم بزانم هەڵەکانم چین و بۆ جاری داهاتوو پلان دابنێم.|درجة محبطة، لكنها امتحان واحد فقط. يمكنني مراجعة أخطائي والتخطيط للقادم.|It’s disappointing, but it’s one exam. I can review what I missed and adjust my plan for the next one.','ئەمە دەیسەلمێنێت من زیرەک نیم و پێویست ناکات زیاتر هەوڵ بدەم.|هذا يثبت أنني لست ذكياً ولا فائدة من المحاولة.|This proves I’m not smart and there’s no point trying anymore.'],
    refAns:0,
    why:'مێشکی ترساو لە یەک ئەنجامی ناخۆشەوە باز دەدات بۆ خراپترین سیناریۆی ژیان. هەنگاوی بچووکی واقعی کۆنترۆڵت بۆ دەگەڕێنێتەوە.|الذهن القلق يقفز من نتيجة واحدة إلى أسوأ سيناريو ممكن. التركيز على خطوة عملية واحدة يعيد التوازن.|An anxious brain jumps from one setback to the worst-case future. Focusing on one realistic next step restores agency.',
    topic:'stress'
  },
  {
    scene:'بەڵێنت بە خۆت دا هەموو ڕۆژێک ٣٠ خولەک بخوێنیتەوە، بەڵام دوێنێ ماندوو بوویت و نەتخوێندەوە. ئەمڕۆ دەڵێیت: «ئیتر بەرنامەکەم شکا، سوودی نییە بەردەوام بم.»|قررت القراءة ٣٠ دقيقة يومياً لكنك تعبت أمس وتوقفت. تقول اليوم: «انكسر روتيني، لا فائدة من الاستمرار.»|You planned to study 30 min daily, missed yesterday from exhaustion, and think: “My streak is ruined, so there’s no point continuing.”',
    opts:['بیرکردنەوەی ڕەش و سپی|التفكير بالكل أو لا شيء|All-or-nothing thinking','خۆتاوانبارکردن|لوم الذات|Personalization','خوێندنەوەی مێشک|قراءة الأفكار|Mind reading'],
    ans:0,
    reframes:['لەدەستدانی یەک ڕۆژ بە مانای شکستی هەموو هەوڵەکان نییە. ئەمڕۆ تەنانەت ١٠ خولەکیش بخوێنم، هەر سەرکەوتنە.|تفويت يوم واحد لا يمحو جهدي. حتى ١٠ دقائق اليوم هي استمرار ممتاز.|Missing one day doesn’t erase my effort. Even 10 minutes today keeps momentum alive.','ئەگەر نەتوانم بە تەواوی و بێ هەڵە بیکەم، باشترە وازی لێ بهێنم.|إن لم أستطع الالتزام بشكل مثالي، فالأفضل أن أتوقف.|If I can’t do it perfectly, I shouldn’t bother at all.'],
    refAns:0,
    why:'بیرکردنەوەی ڕەش و سپی «کەمێک» بە «هیچ» دەزانێت. بەردەوامیی نەرم زۆر لە کەماڵگەرایی کاریگەرترە.|التفكير بالكل أو لا شيء يرى «القليل» كأنه «لا شيء». الاستمرارية المرنة أقوى بكثير من المثالية.|All-or-nothing thinking treats “imperfect” as “zero”. Flexible consistency always beats perfectionism.',
    topic:'daily'
  },
  {
    scene:'لە دانیشتنێکی خێزانیدا یان لە ئاهەنگێکدا، چەند کەسێک سەیریان کردیت و پێکەنین. یەکسەر هەست دەکەیت: «دڵنیام بە من پێدەکەنن و شتێکم هەڵەیە.»|في تجمع عائلي نظر إليك شخصان وضحكا. تشعر فوراً: «بالتأكيد يضحكان عليّ وهناك خطب بي.»|At a family gathering, two people glance your way and laugh. You instantly feel: “They’re definitely laughing at me.”',
    opts:['خۆبەسەنتەرزانین / تیشکی سەرنج|الشخصنة وتأثير الأضواء|Personalization / Spotlight','گەورەکردنی کارەسات|التهويل|Catastrophizing','دواخستن|التسويف|Procrastination'],
    ans:0,
    reframes:['خەڵک زۆربەی کات سەرقاڵی قسە و نوکتەی خۆیانن؛ پێکەنینەکەیان هیچ پەیوەندی بە منەوە نییە.|الناس مشغولون بحديثهم ونكاتهم الخاصة؛ ضحكهم غالباً لا علاقة له بي.|People are mostly wrapped up in their own jokes and thoughts; their laugh almost certainly isn’t about me.','دەبێت یەکسەر بڕۆمە ماڵەوە و ئیتر نەچمە هیچ کۆبوونەوەیەک.|يجب أن أغادر فوراً ولا أحضر أي تجمع بعد اليوم.|I should leave immediately and never go to gatherings again.'],
    refAns:0,
    why:'کاریگەریی تیشکی سەرنج (Spotlight Effect) وا دەکات هەست بکەین هەمووان چاویان لەسەر ئێمەیە، لە کاتێکدا خەڵک سەرقاڵی خۆیانن.|تأثير الأضواء يجعلنا نظن أن الجميع يراقبوننا، بينما أغلب الناس منشغلون بأنفسهم.|The Spotlight Effect makes us feel everyone is scrutinizing us, when most people are focused on themselves.',
    topic:'social'
  },
  {
    scene:'سەیری ئینستاگرام دەکەیت و دەبینیت هاوپۆلێکی پێشووت گەشت دەکات و کارێکی نوێی هەیە. دەڵێیت: «هەمووان لە ژیاندا پێشکەوتوون، تەنها من لە شوێنی خۆم ماومەتەوە.»|تتصفح إنستغرام وترى زميلاً يسافر ويعمل بوظيفة جديدة. تقول: «الجميع يتقدمون في الحياة إلا أنا.»|Scrolling Instagram, you see an old classmate traveling with a new job. You think: “Everyone is moving ahead in life except me.”',
    opts:['بەراوردکردنی ناڕەوا|المقارنة غير العادلة|Unfair comparison','خوێندنەوەی مێشک|قراءة الأفكار|Mind reading','بیرکردنەوەی ڕەش و سپی|التفكير بالكل أو لا شيء|All-or-nothing thinking'],
    ans:0,
    reframes:['من پەردەی پشتەوەی ژیانی خۆم بە باشترین وێنە هەڵبژێردراوەکانی خەڵک بەراورد دەکەم. هەر کەس کات و ڕێگای خۆی هەیە.|أنا أقارن كواليس حياتي بأفضل لقطات مختارة للآخرين. لكل إنسان توقيته ومساره.|I’m comparing my behind-the-scenes to someone else’s highlight reel. Everyone has their own timeline.','ئەگەر تا کۆتایی ساڵ وەک ئەو نەبم، واتە ژیانم شکستی هێناوە.|إن لم أصبح مثله هذا العام فحياتي فاشلة.|If I don’t match their life this year, I’ve failed.'],
    refAns:0,
    why:'سۆشیال میدیا تەنها لوتکەی ساتە خۆشەکان پیشان دەدات، نەک نیگەرانی و ماندووبوونەکانی پشت کامێرا.|مواقع التواصل تعرض أبرز اللحظات فقط، لا القلق والتعب خلف الكواليس.|Social media displays highlight reels, never the doubts and struggles behind the scenes.',
    topic:'esteem'
  },
  {
    scene:'هاوڕێیەکت شەو داوای یارمەتیت لێ دەکات، بەڵام تۆ زۆر ماندوویت و بەیانی کارت هەیە. دەترسیت بڵێیت نەخێر: «ئەگەر نەڵێم بەڵێ، واتە کەسێکی خۆپەرست و خراپم.»|يطلب صديقك مساعدة متأخراً وأنت منهك ولديك عمل غداً. تخشى الرفض: «إذا قلت لا فأنا شخص أناني وسيئ.»|A friend asks for a late-night favor when you’re exhausted with work tomorrow. You think: “If I say no, I’m selfish and a bad friend.”',
    opts:['ناونانی توندی خۆت (Labeling)|إطلاق الأحكام القاسية على الذات|Harsh self-labeling','بەراوردکردن|المقارنة|Comparison','پاڵاوتنی خراپەکان|التصفية السلبية|Mental filter'],
    ans:0,
    reframes:['ئاگاداربوون لە وزەی خۆم خۆپەرستی نییە. دەتوانم بە ڕێزەوە بڵێم: ئەمشەو ماندووم، سبەی کاتژمێر ٤ یارمەتیت دەدەم.|الاهتمام بطاقتي ليس أنانية. أستطيع القول بلطف: أنا متعب الليلة، أساعدك غداً الرابعة.|Caring for my energy isn’t selfish. I can kindly say: “I’m worn out tonight — I can help tomorrow at 4.”','دەبێت هەمیشە بەڵێ بڵێم تەنانەت ئەگەر تەندروستیم تێک بچێت.|يجب أن أوافق دائماً حتى لو أرهقت صحتي.|I must always say yes even if it burns me out.'],
    refAns:0,
    why:'دانانی سنووری ڕوون بە ڕێزەوە پەیوەندییەکان تەندروستتر دەکات و ڕێگە لە بێزاریی شاراوە دەگرێت.|وضع حدود واضحة باحترام يحمي العلاقة من التراكم والاستنزاف.|Clear, kind boundaries keep friendships sustainable and prevent quiet resentment.',
    topic:'relations'
  }
  ,{
    scene:'تاقیکردنەوەکە سبەینێیە. کتێبەکە ٣٠٠ لاپەڕەیە و تۆ تەنها یەک ئێوارە خوێندووتە. مێشکت دەڵێت: «ڕەنگە لەم تاقیکردنەوەیەدا نمرەی باش نەهێنم.»|الامتحان غداً، والكتاب ٣٠٠ صفحة، ولم تدرس إلا مساءً واحداً. يقول ذهنك: «قد لا أحصل على درجة جيدة في هذا الامتحان.»|The exam is tomorrow, the book has 300 pages, and you studied for one evening. Your mind says: “I may not do well on this one.”',
    opts:['تەڵە نییە: لەگەڵ ڕاستییەکان دەگونجێت|ليس فخاً: الفكرة تناسب الوقائع|Not a trap: it fits the facts','گەورەکردنی کارەسات|التهويل|Catastrophizing','پێشبینیی خراپ بەبێ بەڵگە|توقّع سيئ بلا دليل|Predicting without evidence'],ans:0,
    reframes:['کەم ئامادەم. ئەمشەو بەشە گرنگەکان دەخوێنم و دەخەوم، جاری داهاتوو زووتر دەست پێ دەکەم.|استعدادي قليل. أراجع الأهم الليلة وأنام، وأبدأ أبكر في المرة القادمة.|I’m underprepared. Tonight I’ll cover the key parts and sleep, and next time I’ll start earlier.','بیرم لێی نابێت. دڵنیام نمرەی تەواو دەهێنم.|لن أفكر في الأمر. أنا متأكد من الدرجة الكاملة.|I won’t think about it. I’m sure I’ll get full marks.','سوودی نییە، سبەی ناچم.|لا فائدة، لن أذهب غداً.|It’s pointless, I won’t go tomorrow.'],refAns:0,
    why:'هەموو بیرێکی ناخۆش تەڵە نییە. وشەی «ڕەنگە» بەکارهاتووە، تەنها باسی یەک تاقیکردنەوە دەکات، و بەڵگەی هەیە. ئەم بیرە پلانی دەوێت، نەک ڕاستکردنەوە.|ليست كل فكرة مزعجة فخاً. فيها كلمة «قد»، وتتحدث عن امتحان واحد، ولها دليل. هذه الفكرة تحتاج إلى خطة لا إلى تصحيح.|Not every unpleasant thought is a trap. It says “may”, it is about one exam, and it has evidence. It needs a plan, not a correction.',topic:'stress'
  },
  {
    scene:'لەبەردەم مینبەر دەستت دەلەرزێت و دڵت خێرا لێ دەدات. مێشکت دەڵێت: «ئەوەندە دەترسم، کەواتە دڵنیام خراپ دەبێت.»|قبل أن تتحدث أمام الناس ترتجف يداك ويسرع قلبك. يقول ذهنك: «أنا خائف جداً، إذن ستسوء الأمور حتماً.»|Before a speech your hands shake and your heart races. Your mind says: “I feel this scared, so it must be going to go wrong.”',
    opts:['هەست وەک بەڵگە|اعتبار الشعور دليلاً|Emotional reasoning','خوێندنەوەی مێشک|قراءة الأفكار|Mind reading','ناونانی توندی خۆت|إطلاق حكم قاسٍ على الذات|Harsh self-labeling'],ans:0,
    reframes:['جەستەم ئامادە دەبێت. ترسان مانای ئەوە نییە کە خراپ دەبێت؛ دەتوانم بە ترسیشەوە قسە بکەم.|جسدي يستعد. الخوف لا يعني أن الأمر سيسوء، وأستطيع أن أتحدث وأنا خائف.|My body is getting ready. Fear doesn’t mean it will go wrong, and I can speak while afraid.','دەبێت پێشتر ترسەکەم بە تەواوی نەمێنێت، ئینجا قسە دەکەم.|يجب أن يختفي الخوف تماماً قبل أن أتحدث.|The fear must disappear completely before I can speak.','من هەرگیز ناترسم و هەمووان سەرسام دەبن.|أنا لا أخاف أبداً وسينبهر الجميع.|I’m never afraid and everyone will be amazed.'],refAns:0,
    why:'هەستەکە ڕاستە، بەڵام بەڵگەی داهاتوو نییە. چاوەڕێکردن تا ترس بە تەواوی نەمێنێت، زۆرجار دەبێتە خۆدوورخستنەوە.|الشعور حقيقي، لكنه ليس دليلاً على المستقبل. وانتظار اختفاء الخوف تماماً يتحول غالباً إلى تجنّب.|The feeling is real, but it is not evidence about the future. Waiting for fear to vanish often turns into avoidance.',topic:'social'
  },
  {
    scene:'دوای کار، منداڵەکان و ماڵ، لەبەر ماندووێتی دانیشتیت. مێشکت دەڵێت: «دایک نابێت ماندوو بێت.»|بعد العمل والأطفال والبيت جلستِ من التعب. يقول ذهنك: «الأم يجب ألا تتعب.»|After work, children and the house, you sit down exhausted. Your mind says: “A mother shouldn’t get tired.”',
    opts:['یاسای توندی «دەبێت/نابێت»|قواعد «يجب» القاسية|Rigid “should” rules','گەورەکردنی کارەسات|التهويل|Catastrophizing','تەڵە نییە: لەگەڵ ڕاستییەکان دەگونجێت|ليس فخاً: الفكرة تناسب الوقائع|Not a trap: it fits the facts'],ans:0,
    reframes:['ماندووبوون ئاساییە. پشوودان بەشێکە لە چاودێریکردنی ماڵەکەم.|التعب طبيعي. الراحة جزء من رعايتي لبيتي.|Being tired is normal. Rest is part of caring for my home.','دەبێت زووتر هەڵسم و زیاتر کار بکەم.|يجب أن أستيقظ أبكر وأعمل أكثر.|I should get up earlier and do more.','من باشترین دایکی جیهانم و هیچ کێشەیەکم نییە.|أنا أفضل أم في العالم ولا مشكلة عندي.|I’m the best mother in the world and have no problems.'],refAns:0,
    why:'«دەبێت» و «نابێت» ماندووێتییەکی ئاسایی دەکەن بە تاوان. بپرسە: ئایا هەمان یاسا بۆ خوشکەکەم دادەنێم؟|«يجب» و«يجب ألا» تحوّل تعباً طبيعياً إلى ذنب. اسألي: هل أضع القاعدة نفسها لأختي؟|“Should” turns ordinary tiredness into guilt. Ask: would I set the same rule for my sister?',topic:'stress'
  },
  {
    scene:'بەڕێوەبەرەکەت وتی: «ڕاپۆرتەکەت زۆر باش بوو.» مێشکت دەڵێت: «تەنها لەبەر دڵی من وای وت. هەر کەسێک دەیتوانی بیکات.»|قال مديرك: «تقريرك ممتاز.» يقول ذهنك: «قالها مجاملة فقط. أي شخص كان سيفعلها.»|Your manager says: “Your report was excellent.” Your mind says: “He was just being nice. Anyone could have done it.”',
    opts:['بچووککردنەوەی شتە باشەکان|التقليل من الإيجابيات|Discounting the positive','بەراوردکردنی ناڕەوا|المقارنة غير العادلة|Unfair comparison','یاسای توندی «دەبێت/نابێت»|قواعد «يجب» القاسية|Rigid “should” rules'],ans:0,
    reframes:['هەوڵم بۆی دابوو و ئەنجامەکەی باش بوو. دەتوانم تەنها بڵێم: سوپاس.|بذلت جهداً والنتيجة جيدة. يكفي أن أقول: شكراً.|I worked on it and it turned out well. I can simply say: thank you.','من باشترین کارمەندم و کەس وەک من نییە.|أنا أفضل موظف ولا أحد مثلي.|I’m the best employee and nobody compares.','جاری داهاتوو دەبێت دوو هێندە باشتر بێت، ئینجا باوەڕ دەکەم.|سأصدّق فقط إذا كان القادم أفضل بمرتين.|I’ll believe it only if the next one is twice as good.'],refAns:0,
    why:'ئەم تەڵەیە هەموو ستایشێک بێبایەخ دەکات، بەڵام هەموو ڕەخنەیەک بە ڕاست دەزانێت. ئەمە پێوەرێکی نادادپەروەرانەیە.|هذا الفخ يلغي كل مديح ويصدّق كل نقد. هذا ميزان غير عادل.|This trap cancels every compliment yet believes every criticism. That is an unfair scale.',topic:'esteem'
  },
  {
    scene:'کۆمپانیایەک وەڵامی نەرێنی دایتەوە. مێشکت دەڵێت: «هەمیشە وایە. هیچ شوێنێک وەرم ناگرێت.»|رفضتك شركة واحدة. يقول ذهنك: «هكذا دائماً. لن يقبلني أي مكان.»|One company turns you down. Your mind says: “It’s always like this. No place will ever take me.”',
    opts:['گشتاندن لە یەک ڕووداوەوە|التعميم من حدث واحد|Overgeneralizing','هەست وەک بەڵگە|اعتبار الشعور دليلاً|Emotional reasoning','بچووککردنەوەی شتە باشەکان|التقليل من الإيجابيات|Discounting the positive'],ans:0,
    reframes:['ئەمە یەک وەڵامە. دەپرسم چیم کەم بوو، سی‌ڤییەکەم چاک دەکەم و بۆ دوو شوێنی تر دەینێرم.|هذا رد واحد. أسأل عمّا نقصني، أحسّن سيرتي وأرسلها إلى مكانين آخرين.|This is one answer. I’ll ask what was missing, improve my CV and send it to two more places.','کێشەکە لە کۆمپانیاکەیە. من هیچم پێویست نییە بیگۆڕم.|المشكلة في الشركة. لا أحتاج إلى تغيير شيء.|The problem is the company. I don’t need to change anything.','چیتر داواکاری پێشکەش ناکەم تا نائومێد نەبم.|لن أقدّم بعد الآن كي لا أُحبط.|I’ll stop applying so I can’t be disappointed.'],refAns:0,
    why:'وشەکانی «هەمیشە»، «هیچ» و «هەرگیز» نیشانەی گشتاندنن. یەک نموونە بەس نییە بۆ یاسایەک.|كلمات «دائماً» و«لا أحد» و«أبداً» علامات على التعميم. مثال واحد لا يصنع قاعدة.|“Always”, “no one” and “never” are signs of overgeneralizing. One example is not enough to make a rule.',topic:'esteem'
  },
  {
    scene:'هاوڕێیەک سێ جار پارەی لێ قەرز کردوویت و هیچ جارێک نەیگەڕاندووەتەوە. ئەمڕۆ دووبارە داوا دەکات. مێشکت دەڵێت: «ئەگەر بیدەمێ، ڕەنگە نەیگەڕێنێتەوە.»|استلف منك صديق ثلاث مرات ولم يُرجع المال قط. يطلب اليوم مجدداً. يقول ذهنك: «إن أعطيته فقد لا يعيده.»|A friend has borrowed money three times and never paid it back. Today he asks again. Your mind says: “If I lend it, I may not get it back.”',
    opts:['تەڵە نییە: لەگەڵ ڕاستییەکان دەگونجێت|ليس فخاً: الفكرة تناسب الوقائع|Not a trap: it fits the facts','گشتاندن لە یەک ڕووداوەوە|التعميم من حدث واحد|Overgeneralizing','خوێندنەوەی مێشک|قراءة الأفكار|Mind reading'],ans:0,
    reframes:['دەتوانم بە ڕێزەوە بڵێم: ئێستا ناتوانم پارە بدەم، بەڵام دەتوانم بە شێوەیەکی تر یارمەتیت بدەم.|أستطيع أن أقول باحترام: لا أستطيع إقراض المال الآن، لكن يمكنني المساعدة بطريقة أخرى.|I can say politely: I can’t lend money now, but I can help in another way.','دەبێت باوەڕم پێی هەبێت و هیچ نەڵێم.|يجب أن أثق به ولا أقول شيئاً.|I must trust him and say nothing.','ئیتر باوەڕ بە هیچ کەسێک ناکەم.|لن أثق بأحد بعد اليوم.|I’ll never trust anyone again.'],refAns:0,
    why:'سێ جار لە سێ جار شێوازێکی ڕوونە. ئەم بیرە باسی ڕەفتارێک دەکات، نەک دڵی کەسەکە. بیری ڕاست سنوورێکی دەوێت.|ثلاث من ثلاث نمط واضح. الفكرة تصف سلوكاً ولا تحكم على نيّته. الفكرة الصحيحة تحتاج إلى حد واضح.|Three out of three is a clear pattern. The thought is about behaviour, not about his intentions. An accurate thought calls for a limit.',topic:'relations'
  },
  {
    scene:'دوای وانەکەت ٢٩ کەس سوپاسیان کردیت و یەک کەس وتی «درێژ بوو». هەموو شەو تەنها بیر لەو قسەیە دەکەیتەوە.|بعد محاضرتك شكرك ٢٩ شخصاً وقال واحد «كانت طويلة». طوال الليل تفكر في هذه الجملة وحدها.|After your talk, 29 people thank you and one says “It was long.” All night you think only about that one sentence.',
    opts:['پاڵاوتن: تەنها بینینی خراپەکان|التصفية: رؤية السلبي فقط|Mental filter','گەورەکردنی کارەسات|التهويل|Catastrophizing','هەست وەک بەڵگە|اعتبار الشعور دليلاً|Emotional reasoning'],ans:0,
    reframes:['زۆربەیان سوودیان بینی، و تێبینییەکەش بەسوودە: جاری داهاتوو دە خولەک کورتتر دەیکەم.|استفاد أغلبهم، والملاحظة مفيدة أيضاً: سأختصر عشر دقائق في المرة القادمة.|Most people found it useful, and the comment helps too: next time I’ll cut ten minutes.','ئەو کەسە هیچ تێناگات. قسەکەی هیچ بایەخی نییە.|ذلك الشخص لا يفهم شيئاً، وكلامه بلا قيمة.|That person understands nothing. His comment is worthless.','وانەکەم شکستی هێنا.|فشلت محاضرتي.|My talk was a failure.'],refAns:0,
    why:'پاڵاوتن ٢٩ دەنگ دەسڕێتەوە و یەک دەنگ گەورە دەکات. بیری هاوسەنگ هەردووکیان دەبینێت: ستایشەکە و تێبینییەکەش.|التصفية تمحو ٢٩ صوتاً وتكبّر صوتاً واحداً. الفكرة المتوازنة ترى الاثنين: المديح والملاحظة.|The filter erases 29 voices and enlarges one. A balanced thought keeps both: the thanks and the comment.',topic:'esteem'
  },
  {
    scene:'لە نانخواردنێکی ماڵەکەتدا دوو میوان لەسەر بابەتێک ناکۆک بوون. مێشکت دەڵێت: «شەوەکەم تێک دا. هەمووی تاوانی منە.»|في عشاء في بيتك اختلف ضيفان حول موضوع. يقول ذهنك: «أفسدتُ السهرة. كل الذنب ذنبي.»|At a dinner in your home, two guests argue about something. Your mind says: “I ruined the evening. It’s all my fault.”',
    opts:['خۆتاوانبارکردن بۆ شتێک کە لە دەستی تۆدا نەبوو|تحميل الذات ما ليس بيدها|Taking all the blame (personalization)','خوێندنەوەی مێشک|قراءة الأفكار|Mind reading','پاڵاوتن: تەنها بینینی خراپەکان|التصفية: رؤية السلبي فقط|Mental filter'],ans:0,
    reframes:['دوو کەسی گەورە خۆیان ناکۆک بوون. من میوانداریم کرد؛ دەتوانم جاری داهاتوو بابەتەکە بگۆڕم.|شخصان بالغان اختلفا بأنفسهما. أنا استضفتهما، ويمكنني تغيير الموضوع في المرة القادمة.|Two adults chose to argue. I hosted them, and next time I can change the subject.','ئیتر هەرگیز کەس بانگ ناکەم.|لن أدعو أحداً بعد اليوم.|I’ll never invite anyone again.','من هیچ کات هیچ هەڵەیەک ناکەم.|أنا لا أخطئ أبداً.|I never do anything wrong.'],refAns:0,
    why:'بپرسە: چەند لەسەدی ئەمە لە دەستی مندا بوو؟ زۆرجار وەڵامەکە لە «هەمووی» زۆر کەمترە.|اسأل: كم بالمئة من هذا كان بيدي؟ غالباً الجواب أقل بكثير من «كله».|Ask: what percentage of this was in my hands? The answer is usually far less than “all of it”.',topic:'relations'
  }
];
const EMOTIONS=[
  {
    prompt:'هەڵەیەکت لە کارێکدا کردووە و دەڵێیت «من خۆم کەسێکی بێبایەخ و خراپم» لەبری «کارێکی هەڵەم کرد و چاکی دەکەمەوە». کام هەستەیە؟|أخطأت في أمر فتقول «أنا شخص سيئ وعديم القيمة» بدلاً من «ارتكبت خطأ وسأصلحه». أي شعور هذا؟|You made a mistake and think “I am a bad, worthless person” instead of “I did something wrong and can fix it.” Which emotion is this?',
    opts:['شەرم (Shame)|الخزي / العار (Shame)|Shame','هەستی تاوان (Guilt)|الشعور بالذنب (Guilt)|Guilt','بێزاری (Boredom)|الملل|Boredom'],
    ans:0,
    why:'هەستی تاوان دەڵێت «کارێکی هەڵەم کرد» و هانت دەدات بۆ چاککردنەوە؛ بەڵام شەرم هێرش دەکاتە سەر خودی بەهای کەسەکە («من خراپم»).|الذنب يركز على الفعل («أخطأت») ويدفع للإصلاح، أما الخزي فيستهدف قيمة الذات («أنا سيئ»).|Guilt focuses on behavior (“I made a mistake”) and motivates repair; shame attacks self-worth (“I am bad”).'
  },
  {
    prompt:'لە ناو کۆمەڵێک خەڵکدا دانیشتوویت، بەڵام هەست دەکەیت هیچ کەسێک بەڕاستی لێت تێناگات. ئەمە کام هەستەیە؟|تجلس وسط الكثير من الناس لكنك تشعر أن لا أحد يفهمك حقاً. ما هذا الشعور؟|You are sitting in a room full of people, yet you feel nobody truly understands you. What is this?',
    opts:['تەنیایی (Loneliness)|الوحدة العاطفية (Loneliness)|Loneliness','تەنهابوونی فیزیکی (Solitude)|الخلوة الإيجابية (Solitude)|Solitude','تووڕەیی|الغضب|Anger'],
    ans:0,
    why:'تەنهابوون بە تەنها (Solitude) دەکرێت ئارامبەخش بێت؛ بەڵام تەنیایی (Loneliness) هەستی کەمیی پەیوەندیی قووڵە تەنانەت لە قەرەباڵغیشدا.|الخلوة قد تكون مريحة ومغذّية، أما الوحدة فهي غياب الشعور بالاتصال العميق حتى وسط الزحام.|Solitude can feel peaceful and restoring; loneliness is feeling disconnected even in a crowd.'
  },
  {
    prompt:'چەند هەفتەیەکە بەبێ پشوو کار و خوێندن دەکەیت. دەتەوێت دەست پێ بکەیت بەڵام جەستە و مێشکت هیچ وزەیەکیان تێدا نەماوە. ئەمە چییە؟|تعمل وتدرس لأسابيع دون راحة. تريد أن تبدأ لكن جسدك وعقلك بلا طاقة تماماً. ما هذا؟|You’ve pushed nonstop for weeks. You want to start, yet your body and brain feel completely empty. What is this?',
    opts:['ماندووێتی دەروونی (Burnout)|الإرهاق والاحتراق النفسي (Burnout)|Burnout','تەمبەڵی (Laziness)|الكسل|Laziness','دڵخۆشی|الفرح|Joy'],
    ans:0,
    why:'تەمبەڵی واتە نەتەوێت هەوڵ بدەیت؛ بەڵام ماندووێتی دەروونی (Burnout) کاتێکە کە هەوڵی زۆرت داوە و پێویستت بە پشوو و دووبارە پڕکردنەوەی وزەیە.|الكسل هو عدم الرغبة في المحاولة، أما الاحتراق النفسي فينتج عن استنزاف طويل ويحتاج راحة حقيقية.|Laziness is not wanting to try; burnout happens after prolonged strain and requires real rest, not self-criticism.'
  },
  {
    prompt:'شتێکی ترسناک هەر ئێستا لەبەردەمتدایە (وەک ئۆتۆمبێلێک کە خێرا دێت) و دڵت خێرا لێ دەدات. جیاوازیی لەگەڵ نیگەرانی (Anxiety) چییە؟|خطر حقيقي أمامك الآن (كسيارة مسرعة) فينبض قلبك بسرعة. أي شعور هذا مقارنة بالقلق؟|An immediate real threat is right in front of you (like a speeding car) and your heart races. Which emotion is this?',
    opts:['ترس (Fear)|الخوف (Fear)|Fear','نیگەرانی (Anxiety)|القلق (Anxiety)|Anxiety','خەم|الحزن|Sadness'],
    ans:0,
    why:'ترس کاردانەوەیە بەرامبەر مەترسییەکی ڕاستەقینەی ئێستا؛ بەڵام نیگەرانی (Anxiety) زیاتر پەیوەندی بە بیرکردنەوە لە ئەگەرەکانی داهاتووەوە هەیە.|الخوف استجابة لخطر حاضر وفعلي، بينما القلق يرتبط غالباً بتوقّع تهديدات محتملة في المستقبل.|Fear responds to a present, immediate danger; anxiety is usually focused on uncertain future “what-ifs”.'
  },
  {
    prompt:'هاوڕێیەکت سەرکەوتنی بەدەست هێنا. تۆ بۆی دڵخۆشیت، بەڵام لە هەمان کاتدا هیواداریت تۆش ڕۆژێک بگەیت بەو ئاستە بێ ئەوەی بتەوێت ئەو لەدەستی بدات. ئەمە چییە؟|نجح صديقك، فتفرح له وتتمنى لنفسك نجاحاً مشابهاً دون أن تتمنى زوال نعمته. ما هذا الشعور؟|A friend achieves something great. You’re happy for them and wish you could reach that too—without wanting them to lose it. What is this?',
    opts:['ئیرەیی ئەرێنی / ئیلهام (Benign envy)|الغبطة والإلهام|Benign envy / Inspiration','ڕق|الكراهية|Resentment','شەرم|الخجل|Shame'],
    ans:0,
    why:'هەستکردن بە خواستێک کاتێک سەرکەوتنی کەسێک دەبینیت، زۆرجار نیشانەی ئەوەیە تۆش بەها و خەونێکی هاوشێوەت هەیە — دەکرێت ببێتە هاندەر!|الشعور بالغبطة يشير غالباً إلى هدف يهمّك أنت أيضاً ويمكن تحويله إلى حافز إيجابي.|Benign envy is a useful compass: it quietly points toward goals and values you care about too.'
  }
  ,{
    prompt:'هاوڕێ نزیکەکەت زۆربەی کاتی لەگەڵ کەسێکی نوێدایە و دەترسیت جێگەی تۆ بگرێتەوە. کام هەستەیە؟|صديقك المقرّب يقضي أغلب وقته مع شخص جديد وتخشى أن يأخذ مكانك. أي شعور هذا؟|Your close friend spends most of their time with someone new, and you fear losing your place. Which feeling is this?',
    opts:['غیرە (Jealousy)|الغيرة (Jealousy)|Jealousy','ئیرەیی (Envy)|الحسد (Envy)|Envy','بێباکی|اللامبالاة|Indifference'],ans:0,
    why:'غیرە واتە ترسان لە لەدەستدانی پەیوەندییەک کە هەتە، و سێ کەس تێیدان. ئیرەیی واتە ویستنی شتێک کە کەسێکی تر هەیەتی.|الغيرة خوف من فقدان علاقة لديك، وفيها ثلاثة أطراف. أما الحسد فهو أن تريد شيئاً يملكه غيرك.|Jealousy is fear of losing a bond you have, and it involves three people. Envy is wanting something another person has.'
  },
  {
    prompt:'لە بازاڕ قاچت هەڵخلیسکا و کەوتیت. چەند کەسێک بینییان. ڕوخسارت سوور بووەوە، بەڵام دوای دە خولەک پێی پێکەنیت. کام هەستەیە؟|انزلقت قدمك في السوق ووقعت أمام الناس. احمرّ وجهك، وبعد عشر دقائق ضحكت. أي شعور هذا؟|You slip and fall in the bazaar in front of people. Your face goes red, and ten minutes later you laugh about it. Which feeling is this?',
    opts:['تەریقبوونەوە (Embarrassment)|الإحراج (Embarrassment)|Embarrassment','شەرم (Shame)|الخزي / العار (Shame)|Shame','هەستی تاوان (Guilt)|الشعور بالذنب (Guilt)|Guilt'],ans:0,
    why:'تەریقبوونەوە لەبەردەم خەڵک ڕوودەدات و زوو تێدەپەڕێت. شەرم قووڵترە و دەڵێت «من خۆم خراپم»، تەنانەت کاتێک بە تەنیا بیت.|الإحراج يحدث أمام الناس ويمر سريعاً. أما الخزي فأعمق ويقول «أنا سيئ» حتى وأنت وحدك.|Embarrassment happens in front of others and passes quickly. Shame goes deeper and says “I am bad”, even when you are alone.'
  },
  {
    prompt:'دوو کارت هەبوو، یەکێکت هەڵبژارد. ئێستا هەموو ڕۆژێک دەڵێیت: «خۆزگە ئەوی ترم هەڵبژاردایە.» کام هەستەیە؟|كان أمامك عملان فاخترت أحدهما. الآن تقول كل يوم: «ليتني اخترت الآخر.» أي شعور هذا؟|You had two job offers and chose one. Now you say every day: “If only I had picked the other.” Which feeling is this?',
    opts:['پەشیمانی (Regret)|الندم (Regret)|Regret','نائومێدی لە ئەنجام (Disappointment)|خيبة الأمل (Disappointment)|Disappointment','غیرە (Jealousy)|الغيرة (Jealousy)|Jealousy'],ans:0,
    why:'پەشیمانی پەیوەندی بە هەڵبژاردنی خۆتەوە هەیە. نائومێدی کاتێکە کە ئەنجامێک وەک چاوەڕوانیت نەبوو، بێ ئەوەی هەڵبژاردنی تۆ بێت.|الندم يتعلق باختيارك أنت. أما خيبة الأمل فحين لا تأتي النتيجة كما توقعت دون أن يكون ذلك اختيارك.|Regret is about your own choice. Disappointment is when things fall short of what you hoped, without it being your choice.'
  },
  {
    prompt:'بۆ خوێندن دەچیتە شارێکی تر. لە هەمان کاتدا دڵخۆشیت و دڵتەنگ. کام ناوە گونجاوە؟|ستسافر للدراسة إلى مدينة أخرى. أنت سعيد وحزين في الوقت نفسه. ما الاسم المناسب؟|You’re leaving to study in another city. You feel happy and sad at the same time. Which name fits?',
    opts:['هەستی تێکەڵ (Mixed feelings)|مشاعر مختلطة (Mixed feelings)|Mixed feelings','دووڕوویی|نفاق|Being fake','بێباکی|اللامبالاة|Indifference'],ans:0,
    why:'دوو هەستی دژ دەتوانن پێکەوە ڕاست بن. پێویست ناکات یەکێکیان هەڵبژێریت یان بشاریتەوە.|يمكن لشعورين متعاكسين أن يكونا صادقين معاً. لا حاجة لاختيار أحدهما أو إخفائه.|Two opposite feelings can both be true. You don’t have to pick one or hide the other.'
  },
  {
    prompt:'چەند مانگێکە هەموو کاری ماڵ دەکەیت و هیچ ناڵێیت. ئەمڕۆ داوایەکی بچووکیان لێ کردیت و یەکسەر سارد بوویتەوە. کام هەستەیە؟|منذ أشهر تقوم بكل أعمال البيت ولا تقول شيئاً. اليوم طُلب منك أمر صغير فشعرت ببرود مفاجئ. أي شعور هذا؟|For months you’ve done all the housework and said nothing. Today a small request makes you go cold. Which feeling is this?',
    opts:['ناڕەزایی کۆبووەوە (Resentment)|استياء متراكم (Resentment)|Resentment','ترس (Fear)|الخوف (Fear)|Fear','شەرم (Shame)|الخزي / العار (Shame)|Shame'],ans:0,
    why:'ناڕەزایی کۆبووەوە زۆرجار تووڕەییەکی نەوتراوە. نیشانەیەکە کە شتێک پێویستی بە وتن یان دابەشکردن هەیە.|الاستياء المتراكم غالباً غضب لم يُقَل. إنه إشارة إلى أن شيئاً يحتاج إلى أن يُقال أو يُقسَّم بعدل.|Resentment is often anger that was never spoken. It signals that something needs to be said or shared more fairly.'
  },
  {
    prompt:'هاوڕێیەکت کارەکەی لەدەست دا. لەگەڵیدا دادەنیشیت، گوێی لێ دەگریت و دەپرسیت چی یارمەتی دەدات. کام هەستە لە پشت ئەمەوەیە؟|فقد صديقك عمله. تجلس معه وتصغي وتسأله ما الذي يساعده. أي شعور وراء ذلك؟|A friend loses their job. You sit with them, listen and ask what would help. Which feeling is behind this?',
    opts:['هاوسۆزی (Compassion)|التعاطف الرحيم (Compassion)|Compassion','بەزەیی لە سەرەوە (Pity)|الشفقة من فوق (Pity)|Pity','هەستی تاوان (Guilt)|الشعور بالذنب (Guilt)|Guilt'],ans:0,
    why:'هاوسۆزی لە تەنیشتەوە دادەنیشێت و دەپرسێت. بەزەیی لە سەرەوە سەیر دەکات و دەڵێت «هەژارە». کەسەکە جیاوازییەکە هەست پێ دەکات.|التعاطف يجلس بجانب الشخص ويسأله. الشفقة تنظر من فوق وتقول «مسكين». والشخص يشعر بالفرق.|Compassion sits beside someone and asks. Pity looks down and says “poor thing”. The other person can feel the difference.'
  },
  {
    prompt:'هەواڵێکی زۆر ناخۆشت بیست. چاوەڕێی گریان بوویت، بەڵام هیچ هەست پێ ناکەیت، وەک ئەوەی شووشەیەک لەنێوانتاندا بێت. ئەمە چییە؟|سمعت خبراً سيئاً جداً. توقعت أن تبكي لكنك لا تشعر بشيء، كأن زجاجاً يفصلك عن العالم. ما هذا؟|You hear very bad news. You expected to cry, yet you feel nothing, as if behind glass. What is this?',
    opts:['سڕبوونی هەست (Numbness)|تخدّر المشاعر (Numbness)|Numbness','بێباکی|اللامبالاة|Not caring','ئارامی|السكينة|Peace'],ans:0,
    why:'لە شۆکدا، هەست دەتوانێت بۆ ماوەیەک بوەستێت. مانای ئەوە نییە کە خەمت نییە. ئەگەر زۆری خایاند یان ژیانت دەوەستێنێت، لەگەڵ پسپۆڕێک قسە بکە.|عند الصدمة قد تتوقف المشاعر فترة. هذا لا يعني أنك لا تهتم. إن طالت أو عطّلت حياتك فتحدث مع مختص.|In shock, feelings can switch off for a while. It doesn’t mean you don’t care. If it lasts or stops your life, talk to a professional.'
  },
  {
    prompt:'دوو مانگە باپیرت کۆچی دوایی کردووە. ڕۆژێک پێدەکەنیت، پاشان بۆنی چایەکەی دێت و دڵت پڕ دەبێت. ئەمە چییە؟|توفي جدك قبل شهرين. تضحك في يوم، ثم تشم رائحة شايه فيمتلئ قلبك. ما هذا؟|Your grandfather died two months ago. One day you laugh, then the smell of his tea fills your heart. What is this?',
    opts:['خەمی لەدەستدان (Grief)|حزن الفقد (Grief)|Grief','لەبیرکردنی ئەو|نسيانه|Forgetting him','پەشیمانی (Regret)|الندم (Regret)|Regret'],ans:0,
    why:'خەمی لەدەستدان وەک شەپۆل دێت و دەڕوات. پێکەنین لەنێوان شەپۆلەکاندا ناپاکی نییە بەرامبەر ئەو.|حزن الفقد يأتي ويذهب كالموج. والضحك بين الموجات ليس خيانة له.|Grief comes and goes in waves. Laughing between the waves is not a betrayal.'
  }
];
window.ArcadeData={BOARDS,LEVELS,TRAPS,EMOTIONS};
})();
