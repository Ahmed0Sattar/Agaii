(()=>{
'use strict';
const $=id=>document.getElementById(id),root=document.documentElement;
const langs=['ckb','ar','en'],STORE_KEY='agaii.arcade.v1';
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
const t=s=>s.split('|')[i];
const homeUrl=()=>['./','ar.html','en.html'][i];
const todayNum=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)};

try{
  const p=localStorage.getItem('agaii-theme');
  if(p){root.dataset.palette=p;root.classList.toggle('dark',p==='midnight'||p==='dark')}
}catch{}

function loadStore(){
  try{
    const d=JSON.parse(localStorage.getItem(STORE_KEY)||'{}');
    return {
      dailySolved:Array.isArray(d.dailySolved)?d.dailySolved:[],
      cbtBest:Number.isFinite(d.cbtBest)?d.cbtBest:0,
      stroopBest:Number.isFinite(d.stroopBest)?d.stroopBest:0,
      emoBest:Number.isFinite(d.emoBest)?d.emoBest:0,
      daysPlayed:Array.isArray(d.daysPlayed)?d.daysPlayed:[]
    };
  }catch{return {dailySolved:[],cbtBest:0,stroopBest:0,emoBest:0,daysPlayed:[]}}
}
let store=loadStore();
function saveStore(){
  const d=todayNum();
  if(!store.daysPlayed.includes(d))store.daysPlayed.push(d);
  store.daysPlayed=store.daysPlayed.filter(x=>x>d-90);
  store.dailySolved=store.dailySolved.filter(x=>x>d-90);
  try{localStorage.setItem(STORE_KEY,JSON.stringify(store))}catch{}
  renderStats();
}

function shuffle(arr){
  const a=arr.slice();
  for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}
  return a;
}

/* ==================== 1. DAILY MIND CONNECTIONS ==================== */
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
];
const EMOJI_ROW=['🟩','🟨','🟦','🟪'];

/* ==================== 2. CBT THOUGHT TRAP DETECTOR ==================== */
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
    opts:['بەراوردکردنی ناڕەوا|المقارنة غير العادلة|Unfair comparison','تەڵەی خەو|فخ النوم|Sleep trap','پشووی زۆر|الراحة المفرطة|Over-resting'],
    ans:0,
    reframes:['من پەردەی پشتەوەی ژیانی خۆم بە باشترین وێنە هەڵبژێردراوەکانی خەڵک بەراورد دەکەم. هەر کەس کات و ڕێگای خۆی هەیە.|أنا أقارن كواليس حياتي بأفضل لقطات مختارة للآخرين. لكل إنسان توقيته ومساره.|I’m comparing my behind-the-scenes to someone else’s highlight reel. Everyone has their own timeline.','ئەگەر تا کۆتایی ساڵ وەک ئەو نەبم، واتە ژیانم شکستی هێناوە.|إن لم أصبح مثله هذا العام فحياتي فاشلة.|If I don’t match their life this year, I’ve failed.'],
    refAns:0,
    why:'سۆشیال میدیا تەنها لوتکەی ساتە خۆشەکان پیشان دەدات، نەک نیگەرانی و ماندووبوونەکانی پشت کامێرا.|مواقع التواصل تعرض أبرز اللحظات فقط، لا القلق والتعب خلف الكواليس.|Social media displays highlight reels, never the doubts and struggles behind the scenes.',
    topic:'esteem'
  },
  {
    scene:'هاوڕێیەکت شەو داوای یارمەتیت لێ دەکات، بەڵام تۆ زۆر ماندوویت و بەیانی کارت هەیە. دەترسیت بڵێیت نەخێر: «ئەگەر نەڵێم بەڵێ، واتە کەسێکی خۆپەرست و خراپم.»|يطلب صديقك مساعدة متأخراً وأنت منهك ولديك عمل غداً. تخشى الرفض: «إذا قلت لا فأنا شخص أناني وسيئ.»|A friend asks for a late-night favor when you’re exhausted with work tomorrow. You think: “If I say no, I’m selfish and a bad friend.”',
    opts:['ناونانی توندی خۆت (Labeling)|إطلاق الأحكام القاسية على الذات|Harsh self-labeling','گەورەکردنی خۆشی|تضخيم السعادة|Over-optimism','بیرهێنانەوە|الاسترجاع|Recall'],
    ans:0,
    reframes:['ئاگاداربوون لە وزەی خۆم خۆپەرستی نییە. دەتوانم بە ڕێزەوە بڵێم: ئەمشەو ماندووم، سبەی کاتژمێر ٤ یارمەتیت دەدەم.|الاهتمام بطاقتي ليس أنانية. أستطيع القول بلطف: أنا متعب الليلة، أساعدك غداً الرابعة.|Caring for my energy isn’t selfish. I can kindly say: “I’m worn out tonight — I can help tomorrow at 4.”','دەبێت هەمیشە بەڵێ بڵێم تەنانەت ئەگەر تەندروستیم تێک بچێت.|يجب أن أوافق دائماً حتى لو أرهقت صحتي.|I must always say yes even if it burns me out.'],
    refAns:0,
    why:'دانانی سنووری ڕوون بە ڕێزەوە پەیوەندییەکان تەندروستتر دەکات و ڕێگە لە بێزاریی شاراوە دەگرێت.|وضع حدود واضحة باحترام يحمي العلاقة من التراكم والاستنزاف.|Clear, kind boundaries keep friendships sustainable and prevent quiet resentment.',
    topic:'relations'
  }
];

