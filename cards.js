// Agaii 5 Daily Swipe Cards — Healthy 60-second daily scroll with 1-tap Story PNG Export
// Deterministic daily rotation by date, hard stop after 5 cards, accessible scroll-snap carousel.
(()=>{
'use strict';
const $=id=>document.getElementById(id),root=document.documentElement;
const LANGS=['ckb','ar','en'];
let i=Math.max(0,LANGS.indexOf(new URLSearchParams(location.search).get('lang')));
const t=s=>s.split('|')[i];
const d=n=>i===2?String(n):String(n).replace(/\d/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]);
const dayNum=(dt=new Date())=>Math.floor(Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate())/864e5);
const homeUrl=()=>['./','ar.html','en.html'][i];
const page=p=>p+'.html?lang='+LANGS[i];

// Rotating curated trilingual card banks (each category rotates independently by day)
const FACTS=[
  {h:'شەپۆلی پانیک تاهەتایی نییە|نوبة الهلع لا تدوم للأبد|A panic surge always peaks',b:'هێرشی پانیک زۆرجار لە نزیکەی ١٠ خولەکدا دەگاتە لووتکە و دواتر دادەبەزێت. ئەگەر یەکەم جارە یان ئازاری سنگت هەیە، سەرەتا پشکنین بکە.|تبلغ نوبة الهلع ذروتها غالباً خلال نحو ١٠ دقائق ثم تهبط. إن كانت أول مرة أو كان لديك ألم في الصدر فافحص أولاً.|A panic attack usually peaks within about 10 minutes, then falls. If it’s your first, or you have chest pain, get checked first.',q:'ترس شەپۆلە، نەک زەریایەکی بێکۆتایی.|الخوف موجة تمرّ وليس بحراً لا ينتهي.|Panic is a wave, not a permanent state.'},
  {h:'کردنی چەند کار پێکەوە سەرنج کەم دەکاتەوە|تعدّد المهام يضعف التركيز|Multitasking costs you focus',b:'مێشک لە یەک کاتدا دوو کاری ئاڵۆز ناکات؛ تەنها خێرا باز دەدات، ئەمەش ماندووبوون و هەڵە زیاد دەکات.|الدماغ لا يؤدي مهمتين معقّدتين معاً بل يقفز بينهما بسرعة، وكل قفزة تكلف وقتاً وتزيد الأخطاء.|With two demanding tasks, your brain switches back and forth. Each switch costs time and adds mistakes.',q:'یەک کار بۆ ١٥ خولەک > پێنج کار پێکەوە.|مهمة واحدة ١٥ دقيقة > خمس مهام معاً.|One focused 15-min block beats five half-done tasks.'},
  {h:'خەوی کەم نیگەرانی زیاد دەکات|قلّة النوم تزيد القلق|Poor sleep makes worry louder',b:'لە توێژینەوەیەکدا، ئەو کەسانەی شەوێکی تەواو نەخەوتبوون، بەشێکی مێشکیان (ئەمیگدالا) بەرامبەر وێنەی ناخۆش زۆر بەهێزتر کاردانەوەی هەبوو.|في دراسة، من لم يناموا ليلة كاملة تفاعل جزء من دماغهم (اللوزة) مع الصور المزعجة بقوة أكبر بكثير.|In one study, people kept awake all night had a much stronger response to upsetting pictures in the amygdala, a part of the brain linked to fear.',q:'پێش ئەوەی ژیانت هەڵسەنگێنیت، بپرسە: ئایا تەنها ماندووم؟|قبل أن تحكم على يومك، اسأل: هل أنا متعب فقط؟|Before judging your life, ask: am I just tired?'},
  {h:'نووسین مێشک سووک دەکات|الكتابة تخفّف ثقل الأفكار|Writing lowers brain load',b:'کاتێک بیرێکی نیگەران لەسەر کاغەز دەنووسیت، مێشکت کەمتر ناچارە بەردەوام بەبیرت بهێنێتەوە.|حين تكتب الفكرة المقلقة على ورق، قد يقل إلحاح دماغك على تكرارها.|Putting a worry on paper can take some of the pressure off your mind to keep repeating it.',q:'مێشکت بۆ بیرکردنەوەیە، نەک بۆ هەڵگرتنی هەموو شتێک.|عقلك للأفكار لا لتخزين كل شيء.|Your mind is for having ideas, not holding them all.'},
  {h:'هەناسەی درێژتر لێدانی دڵ هێواش دەکات|الزفير الأطول يهدّئ نبض القلب|Longer exhales slow your pulse',b:'کاتێک دەرکردنی هەناسە درێژترە لە هەڵکێشانی (بۆ نموونە ٤-٦)، عەسەبی ڤاگۆس هێمنی دەنێرێت بۆ دڵ.|عندما يكون الزفير أطول من الشهيق (مثل ٤-٦)، يرسل العصب الحائر إشارة هدوء فورية للقلب.|Making your exhale longer than your inhale activates the vagus nerve and slows your heart rate.',q:'٤ چرکە هەناسەوەرگرتن، ٦ چرکە هەناسەدانەوە. ئەگەر سەرت سووڕا، بوەستە.|شهيق ٤ ثوانٍ، زفير ٦ ثوانٍ. توقف إن شعرت بدوار.|Breathe in for 4, out for 6. Stop if you feel dizzy.'},
  {h:'دواخستنی کار تەمبەڵی نییە|التسويف ليس كسلاً|Procrastination isn’t laziness',b:'زۆربەی کات دواخستن ڕاکردنە لە هەستی ناخۆش (ترسی شکست یان کەماڵگەرایی)، نەک کەمیی توانا.|غالباً ما يكون التسويف هروباً من التوتر أو الخوف من عدم الكمال، لا نقصاً في القدرة.|Most procrastination is emotion avoidance (fear of failure or perfectionism), not low ability.',q:'کارەکە بچووک بکەرەوە تا تەنها ٢ خولەک بێت.|صغّر الخطوة الأولى حتى تصبح دقيقتين فقط.|Shrink step one until it takes just two minutes.'}
];

const SAYS=[
  {h:'کاتێک دەتەوێت کات بۆ بیرکردنەوە بکڕیت|عندما تحتاج مهلة قبل الرد|When you need time before saying yes',b:'پێویست ناکات یەکسەر بڵێیت بەڵێ یان نەخێر. ڕستەیەکی بەڕێز کاتت پێ دەدات.|لست مضطراً للموافقة أو الرفض فوراً؛ جملة لطيفة تمنحك مساحة.|You never have to answer on the spot. A respectful pause protects your energy.',q:'«با سەیری بەرنامەکەم بکەم، تا ئێوارە وەڵامت دەدەمەوە.»|«دعني أراجع جدولي وسأرد عليك مساءً.»|“Let me check my schedule and get back to you this evening.”'},
  {h:'پێش ئەوەی ئامۆژگاریی هاوڕێیەک بکەیت|قبل أن تقدّم نصيحة لصديق|Before giving advice to a friend',b:'زۆرجار کەسی ماندوو سەرەتا پێویستی بە گوێگرتنە نەک چارەسەری خێرا.|أحياناً يحتاج الشخص المتعب لمن يسمعه قبل أن يسمع الحلول.|A stressed friend often wants to feel heard before brainstorming fixes.',q:'«حەز دەکەیت ئێستا تەنها گوێت لێ بگرم، یان پێکەوە چارەسەر بدۆزینەوە؟»|«هل تحب أن أستمع إليك فقط الآن، أم نفكّر معاً في حل؟»|“Do you want me to just listen right now, or think of solutions together?”'},
  {h:'کاتێک گفتوگۆ گەرم دەبێت|عندما يحتدّ النقاش|When an argument heats up',b:'وەستان بۆ ٢٠ خولەک لاوازی نییە؛ ڕێگری دەکات لە وتنی وشەیەک کە دواتر پەشیمانت بکاتەوە.|التوقّف ٢٠ دقيقة ليس هروباً، بل حماية للعلاقة من كلمات جارحة.|Taking a 20-minute pause protects the relationship from words you’ll regret.',q:'«تۆ بۆ من گرنگیت، با ٢٠ خولەک هێور ببینەوە و دواتر بە ئارامی قسە بکەین.»|«أنت تهمّني، لنأخذ ٢٠ دقيقة للهدوء ثم نكمل بهدوء.»|“You matter to me. Let’s take 20 minutes to cool down and come back calmly.”'},
  {h:'چۆن سوپاسێکی ڕاستەقینە بکەیت|كيف تشكر بعمق|How to say a deeper thank you',b:'وردەکارییەک زیاد بکە: چی کرد و چ سوودێکی بۆ ڕۆژەکەت هەبوو.|أضف تفصيلين: ماذا فعل وكيف سهّل يومك.|Add two specifics: what they did and how it helped your day.',q:'«سوپاس کە شوێنت بۆ گرتم؛ کاتێک درەنگ گەیشتم زۆر ئارام بوومەوە.»|«شكراً لأنك حجزت لي مكاناً؛ وصلت متأخراً وارتحت كثيراً.»|“Thanks for saving me a seat — I arrived late and it took all the stress off.”'},
  {h:'کاتێک خێزان پرسیاری تایبەت دەکەن|عندما تُطرح أسئلة شخصية محرجة|When family asks personal questions',b:'دەتوانیت بە نەرمی و بەبێ تووڕەیی سنوور دابنێیت و بابەتەکە بگۆڕیت.|يمكنك وضع حدٍّ لطيف دون غضب وتغيير الموضوع بابتسامة.|You can hold a warm boundary without fighting and gently steer the topic.',q:'«سوپاس بۆ خەمخۆریتان، هەرکات شتێکی نوێ هەبوو خۆم پێتان دەڵێم.»|«شكراً لاهتمامكم، عندما يكون هناك جديد سأخبركم بنفسي.»|“Thank you for caring — whenever there’s news to share, I’ll let you know.”'}
];