/* ==================== 3. EMOTIONAL NUANCE WHEEL ==================== */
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
];

/* ==================== RENDER SHELL & TABS ==================== */
let activeTab='daily',stroopTimer=null;
const tabDefs=[
  ['daily','پەیوەندیی ئەمڕۆ|روابط اليوم|Daily Puzzle','١٦ وشە · ٤ گرووپ|١٦ كلمة · ٤ مجموعات|16 words · 4 groups'],
  ['traps','تەڵەی بیرکردنەوە|فخاخ التفكير|Thought Traps','یاریی CBT|لعبة CBT|CBT Scenarios'],
  ['stroop','خێرایی سترۆپ|سباق ستروب|Stroop Sprint','٣٠ چرکە سەرنج|٣٠ ثانية تركيز|30s Focus'],
  ['emotions','چەرخی هەستەکان|عجلة المشاعر|Emotion Wheel','وردبینیی هەست|دقة المشاعر|Emotional Nuance']
];

function renderStats(){
  const arn=$('arcArena');if(arn){arn.href='arena.html?lang='+langs[i];arn.querySelector('b').textContent=t('یاریگەی ٣ ڕەهەندیی مێشک (3D)|ألعاب العقل ثلاثية الأبعاد (3D)|3D Mind Games Arena');arn.querySelector('small').textContent=t('هەشت یاری بۆ سەرنج و بیرەوەری، لەگەڵ دۆخی هێمن|ثماني ألعاب للتركيز والذاكرة مع وضع هادئ|Eight focus and memory games, with a calm mode')}
  const gym=$('arcGym');gym.href='gym.html?lang='+langs[i];gym.querySelector('b').textContent=t('ڕاهێنگەی بیرەوەری و سەرنج|تدريب الذاكرة والتركيز|Memory and focus gym');gym.querySelector('small').textContent=t('٨ یاریی زانستی بۆ بیرەوەری و سەرنج|٨ ألعاب علمية للذاكرة والتركيز|8 science-backed memory and focus drills');
  const baz=$('arcBazaar');if(baz){baz.href='bazaar.html?lang='+langs[i];baz.querySelector('b').textContent=t('ڕۆژێک لە قەیسەری · 3D|يوم في القيصرية · 3D|A Day in the Qaysari · 3D');baz.querySelector('small').textContent=t('لیست، کار، ناو و سەرنج لە بازاڕدا|قائمة ومهام وأسماء وتركيز في السوق|Lists, errands, names and focus in a 3D bazaar')}
  const pal=$('arcPalace');pal.href='palace.html?lang='+langs[i];pal.querySelector('b').textContent=t('کۆشکی بیرەوەریی سێ ڕەهەندی|قصر الذاكرة ثلاثي الأبعاد|3D Memory Palace');pal.querySelector('small').textContent=t('١٠ ژوور · ١٠٠ وێستگە · وشە، ژمارە و وانەکانی خۆت|١٠ غرف · ١٠٠ محطة · كلمات وأرقام ودروسك|10 rooms · 100 stations · words, numbers and your lessons');
  const d=todayNum();
  const solvedToday=store.dailySolved.includes(d);
  let streak=0,cur=solvedToday?d:d-1;
  while(store.dailySolved.includes(cur)){streak++;cur--}
  $('arcStats').innerHTML=
    '<span class="arc-pill">🌿 '+t('ڕۆژانی یاری|أيام اللعب|Active days')+': '+store.daysPlayed.length+'</span>'+
    '<span class="arc-pill">🧩 '+t('پەیوەندیی ئەمڕۆ|لغز اليوم|Daily puzzle')+': '+(solvedToday?'✓':'—')+(streak>1?' ('+streak+')':'')+'</span>'+
    (store.stroopBest?'<span class="arc-pill">⚡ '+t('باشترین سترۆپ|أفضل ستروب|Stroop best')+': '+store.stroopBest+'</span>':'');
}

function renderShell(){
  root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
  $('home').href=homeUrl();
  document.querySelectorAll('header nav button').forEach((b,j)=>{
    b.setAttribute('aria-pressed',String(j===i));
    b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]+location.hash);renderShell()};
  });
  $('arcTitle').textContent=t('یاریگەی مێشک|ساحة العقل|Agaii Mind Arcade');
  document.title=$('arcTitle').textContent+' · Agaii';
  $('arcSub').textContent=t(
    'یاریی ڕۆژانە بۆ سەرنج، تێگەیشتن لە بیرکردنەوە و ناسینی هەستەکان — بێ فشار و بە تەواوی لەسەر ئامێرەکەت.|ألعاب يومية للتركيز وفهم التفكير وتمييز المشاعر — بلا ضغط ومحفوظة على جهازك فقط.|Daily games for focus, CBT thought reframing, and emotional clarity — saved privately on your device.'
  );
  $('arcTabs').innerHTML=tabDefs.map(([id,name,sub])=>
    '<button type="button" class="arc-tab" role="tab" data-tab="'+id+'" aria-selected="'+(activeTab===id)+'">'+
      '<span>'+t(name)+'</span><small>'+t(sub)+'</small>'+
    '</button>'
  ).join('');
  $('arcTabs').querySelectorAll('button').forEach(b=>{
    b.onclick=()=>{
      clearInterval(stroopTimer);
      activeTab=b.dataset.tab;
      history.replaceState(null,'','?lang='+langs[i]+'#'+activeTab);
      renderShell();
    };
  });
  $('arcFoot').innerHTML=
    '<a class="arc-btn" href="lab.html?lang='+langs[i]+'">'+t('تاقیگەی دەروونناسی (مێشکی 3D)|مختبر علم النفس (دماغ 3D)|Psychology Lab (3D Brain)')+'</a>'+
    '<a class="arc-btn" href="arena.html?lang='+langs[i]+'">'+t('یاریگەی ٣ ڕەهەندی (3D)|ألعاب ثلاثية الأبعاد (3D)|3D Mind Games Arena')+'</a>'+
    '<a class="arc-btn" href="together.html?lang='+langs[i]+'">'+t('یاری دوو کەسی|لعبة ثنائية|2-Player Game')+'</a>';
  renderStats();
  renderActive();
}