const REFRAMES=[
  {h:'چیرۆکەکە وەک کامێرا ببینە|افصل الحقيقة عمّا تخيّله الذهن|Use the Camera Test',b:'وەڵامنەدانەوەی نامەیەک تەنها واتای «هێشتا وەڵام نەهاتووە»؛ تووڕەییەکە مێشکی نیگەران دایناوە.|تأخر الرد يعني «لم يصل رد بعد» فقط؛ أمّا «هو غاضب» فهي قصة من القلق.|An unanswered text only proves “no reply yet” — “they’re angry” is a story your brain added.',q:'ئەمڕۆ کامێرایەک تەنها چی تۆمار دەکرد؟|ماذا كانت الكاميرا ستسجل فعلاً اليوم؟|What would a video camera actually record today?'},
  {h:'هەڵەیەک تۆ پێناسە ناکات|خطأ واحد لا يعرّف قيمتك|One setback isn’t your identity',b:'لە جیاتی «من شکستم هێنا»، بڵێ «ئەم جارە ڕێگاکە سەری نەگرت و شتێکی لێ فێربووم».|بدلاً من «أنا فاشل»، قل «هذه الطريقة لم تنجح هذه المرة وتعلّمت منها».|Swap “I failed” for “That attempt didn’t work, and I learned what to adjust.”',q:'ئەنجامێکی ناخۆش وانەیەکە، نەک ناونیشانی تۆ.|النتيجة الصعبة درس، وليست هويتك.|A hard outcome is data, not your identity.'},
  {h:'کەماڵگەرایی دوژمنی دەستپێکردنە|المثالية عدوّ البداية|Done beats perfect',b:'نووسینی یەک دێڕی سادە یان خوێندنی ١٠ خولەک زۆر لە چاوەڕوانیی «کاتی تەواو» باشترە.|١٠ دقائق حقيقية اليوم أفضل من خطة مثالية مؤجّلة للغد.|Ten real minutes today always beat a flawless plan postponed until next week.',q:'بە ناتەواوی دەست پێ بکە — دواتر جوانتری بکە.|ابدأ ببساطة وحسّن لاحقاً.|Start rough — you can always refine later.'},
  {h:'بەراوردکردن لەگەڵ سۆشیال میدیا|المقارنة مع وسائل التواصل|Beware the highlight reel',b:'تۆ پشتپەردەی ماندووی خۆت بە باشترین ٣ چرکەی ژیانی خەڵکی تر بەراورد دەکەیت.|أنت تقارن كواليسك المتعبة بأفضل ٣ ثوانٍ من حياة الآخرين.|You’re comparing your unedited behind-the-scenes to someone else’s best 3 seconds.',q:'تەنها بەراوردی دادپەروەرانە: تۆی ئەمڕۆ لەگەڵ تۆی مانگی ڕابردوو.|المقارنة العادلة الوحيدة: أنت اليوم مع أنت الشهر الماضي.|Only fair comparison: you today vs. you last month.'},
  {h:'پشوودان تەمبەڵی نییە|الراحة جزء من الإنجاز|Rest is part of the work',b:'دارتاش کاتێک مشارەکەی تیژ دەکاتەوە کات بەفیڕۆ نادات؛ پشوو مێشکت تیژ دەکاتەوە.|استراحة قصيرة تعيد لذهنك صفاءه وقدرته على الاستمرار.|Sharpening the saw isn’t wasted time — brief rest restores clarity and patience.',q:'پشووێکی ١٠ خولەکی بێ تاوانباری مافی تۆیە.|استراحة ١٠ دقائق بلا ذنب هي حقك.|Ten guilt-free minutes of rest make you stronger.'}
];