/* ==================== GAME 1: DAILY CONNECTIONS ==================== */
let connState=null;
function initConn(boardIdx){
  const b=BOARDS[boardIdx%BOARDS.length];
  const tiles=[];
  b.forEach((cat,ci)=>cat.words.forEach((w,wi)=>tiles.push({id:ci+'-'+wi,cat:ci,word:w})));
  connState={boardIdx,tiles:shuffle(tiles),selected:[],solved:[],mistakes:4,history:[],msg:''};
}
function renderDaily(){
  const d=todayNum();
  if(!connState)initConn(d%BOARDS.length);
  const b=BOARDS[connState.boardIdx%BOARDS.length];
  const finished=connState.solved.length===4||connState.mistakes===0;
  const stage=$('arcStage');

  let html='<div class="arc-head"><h2>🧩 '+t('پەیوەندییەکانی ئەمڕۆ|روابط اليوم|Daily Mind Connections')+' · #'+(connState.boardIdx+1)+'</h2>'+
    '<button type="button" class="arc-btn" id="connNextBoard">'+t('تەختەیەکی تر تاقی بکەرەوە|جرّب لوحة أخرى|Try another board')+'</button></div>'+
    '<p class="arc-muted">'+t('چوار وشەی پەیوەندیدار هەڵبژێرە و پشکنین بکە بۆ دۆزینەوەی هەر ٤ گرووپەکە.|اختر ٤ كلمات مرتبطة ببعضها واضغط «تحقق» لاكتشاف المجموعات الأربع.|Select 4 related words and tap Check to uncover all 4 hidden groups.')+'</p>'+
    '<div class="conn-solved">';

  connState.solved.forEach(ci=>{
    const cat=b[ci];
    html+='<div class="conn-banner conn-c'+ci+'"><b>'+t(cat.name)+'</b><span>'+cat.words.map(t).join(' · ')+'</span></div>';
  });
  html+='</div>';

  if(!finished){
    const remaining=connState.tiles.filter(x=>!connState.solved.includes(x.cat));
    html+='<div class="conn-grid" id="connGrid">'+remaining.map(x=>
      '<button type="button" class="conn-tile" data-id="'+x.id+'" aria-pressed="'+connState.selected.includes(x.id)+'">'+t(x.word)+'</button>'
    ).join('')+'</div>';
    html+='<div class="conn-lives">'+t('هەوڵی ماوە|المحاولات المتبقية|Mistakes remaining')+': '+
      [0,1,2,3].map(k=>'<span class="conn-dot'+(k>=connState.mistakes?' lost':'')+'"></span>').join('')+'</div>';
    html+='<div class="arc-row">'+
      '<button type="button" class="arc-btn go" id="connCheck" '+(connState.selected.length!==4?'disabled':'')+'>'+t('پشکنین|تحقق|Check')+' ('+connState.selected.length+'/4)</button>'+
      '<button type="button" class="arc-btn" id="connShuf">'+t('تێکەڵکردن|خلط|Shuffle')+'</button>'+
      '<button type="button" class="arc-btn" id="connClear" '+(connState.selected.length===0?'disabled':'')+'>'+t('پاککردنەوە|إلغاء التحديد|Clear')+'</button>'+
    '</div>';
  }else{
    if(connState.mistakes===0){
      // Reveal remaining categories gently
      [0,1,2,3].filter(ci=>!connState.solved.includes(ci)).forEach(ci=>{
        const cat=b[ci];
        html+='<div class="conn-banner conn-c'+ci+'" style="margin-bottom:9px;opacity:.88"><b>'+t(cat.name)+'</b><span>'+cat.words.map(t).join(' · ')+'</span></div>';
      });
    }
    const shareGrid=connState.history.map(row=>row.map(c=>EMOJI_ROW[c]).join('')).join('\n');
    const shareText='Agaii Mind Connections #'+(connState.boardIdx+1)+'\n'+shareGrid+'\nhttps://ahmed0sattar.github.io/Agaii/arcade.html?lang='+langs[i];
    html+='<div class="arc-share-box">'+shareGrid+'</div>'+
      '<div class="arc-row">'+
        '<button type="button" class="arc-btn go" id="connShare">'+t('کۆپیکردنی ئەنجام بۆ هاوبەشکردن|نسخ النتيجة للمشاركة|Copy emoji result')+'</button>'+
        '<button type="button" class="arc-btn" id="connReplay">'+t('تەختەی داهاتوو|اللوحة التالية|Next board')+'</button>'+
      '</div>';
    stage.dataset.share=shareText;
  }
  html+='<div class="arc-msg" id="connMsg" role="status">'+connState.msg+'</div>';
  stage.innerHTML=html;

  stage.querySelector('#connNextBoard').onclick=()=>{initConn((connState.boardIdx+1)%BOARDS.length);renderDaily()};
  if(!finished){
    stage.querySelectorAll('.conn-tile').forEach(btn=>{
      btn.onclick=()=>{
        const id=btn.dataset.id;
        if(connState.selected.includes(id))connState.selected=connState.selected.filter(x=>x!==id);
        else if(connState.selected.length<4)connState.selected.push(id);
        connState.msg='';
        renderDaily();
      };
    });
    stage.querySelector('#connShuf').onclick=()=>{connState.tiles=shuffle(connState.tiles);renderDaily()};
    stage.querySelector('#connClear').onclick=()=>{connState.selected=[];connState.msg='';renderDaily()};
    stage.querySelector('#connCheck').onclick=()=>{
      const chosen=connState.selected.map(id=>connState.tiles.find(x=>x.id===id));
      const cats=chosen.map(x=>x.cat);
      connState.history.push(cats);
      const counts={};cats.forEach(c=>counts[c]=(counts[c]||0)+1);
      const maxCount=Math.max(...Object.values(counts));
      if(maxCount===4){
        connState.solved.push(cats[0]);
        connState.selected=[];
        connState.msg=connState.solved.length===4
          ? t('ئافەرین! هەر چوار گرووپەکەت دۆزییەوە! 🎉|أحسنت! وجدت المجموعات الأربع كلها! 🎉|Awesome! You solved all 4 groups! 🎉')
          : t('دروستە! گرووپێک دۆزرایەوە.|صحيح! تم كشف مجموعة.|Spot on! Group found.');
        if(connState.solved.length===4){
          if(!store.dailySolved.includes(todayNum()))store.dailySolved.push(todayNum());
          saveStore();
        }
        renderDaily();
      }else{
        connState.mistakes--;
        connState.msg=connState.mistakes===0
          ? t('هەوڵەکان تەواو بوون — وەڵامە دروستەکان ببینە و سبەی دووبارە تاقی بکەرەوە.|انتهت المحاولات — شاهد الإجابات وجرّب لوحة أخرى.|Out of tries — here are the groups. Try another board!')
          : maxCount===3
            ? t('زۆر نزیک بوویت! تەنها یەک وشە جیاواز بوو.|قريب جداً! كلمة واحدة فقط كانت مختلفة.|So close — one word away!')
            : t('ئەم چوار وشەیە لە هەمان گرووپ نین. دووبارە بیر بکەرەوە.|هذه الكلمات ليست من نفس المجموعة.|Not quite the same group. Try again.');
        renderDaily();
        const g=$('connGrid');if(g)g.classList.add('shake');
      }
    };
  }else{
    stage.querySelector('#connShare').onclick=async()=>{
      try{await navigator.clipboard.writeText(stage.dataset.share);$('connMsg').textContent=t('ئەنجام کۆپی کرا! دەتوانیت لە واتساپ یان ئینستاگرام بینێریت.|تم النسخ! يمكنك مشاركته الآن.|Result copied! Ready to share.')}
      catch{$('connMsg').textContent=t('دەتوانیت وێنەی شاشە بگریت بۆ هاوبەشکردن.|يمكنك أخذ لقطة شاشة للمشاركة.|Take a screenshot to share.')}
    };
    stage.querySelector('#connReplay').onclick=()=>{initConn((connState.boardIdx+1)%BOARDS.length);renderDaily()};
  }
}

/* ==================== GAME 2: CBT THOUGHT TRAP DETECTOR ==================== */
let cbt={idx:0,phase:0,score:0,combo:0,picked:null,refPicked:null};
function renderTraps(){
  const stage=$('arcStage');
  if(cbt.idx>=TRAPS.length){
    if(cbt.score>store.cbtBest){store.cbtBest=cbt.score;saveStore()}
    else saveStore();
    stage.innerHTML=
      '<h2>🧠 '+t('تەڵەی بیرکردنەوە · ئەنجام|فخاخ التفكير · النتيجة|Thought Traps · Complete')+'</h2>'+
      '<p class="arc-muted">'+t('خاڵەکەت|نتيجتك|Your score')+': <b>'+cbt.score+' / '+(TRAPS.length*2)+'</b> · '+t('باشترین ئەنجام|أفضل نتيجة|Personal best')+': <b>'+store.cbtBest+'</b></p>'+
      '<p class="cbt-explain">'+t('هەر جارێک ناوێک لە تەڵەیەکی بیرکردنەوە دەنێیت، مێشکت فێر دەبێت کەمتر باوەڕ بە ترسە خێراکان بکات.|في كل مرة تسمّي فيها فخاً فكرياً، يتعلّم دماغك ألا يصدّق الأفكار المقلقة فوراً.|Every time you name a thought trap, your brain learns to pause before believing anxious thoughts.')+'</p>'+
      '<div class="arc-row"><button type="button" class="arc-btn go" id="cbtAgain">'+t('دووبارە یاری بکە|العب مجدداً|Play again')+'</button></div>';
    stage.querySelector('#cbtAgain').onclick=()=>{cbt={idx:0,phase:0,score:0,combo:0,picked:null,refPicked:null};renderTraps()};
    return;
  }
  const item=TRAPS[cbt.idx];
  const stepLabel=cbt.phase===0
    ? t('هەنگاوی ١: کام تەڵەی بیرکردنەوەیە؟|الخطوة ١: ما هو فخ التفكير هنا؟|Step 1: Spot the thought trap')
    : t('هەنگاوی ٢: کام بیرکردنەوەیەکی واقعی و تەندروستترە؟|الخطوة ٢: ما الفكرة الأكثر واقعية وتوازناً؟|Step 2: Choose the healthiest reframe');
  stage.innerHTML=
    '<div class="arc-head"><h2>🧠 '+t('تەڵەی بیرکردنەوە|فخاخ التفكير|Thought Trap Detector')+'</h2>'+
    '<span class="arc-pill">'+(cbt.idx+1)+' / '+TRAPS.length+' · '+t('خاڵ|نقاط|Score')+': '+cbt.score+'</span></div>'+
    '<div class="cbt-card"><small>'+stepLabel+'</small><p class="cbt-quote">'+t(item.scene)+'</p></div>'+
    '<div class="cbt-opts" id="cbtOpts"></div>'+
    '<div id="cbtAfter"></div>';

  const optsBox=stage.querySelector('#cbtOpts');
  if(cbt.phase===0){
    item.opts.forEach((opt,k)=>{
      const b=document.createElement('button');b.type='button';b.className='cbt-opt';b.textContent=t(opt);
      if(cbt.picked!==null){
        b.disabled=true;
        if(k===item.ans)b.classList.add('ok');
        else if(k===cbt.picked)b.classList.add('no');
      }
      b.onclick=()=>{
        cbt.picked=k;
        if(k===item.ans){cbt.score++;cbt.combo++}else cbt.combo=0;
        renderTraps();
      };
      optsBox.append(b);
    });
    if(cbt.picked!==null){
      stage.querySelector('#cbtAfter').innerHTML=
        '<div class="cbt-explain"><b>'+(cbt.picked===item.ans?t('دروستە!|صحيح!|Spot on!'):t('تەڵەکە: |الفخ الصحيح: |Trap: ')+t(item.opts[item.ans]))+'</b> — '+t(item.why)+'</div>'+
        '<div class="arc-row"><button type="button" class="arc-btn go" id="cbtStep2">'+t('هەنگاوی ٢: گۆڕینی بیر ←|الخطوة ٢: إعادة الصياغة ←|Step 2: Reframe it →')+'</button></div>';
      stage.querySelector('#cbtStep2').onclick=()=>{cbt.phase=1;renderTraps()};
    }
  }else{
    item.reframes.forEach((rf,k)=>{
      const b=document.createElement('button');b.type='button';b.className='cbt-opt';b.textContent=t(rf);
      if(cbt.refPicked!==null){
        b.disabled=true;
        if(k===item.refAns)b.classList.add('ok');
        else if(k===cbt.refPicked)b.classList.add('no');
      }
      b.onclick=()=>{
        cbt.refPicked=k;
        if(k===item.refAns)cbt.score++;
        renderTraps();
      };
      optsBox.append(b);
    });
    if(cbt.refPicked!==null){
      stage.querySelector('#cbtAfter').innerHTML=
        '<div class="arc-row">'+
          '<button type="button" class="arc-btn go" id="cbtNext">'+(cbt.idx+1<TRAPS.length?t('چیرۆکی دواتر|الموقف التالي|Next scenario'):t('بینینی ئەنجام|عرض النتيجة|See score'))+'</button>'+
          '<a class="arc-btn" href="'+langs[i]+'-'+item.topic+'.html">'+t('بابەتی پەیوەندیدار بخوێنەوە|اقرأ الموضوع المرتبط|Read related topic')+'</a>'+
        '</div>';
      stage.querySelector('#cbtNext').onclick=()=>{cbt.idx++;cbt.phase=0;cbt.picked=null;cbt.refPicked=null;renderTraps()};
    }
  }
}