const HABITS=[
  {h:'شانت دابەزێنە و چەناگەت شل بکە|أرخِ كتفيك وفكّك الآن|Drop shoulders, unclench jaw',b:'هەر ئێستا هەست بکە شانت چەند بەرزە و شەویلگەت چەند توندە. بە یەک هەناسە هەردووکیان شل بکەرەوە.|لاحظ الآن شدّ كتفيك وفكّك. مع زفير بطيء واحد أرخِهما تماماً.|Notice right now if your shoulders are raised or jaw is clenched. Release both on one slow exhale.',q:'تاقیی بکەرەوە ئێستا — ٥ چرکە بەسە.|جرّبها الآن — ٥ ثوانٍ فقط.|Try it right now — takes 5 seconds.'},
  {h:'یاسای ٢٠-٢٠-٢٠ بۆ چاو و مێشک|قاعدة ٢٠-٢٠-٢٠ للعين والذهن|20-20-20 eye & mind reset',b:'سەیری شتێکی دوور (٦ مەتر) بکە بۆ ٢٠ چرکە. ئەمە فشاری چاو و سەرئێشەی شاشە کەم دەکاتەوە.|انظر إلى نقطة بعيدة ٢٠ ثانية لتخفيف إجهاد الشاشة وتنشيط تركيزك.|Look at something ~6 meters away for 20 seconds to relieve screen tension and mental fog.',q:'چاوت لە شاشە هەڵبگرە بۆ ٢٠ چرکە.|ارفع عينيك عن الشاشة ٢٠ ثانية.|Look away from the screen for 20 seconds.'},
  {h:'یەک پەرداخ ئاو پێش قاوە|كوب ماء قبل القهوة|One glass of water first',b:'تینوێتیی سووک دەتوانێت ماندوویی و کەم‌سەرنجی دروست بکات.|الجفاف الخفيف قد يسبب تعباً وتشتتاً.|Even mild dehydration can leave you tired and less focused.',q:'پێش هەر شتێک، پەرداخێک ئاو بخۆرەوە.|اشرب كوب ماء الآن.|Take a full glass of water right now.'},
  {h:'ناونانی ٣ دەنگی دەوروبەرت|لاحظ ٣ أصوات حولك الآن|Name 3 sounds around you',b:'گوێ بگرە بۆ یەک دەنگی نزیک، یەک دەنگی دوور و دەنگی هەناسەی خۆت — مێشکت دەهێنێتەوە ئێستا.|استمع لصوت قريب وصوت بعيد وصوت تنفّسك لتعود فوراً إلى اللحظة الحاضرة.|Listen for one nearby sound, one distant sound, and your own breath to anchor into the present.',q:'مێشکت لە داهاتووەوە بهێنەرەوە ساتی ئێستا.|أعِد ذهنك من القلق إلى هذه اللحظة.|Pull your attention gently back to right now.'},
  {h:'شوێنێکی دوور بۆ مۆبایل لە شەودا|أبعد الهاتف عن السرير ليلاً|Park your phone across the room',b:'ئەگەر مۆبایلەکەت دوو هەنگاو لە جێگاکەت دوور بێت، کەمتر لە شەودا دەستت بۆی دەچێت و ئاسانتر دەخەویت.|إبعاد الهاتف خطوتين عن السرير يقلل تصفحك ليلاً ويسهّل النوم.|Keeping your phone two steps away from the bed makes late-night scrolling less likely.',q:'ئەمشەو شوێنێکی نوێ بۆ شەحنکردنی مۆبایل هەڵبژێرە.|اختر الليلة مكاناً بعيداً قليلاً لشحن هاتفك.|Tonight, charge your phone two steps away.'}
];