/* ==================== GAME 3: STROOP 30s SPRINT ==================== */
const COLORS=[
  ['شین|أزرق|Blue','#1658b5'],
  ['سوور|أحمر|Red','#c72a34'],
  ['سەوز|أخضر|Green','#00834d'],
  ['مۆر|بنفسجي|Purple','#8b36b2']
];
let str={running:false,left:30,score:0,total:0,combo:0,times:[],target:0,word:1,shownAt:0};
function nextStroop(){
  str.target=Math.floor(Math.random()*4);
  const others=[0,1,2,3].filter(x=>x!==str.target);
  str.word=Math.random()<.2?str.target:others[Math.floor(Math.random()*others.length)];
  str.shownAt=performance.now();
}
function renderStroop(){
  const stage=$('arcStage');
  if(!str.running&&str.total===0){
    stage.innerHTML=
      '<h2>⚡ '+t('خێرایی سترۆپ (٣٠ چرکە)|سباق ستروب (٣٠ ثانية)|Stroop 30-Second Sprint')+'</h2>'+
      '<p class="arc-muted">'+t('ڕەنگی نووسینەکە هەڵبژێرە، نەک مانای وشەکە! چەند وەڵامی دروست لە ٣٠ چرکەدا دەدەیتەوە؟|اختر لون الكتابة لا معنى الكلمة! كم إجابة صحيحة تحقق في ٣٠ ثانية؟|Tap the INK COLOR — not the word meaning! How many can you get in 30 seconds?')+'</p>'+
      (store.stroopBest?'<p class="arc-pill" style="margin-bottom:14px">🏆 '+t('باشترین ئەنجامت|أفضل نتيجة لك|Your personal best')+': '+store.stroopBest+'</p>':'')+
      '<div class="arc-row"><button type="button" class="arc-btn go" id="strGo">'+t('دەستپێکردن (٣٠ چرکە)|ابدأ السباق (٣٠ ثانية)|Start 30s Sprint')+'</button></div>';
    stage.querySelector('#strGo').onclick=()=>{
      str={running:true,left:30,score:0,total:0,combo:0,times:[],target:0,word:1,shownAt:0};
      nextStroop();renderStroop();
      clearInterval(stroopTimer);
      stroopTimer=setInterval(()=>{
        str.left--;
        const tEl=$('strTime');
        if(tEl)tEl.textContent=str.left+'s';
        if(str.left<=0){
          clearInterval(stroopTimer);str.running=false;
          if(str.score>store.stroopBest)store.stroopBest=str.score;
          saveStore();renderStroop();
        }
      },1000);
    };
    return;
  }
  if(!str.running){
    const acc=str.total?Math.round(str.score/str.total*100):0;
    const avg=str.times.length?Math.round(str.times.reduce((a,b)=>a+b,0)/str.times.length):0;
    stage.innerHTML=
      '<h2>⚡ '+t('کات تەواو بوو!|انتهى الوقت!|Time’s up!')+'</h2>'+
      '<div class="str-hud">'+
        '<span>'+t('دروست|صحيح|Correct')+': '+str.score+'</span>'+
        '<span>'+t('وردی|الدقة|Accuracy')+': '+acc+'%</span>'+
        '<span>'+t('تێکڕای خێرایی|متوسط السرعة|Avg speed')+': '+avg+' ms</span>'+
        '<span>🏆 '+t('باشترین|الأفضل|Best')+': '+store.stroopBest+'</span>'+
      '</div>'+
      '<div class="arc-row"><button type="button" class="arc-btn go" id="strAgain">'+t('دووبارە تاقی بکەرەوە|العب مجدداً|Play again')+'</button></div>';
    stage.querySelector('#strAgain').onclick=()=>{str.total=0;renderStroop()};
    return;
  }
  stage.innerHTML=
    '<div class="str-hud">'+
      '<span>⏱ <b id="strTime" dir="ltr">'+str.left+'s</b></span>'+
      '<span>✓ '+str.score+'</span>'+
      '<span>🔥 '+t('زنجیرە|سلسلة|Combo')+': '+str.combo+'</span>'+
    '</div>'+
    '<div class="str-word" style="color:'+COLORS[str.target][1]+'">'+t(COLORS[str.word][0])+'</div>'+
    '<div class="str-btns">'+COLORS.map(([name,hex],k)=>
      '<button type="button" class="str-choice" data-k="'+k+'"><span class="str-dot" style="background:'+hex+'"></span>'+t(name)+'</button>'
    ).join('')+'</div>';
  stage.querySelectorAll('.str-choice').forEach(b=>{
    b.onclick=()=>{
      const k=Number(b.dataset.k);
      str.total++;
      if(k===str.target){str.score++;str.combo++;str.times.push(performance.now()-str.shownAt)}
      else str.combo=0;
      nextStroop();renderStroop();
    };
  });
}

/* ==================== GAME 4: EMOTIONAL NUANCE WHEEL ==================== */
let emo={idx:0,score:0,picked:null};
function renderEmotions(){
  const stage=$('arcStage');
  if(emo.idx>=EMOTIONS.length){
    if(emo.score>store.emoBest)store.emoBest=emo.score;
    saveStore();
    stage.innerHTML=
      '<h2>🎨 '+t('چەرخی هەستەکان · تەواو|عجلة المشاعر · مكتمل|Emotion Wheel · Complete')+'</h2>'+
      '<p class="arc-muted">'+t('خاڵەکەت|نتيجتك|Score')+': <b>'+emo.score+' / '+EMOTIONS.length+'</b> · '+t('باشترین|الأفضل|Best')+': <b>'+store.emoBest+'</b></p>'+
      '<p class="cbt-explain">'+t('هەندێک توێژینەوە پەیوەندییەک دەبینن لەنێوان ناونانی وردی هەست و باشتر مامەڵەکردن لەگەڵیدا. مانای ئەوە نییە بۆ هەموو کەسێک کار دەکات.|تربط بعض الدراسات بين تسمية المشاعر بدقة والتعامل معها بشكل أفضل. لا يعني ذلك أنها تنفع كل شخص.|Some studies link naming feelings precisely (“emotional granularity”) with handling them better. That doesn’t mean it helps everyone.')+'</p>'+
      '<div class="arc-row"><button type="button" class="arc-btn go" id="emoAgain">'+t('دووبارە یاری بکە|العب مجدداً|Play again')+'</button></div>';
    stage.querySelector('#emoAgain').onclick=()=>{emo={idx:0,score:0,picked:null};renderEmotions()};
    return;
  }
  const q=EMOTIONS[emo.idx];
  stage.innerHTML=
    '<div class="arc-head"><h2>🎨 '+t('چەرخی هەستەکان|عجلة المشاعر|Emotional Nuance Wheel')+'</h2>'+
    '<span class="arc-pill">'+(emo.idx+1)+' / '+EMOTIONS.length+'</span></div>'+
    '<div class="cbt-card"><p class="cbt-quote">'+t(q.prompt)+'</p></div>'+
    '<div class="cbt-opts" id="emoOpts"></div>'+
    '<div id="emoAfter"></div>';
  const box=stage.querySelector('#emoOpts');
  q.opts.forEach((opt,k)=>{
    const b=document.createElement('button');b.type='button';b.className='cbt-opt';b.textContent=t(opt);
    if(emo.picked!==null){
      b.disabled=true;
      if(k===q.ans)b.classList.add('ok');
      else if(k===emo.picked)b.classList.add('no');
    }
    b.onclick=()=>{emo.picked=k;if(k===q.ans)emo.score++;renderEmotions()};
    box.append(b);
  });
  if(emo.picked!==null){
    stage.querySelector('#emoAfter').innerHTML=
      '<div class="cbt-explain">'+t(q.why)+'</div>'+
      '<div class="arc-row"><button type="button" class="arc-btn go" id="emoNext">'+(emo.idx+1<EMOTIONS.length?t('پرسیاری دواتر|السؤال التالي|Next'):t('ئەنجام|النتيجة|Finish'))+'</button></div>';
    stage.querySelector('#emoNext').onclick=()=>{emo.idx++;emo.picked=null;renderEmotions()};
  }
}

function renderActive(){
  if(activeTab==='daily')renderDaily();
  else if(activeTab==='traps')renderTraps();
  else if(activeTab==='stroop')renderStroop();
  else renderEmotions();
}

const h=location.hash.slice(1);
if(['daily','traps','stroop','emotions'].includes(h))activeTab=h;
window.addEventListener('pagehide',()=>clearInterval(stroopTimer));
renderShell();
})();