const QUIZZES=[
  {h:'ڕاستە یان هەڵە؟|صح أم خطأ؟|True or False?',b:'«ئەگەر بە زۆر هەوڵ بدەم بیر لە نیگەرانییەک نەکەمەوە، زووتر لە مێشکم دەردەچێت.»|«إذا أجبرت نفسي على عدم التفكير بالقلق فسيختفي أسرع.»|“Forcing yourself NOT to think about a worry makes it disappear faster.”',ans:false,ok:'هەوڵدان بۆ سەرکوتکردنی بیرێک (کاریگەریی ورچی سپی) زۆرتر دەیهێنێتەوە؛ تێبینیکردنی بە هێمنی باشترە.|محاولة قمع الفكرة تزيد حضورها؛ ملاحظتها بهدوء وتركها تمرّ أنجح بكثير.|Suppressing a thought triggers the “white bear effect” and makes it rebound stronger; noticing it calmly works better.'},
  {h:'ڕاستە یان هەڵە؟|صح أم خطأ؟|True or False?',b:'«تەنانەت ١٠ خولەک پیاسەکردن لە ڕۆژدا دەتوانێت مەزاج و سەرنج باشتر بکات.»|«حتى ١٠ دقائق مشي يومياً تحسّن المزاج والتركيز.»|“Even a 10-minute walk can measurably lift mood and attention.”',ans:true,ok:'جووڵەی کورت و بەردەوام دەتوانێت مەزاج، سەرنج و خەو باشتر بکات.|الحركة القصيرة المنتظمة قد تحسن المزاج والتركيز والنوم.|Short, regular walks can help mood, attention and sleep.'},
  {h:'ڕاستە یان هەڵە؟|صح أم خطأ؟|True or False?',b:'«خوێندنەوەی وانە چەند جارێک لەسەریەک باشترین ڕێگایە بۆ لەبەرکردن.»|«إعادة قراءة الدرس عدة مرات هي أقوى طريقة للحفظ.»|“Re-reading your notes many times is the strongest way to remember them.”',ans:false,ok:'خۆتاقیکردنەوەی چالاک (داخستنی کتێب و گێڕانەوە بە وشەی خۆت) زۆر بەهێزترە لە خوێندنەوەی دووبارە.|استرجاع المعلومات من الذاكرة (إغلاق الكتاب واختبار نفسك) أقوى بكثير من إعادة القراءة.|Active recall (closing the book and testing yourself) beats passive re-reading by a wide margin.'},
  {h:'ڕاستە یان هەڵە؟|صح أم خطأ؟|True or False?',b:'«ئەگەر ٢٠ خولەک خەوت لێ نەکەوت، باشترە لە جێگا هەستیت و شتێکی هێمن بکەیت.»|«إذا لم تنم خلال ٢٠ دقيقة، من الأفضل النهوض لفعل شيء هادئ ثم العودة.»|“If you can’t sleep after ~20 minutes, it’s better to get up briefly and do something calm.”',ans:true,ok:'لە CBT-I دا ئەمە ڕێگری دەکات لەوەی مێشک جێگای خەو بە نیگەرانی و بێخەوییەوە ببەستێتەوە.|في علاج الأرق CBT-I يمنع ذلك الدماغ من ربط السرير بالتوتر والأرق.|In CBT for insomnia, stepping out briefly stops your brain from associating your bed with frustration.'}
];

function getTodayDeck(){
  const n=dayNum();
  return [
    {tone:'fact',icon:'🧠',tag:'١ · ڕاستیی دەروونی|١ · حقيقة نفسية|1 · Psychology Fact',...FACTS[n%FACTS.length]},
    {tone:'say',icon:'💬',tag:'٢ · چی بڵێم؟|٢ · ماذا أقول؟|2 · What to Say',...SAYS[(n+1)%SAYS.length]},
    {tone:'reframe',icon:'✨',tag:'٣ · ڕوانگەی نوێ|٣ · نظرة أهدأ|3 · Calm Reframe',...REFRAMES[(n+2)%REFRAMES.length]},
    {tone:'habit',icon:'🌱',tag:'٤ · ڕاهێنانی ٦٠ چرکە|٤ · عادة ٦٠ ثانية|4 · 60-Second Habit',...HABITS[(n+3)%HABITS.length]},
    {tone:'quiz',icon:'🎯',tag:'٥ · تاقیکردنەوەی خێرا|٥ · اختبار سريع|5 · Quick Quiz',...QUIZZES[n%QUIZZES.length]}
  ];
}

/* ---------- 1080x1920 Vertical Story PNG Generator ---------- */
const GRADS={
  fact:['#0f4c5c','#147a77'],
  say:['#2a3d72','#4b5ca8'],
  reframe:['#693c64','#9b5177'],
  habit:['#1d5c48','#2f8c66'],
  quiz:['#7a451c','#ba6a29']
};
function wrapLines(ctx,text,maxW){
  const words=text.split(/\s+/),lines=[];let line='';
  for(const w of words){
    const test=line?line+' '+w:w;
    if(ctx.measureText(test).width>maxW&&line){lines.push(line);line=w}
    else line=test;
  }
  if(line)lines.push(line);
  return lines;
}
async function shareStoryPNG(card,idx){
  const c=document.createElement('canvas');c.width=1080;c.height=1920;
  const ctx=c.getContext('2d');
  const [c1,c2]=GRADS[card.tone]||GRADS.fact;
  const g=ctx.createLinearGradient(0,0,1080,1920);
  g.addColorStop(0,c1);g.addColorStop(1,c2);
  ctx.fillStyle=g;ctx.fillRect(0,0,1080,1920);

  // Soft decorative glow
  const rg=ctx.createRadialGradient(840,340,40,840,340,620);
  rg.addColorStop(0,'rgba(255,223,155,0.22)');rg.addColorStop(1,'rgba(255,223,155,0)');
  ctx.fillStyle=rg;ctx.fillRect(0,0,1080,1920);

  const rtl=i!==2;
  ctx.direction=rtl?'rtl':'ltr';
  ctx.textAlign=rtl?'right':'left';
  const x=rtl?970:110,maxW=860;

  // Tag pill
  ctx.fillStyle='rgba(255,255,255,0.18)';
  ctx.beginPath();ctx.roundRect(110,210,860,82,41);ctx.fill();
  ctx.fillStyle='#ffffff';
  ctx.font='700 36px Agaii,Tahoma,Arial,sans-serif';
  ctx.textAlign='center';
  ctx.fillText(card.icon+'  '+t(card.tag),540,264);

  // Heading
  ctx.textAlign=rtl?'right':'left';
  ctx.fillStyle='#ffffff';
  ctx.font='700 66px Agaii,Tahoma,Arial,sans-serif';
  let y=430;
  for(const ln of wrapLines(ctx,t(card.h),maxW)){ctx.fillText(ln,x,y);y+=92}

  // Body
  y+=36;
  ctx.fillStyle='#eef9fa';
  ctx.font='400 44px Agaii,Tahoma,Arial,sans-serif';
  for(const ln of wrapLines(ctx,t(card.b),maxW)){ctx.fillText(ln,x,y);y+=68}

  // Highlight quote box (cards 1-4)
  if(card.q){
    const qLines=wrapLines(ctx,t(card.q),maxW-70);
    const boxH=qLines.length*64+70;
    y+=44;
    ctx.fillStyle='rgba(0,0,0,0.25)';
    ctx.beginPath();ctx.roundRect(110,y,860,boxH,28);ctx.fill();
    ctx.fillStyle='#ffdf9b';
    ctx.fillRect(rtl?958:110,y+18,12,boxH-36);
    ctx.fillStyle='#ffefd1';
    ctx.font='700 42px Agaii,Tahoma,Arial,sans-serif';
    let qy=y+68;
    for(const ln of qLines){ctx.fillText(ln,rtl?935:145,qy);qy+=64}
  }

  // Footer branding
  ctx.textAlign='center';
  ctx.fillStyle='rgba(255,255,255,0.85)';
  ctx.font='700 38px Agaii,Tahoma,Arial,sans-serif';
  ctx.fillText('ئاگایی · Agaii',540,1745);
  ctx.fillStyle='rgba(255,255,255,0.68)';
  ctx.font='400 28px Tahoma,Arial,sans-serif';
  ctx.fillText('ahmed0sattar.github.io/Agaii',540,1800);

  const blob=await new Promise(res=>c.toBlob(res,'image/png'));
  if(!blob)return;
  const fname='agaii-card-'+(idx+1)+'.png';
  const file=new File([blob],fname,{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){
    try{
      await navigator.share({files:[file],title:'ئاگایی · Agaii',text:t(card.h)});
      toast(t('✓ کارتەکە ئامادەکرا بۆ هاوبەشکردن.|✓ تم تجهيز البطاقة للمشاركة.|✓ Story card shared.'));
      return;
    }catch{}
  }
  const u=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=u;a.download=fname;a.click();
  setTimeout(()=>URL.revokeObjectURL(u),4000);
  toast(t('✓ وێنەی ستۆری (1080×1920) داگیرا — ئامادەیە بۆ Instagram و WhatsApp!|✓ تم تحميل صورة الستوري (1080×1920) جاهزة للمشاركة!|✓ Story PNG (1080×1920) downloaded — ready for Instagram & WhatsApp!'));
}

function toast(msg){
  $('dcToast').textContent=msg;
  try{if(typeof document.ariaNotify==='function')document.ariaNotify(msg)}catch{}
}

/* ---------- Carousel Navigation (MWG Scroll-Snap + scrollend/debounce fallback) ---------- */
let quizPicked=null,currentIdx=0,settledIdx=0,pendingIdx=null,rafId=0,scrollDebounce=0;

function slideMetrics(){
  const track=$('dcTrack'),slides=[...track.children];
  const rect=track.getBoundingClientRect(),center=rect.left+rect.width/2;
  let best=0,bestDist=Infinity;
  slides.forEach((s,idx)=>{
    const r=s.getBoundingClientRect(),dist=Math.abs((r.left+r.width/2)-center);
    if(dist<bestDist){bestDist=dist;best=idx}
  });
  return {track,slides,nearest:best};
}

function syncControls(idx,announce=false){
  const total=$('dcTrack').children.length;
  currentIdx=idx;
  $('dcCounter').textContent=d(idx+1)+' / '+d(total);
  [...$('dcMarkers').children].forEach((b,k)=>{
    if(k===idx)b.setAttribute('aria-current','true');
    else b.removeAttribute('aria-current');
  });
  const prev=$('dcPrev'),next=$('dcNext');
  const prevWasFocused=document.activeElement===prev,nextWasFocused=document.activeElement===next;
  prev.disabled=idx<=0;
  next.disabled=idx>=total-1;
  // Redirect focus cleanly if disabled while focused (per MWG carousel guide)
  if(prev.disabled&&prevWasFocused)next.focus();
  if(next.disabled&&nextWasFocused)prev.focus();
  if(announce&&idx!==settledIdx){
    settledIdx=idx;
    $('dcLive').textContent=t('کارتی |بطاقة |Card ')+d(idx+1)+' '+t('لە|من|of')+' '+d(total);
  }
}

function goToSlide(idx){
  const track=$('dcTrack'),slides=[...track.children];
  if(!slides.length)return;
  const clamped=Math.max(0,Math.min(slides.length-1,idx));
  pendingIdx=clamped;
  syncControls(clamped,false);
  const tr=track.getBoundingClientRect(),sr=slides[clamped].getBoundingClientRect();
  const delta=(sr.left+sr.width/2)-(tr.left+tr.width/2);
  track.scrollBy({left:delta,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
}

function onSettled(){
  pendingIdx=null;
  const {nearest}=slideMetrics();
  syncControls(nearest,true);
}

const trackEl=$('dcTrack');
trackEl.addEventListener('scroll',()=>{
  if(pendingIdx===null&&!rafId){
    rafId=requestAnimationFrame(()=>{
      rafId=0;
      const {nearest}=slideMetrics();
      if(nearest!==currentIdx)syncControls(nearest,false);
    });
  }
  if(!('onscrollend' in window)){
    clearTimeout(scrollDebounce);
    scrollDebounce=setTimeout(onSettled,140);
  }
},{passive:true});
if('onscrollend' in window){
  trackEl.addEventListener('scrollend',onSettled);
}

$('dcPrev').onclick=()=>goToSlide((pendingIdx??currentIdx)-1);
$('dcNext').onclick=()=>goToSlide((pendingIdx??currentIdx)+1);

/* ---------- Render ---------- */
function render(){
  root.lang=LANGS[i];root.dir=i===2?'ltr':'rtl';
  $('home').href=homeUrl();
  document.querySelectorAll('header nav button').forEach((b,j)=>{
    b.setAttribute('aria-pressed',String(j===i));
    b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+LANGS[i]);render()};
  });

  const now=new Date();
  const week='یەکشەممە دووشەممە سێشەممە چوارشەممە پێنجشەممە هەینی شەممە'.split(' ');
  const months='کانوونی دووەم|شوبات|ئازار|نیسان|ئایار|حوزەیران|تەممووز|ئاب|ئەیلوول|تشرینی یەکەم|تشرینی دووەم|کانوونی یەکەم'.split('|');
  $('dcDate').textContent=i
    ?new Intl.DateTimeFormat(i===1?'ar-IQ':'en-GB',{weekday:'long',day:'numeric',month:'long'}).format(now)
    :week[now.getDay()]+'، '+d(now.getDate())+'ی '+months[now.getMonth()];

  $('dcTitle').textContent=t('٥ کارتی ئەمڕۆ|٥ بطاقات لليوم|5 Daily Cards');
  document.title=$('dcTitle').textContent+' · Agaii';
  $('dcSub').textContent=t('٦٠ چرکە بۆ مێشکێکی ڕوون — بەبێ سکرۆڵکردنی بێکۆتایی.|٦٠ ثانية لذهن صافٍ — بلا تمرير لا نهائي.|60 seconds for a clearer mind — with a calm finish, zero doom-scrolling.');

  $('dcPrev').textContent=(i===2?'← ':'→ ')+t('پێشوو|السابق|Previous');
  $('dcNext').textContent=t('دواتر|التالي|Next')+(i===2?' →':' ←');

  const deck=getTodayDeck();
  const total=deck.length+1;
  const track=$('dcTrack'),markers=$('dcMarkers');
  track.replaceChildren();markers.replaceChildren();

  deck.forEach((card,idx)=>{
    const slide=document.createElement('article');
    slide.className='dc-slide';
    slide.dataset.tone=card.tone;
    slide.setAttribute('role','group');
    slide.setAttribute('aria-roledescription','slide');
    slide.setAttribute('aria-label',d(idx+1)+' '+t('لە|من|of')+' '+d(total));

    const top=document.createElement('div');top.className='dc-slide-top';
    top.innerHTML='<span class="dc-tag">'+card.icon+' '+t(card.tag)+'</span><span class="dc-num" dir="ltr">'+d(idx+1)+' / '+d(5)+'</span>';

    const body=document.createElement('div');body.className='dc-body';
    const h2=document.createElement('h2');h2.textContent=t(card.h);
    const p=document.createElement('p');p.textContent=t(card.b);
    body.append(h2,p);

    if(card.q){
      const qEl=document.createElement('div');qEl.className='dc-quote';qEl.textContent=t(card.q);
      body.append(qEl);
    }

    if(card.tone==='quiz'){
      const opts=document.createElement('div');opts.className='dc-quiz-opts';
      const res=document.createElement('div');res.className='dc-quiz-res';res.setAttribute('role','status');
      const showAns=()=>{
        if(quizPicked===null){res.hidden=true;return}
        res.hidden=false;
        const right=quizPicked===card.ans;
        res.textContent=(right?t('✓ ئافەرین! |✓ أحسنت! |✓ Correct! '):t('💡 زانستی نوێ: |💡 الحقيقة: |💡 Actually: '))+t(card.ok);
        [...opts.children].forEach((b,k)=>b.setAttribute('aria-pressed',String((k===0)===quizPicked)));
      };
      [true,false].forEach(val=>{
        const b=document.createElement('button');b.type='button';
        b.textContent=val?t('ڕاستە|صح|True'):t('هەڵەیە|خطأ|False');
        b.setAttribute('aria-pressed',String(quizPicked===val));
        b.onclick=()=>{quizPicked=val;showAns()};
        opts.append(b);
      });
      body.append(opts,res);
      showAns();
    }

    const foot=document.createElement('div');foot.className='dc-card-foot';
    const shareBtn=document.createElement('button');shareBtn.type='button';shareBtn.className='dc-act solid';
    shareBtn.textContent=t('📸 کارتی ستۆری (PNG)|📸 بطاقة ستوري (PNG)|📸 Story PNG');
    shareBtn.onclick=()=>shareStoryPNG(card,idx);

    const copyBtn=document.createElement('button');copyBtn.type='button';copyBtn.className='dc-act';
    copyBtn.textContent=t('📋 کۆپی دەق|📋 نسخ النص|📋 Copy text');
    copyBtn.onclick=async()=>{
      const txt=t(card.h)+'\n\n'+t(card.b)+(card.q?'\n\n'+t(card.q):'')+'\n\n— ئاگایی · Agaii';
      try{await navigator.clipboard.writeText(txt);toast(t('✓ کۆپی کرا بۆ واتساپ یان نامە.|✓ تم النسخ للمشاركة.|✓ Copied to clipboard.'))}catch{}
    };
    foot.append(shareBtn,copyBtn);
    slide.append(top,body,foot);
    track.append(slide);
  });

  // Slide 6: Calm Hard-Stop "Done for Today" card
  const fin=document.createElement('article');
  fin.className='dc-slide';fin.dataset.tone='done';
  fin.setAttribute('role','group');fin.setAttribute('aria-roledescription','slide');
  fin.setAttribute('aria-label',d(total)+' '+t('لە|من|of')+' '+d(total));
  fin.innerHTML=
    '<div class="dc-slide-top"><span class="dc-tag">🌿 '+t('تەواوبوو بۆ ئەمڕۆ|انتهت بطاقات اليوم|Done for today')+'</span><span class="dc-num" dir="ltr">✓ 5 / 5</span></div>'+
    '<div class="dc-body"><h2>'+t('ئەمە هەموو ٥ کارتەکەی ئەمڕۆ بوون.|هذه كل بطاقات اليوم الخمس.|That’s all 5 cards for today.')+'</h2>'+
    '<p>'+t('هیچ سکرۆڵکردنێکی بێکۆتایی نییە. مێشکت شتێکی بەسوودی وەرگرت — بڕۆ چێژ لە ڕۆژەکەت وەربگرە یان هەنگاوێکی بچووک بنێ.|لا تمرير لا نهائي هنا. تعلّمت شيئاً مفيداً في دقيقة — استمتع بيومك أو جرّب خطوة تالية.|No infinite feed here. You took 60 mindful seconds — go live your day, or jump into one next step:')+'</p></div>'+
    '<div class="dc-done-links">'+
      '<a class="dc-act solid" href="'+page('arena')+'#daily">🎮 '+t('چاڵێنجی ڕۆژانەی 3D|تحدي 3D اليومي|Daily 3D Challenge')+'</a>'+
      '<a class="dc-act" href="'+page('daily')+'">🌱 '+t('پێنج خولەکی ئەمڕۆ|٥ دقائق لليوم|5-Min Daily Check-In')+'</a>'+
      '<a class="dc-act" href="'+page('night')+'">🌙 '+t('پەناگەی شەو|ملاذ الليل|Night Sanctuary')+'</a>'+
    '</div>';
  track.append(fin);

  // Build accessible slide markers
  for(let k=0;k<total;k++){
    const m=document.createElement('button');m.type='button';
    m.setAttribute('aria-label',t('بڕۆ بۆ کارتی |انتقل إلى البطاقة |Go to card ')+d(k+1));
    m.innerHTML='<span aria-hidden="true"></span>';
    m.onclick=()=>goToSlide(k);
    markers.append(m);
  }

  syncControls(currentIdx,false);
}

render();
})();
