// Shows one part of the home page at a time. Without JavaScript the whole page stays readable.
(()=>{
'use strict';
const root=document.documentElement,i=['ckb','ar','en'].indexOf(root.lang),t=s=>s.split('|')[i],q=s=>document.querySelector(s);
const wrap=q('#topics')?.parentElement;
if(i<0||!wrap){root.classList.remove('simple');return}
const lang=root.lang,arrow=i===2?'→':'←',helpId=i?'support':'help';
const make=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;return e};

const chat=make('a','chat37',t('چاتی ئاگایی|دردشة ئاگایی|Agaii Chat'));
chat.href='chat.html?lang='+lang;
q('.find31')?.after(chat);

/* Way back to the four choices */
const back=make('a','back32','<span aria-hidden="true">'+(i===2?'←':'→')+'</span> '+t('سەرەکی|الرئيسية|Home'));back.href='#top';
wrap.before(back);

/* Help: the urgent things come first */
const now=make('section','now32');now.id='now32';now.setAttribute('aria-labelledby','nowTitle');
now.innerHTML='<h2 id="nowTitle">'+t('ئێستا یارمەتیم دەوێت|أحتاج مساعدة الآن|I need help now')+'</h2>'+
 '<p>'+t('ئەگەر ژیانت یان ژیانی کەسێکی تر لە مەترسیدایە، ئێستا پەیوەندی بکە و بە تەنها مەمێنەوە.|إذا كانت حياتك أو حياة شخص آخر في خطر، فاتصل الآن ولا تبقَ وحدك.|If your life or someone else’s is in danger, call now and don’t stay alone.')+'</p>'+
 '<div class="calls32">'+[['122','فریاکەوتن (کوردستان)|الإسعاف (كوردستان)|Ambulance (Kurdistan)'],['911','عێراق، دەرەوەی کوردستان|العراق خارج كوردستان|Iraq outside Kurdistan'],['104','پۆلیس (کوردستان)|الشرطة (كوردستان)|Police (Kurdistan)'],['119','پاراستنی خێزان (کوردستان)|حماية الأسرة (كوردستان)|Family helpline (Kurdistan)']]
 .map(([n,s])=>'<a href="tel:'+n+'"><b dir="ltr">'+n+'</b><span>'+t(s)+'</span></a>').join('')+'</div>'+
 '<div class="next32"><button type="button" id="calm32">'+t('ئارامم بکەرەوە|ساعدني على الهدوء|Help me calm down')+'</button>'+
 '<a href="now.html?lang='+lang+'">'+t('ئێستا چی بکەم؟|ماذا أفعل الآن؟|What can I do now?')+'</a>'+
 '<a href="firstaid.html?lang='+lang+'">'+t('فریاگوزاریی سەرەتایی|الإسعافات الأولية|First aid')+'</a>'+
 '<a href="help.html?lang='+lang+'">'+t('یارمەتیی گونجاو بدۆزەرەوە|شلون تلگى المساعدة المناسبة؟|Find the Right Help')+'</a>'+
 '<a href="#doctors">'+t('پسپۆڕێک بدۆزەرەوە|ابحث عن مختص|Find a specialist')+'</a>'+
 '<a href="visit.html?lang='+lang+'">'+t('ئامادەکاری بۆ پزیشک|التحضير لزيارة الطبيب|Prepare for doctor visit')+'</a></div>';
wrap.prepend(now);
now.querySelector('#calm32').onclick=()=>document.getElementById('agaiiSosBtn')?.click();

/* Games and learning */
const media=['media.html','ar-media.html','en-media.html'][i],page=p=>p+'.html?lang='+lang;
const play=make('section','play32v');play.id='playroom';play.setAttribute('aria-labelledby','playTitle');
const groups=[
 ['یارییە ٣ ڕەهەندییەکان و پێشکەوتوو|ألعاب ثلاثية الأبعاد ومتقدمة|3D & Advanced Games',[
  [page('arena'),'یاریگەی ٣ ڕەهەندیی مێشک|ألعاب العقل ثلاثية الأبعاد|3D Mind Games Arena','تەحەدای ڕۆژانە، کوبی بیرەوەری، تونێل و متاهە|تحدّي يومي، مكعب الذاكرة، نفق ومتاهة|Daily Seed Challenge, Cube Matrix, Tunnel & Labyrinth'],
  [page('bazaar'),'ڕۆژێک لە قەیسەری|يوم في القيصرية|A Day in the Qaysari','لیست، کار، ناو و سەرنج لە بازاڕدا|قائمة ومهام وأسماء وتركيز في السوق|Lists, errands, names and focus in a 3D bazaar'],
  [page('palace'),'کۆشکی بیرەوەری|قصر الذاكرة|Memory palace','١٠٠ وێستگە بە 3D|١٠٠ محطة ثلاثية الأبعاد|100 stations in 3D'],
  [page('focuslab'),'تاقیگەی مێشک|مختبر العقل|Mind Lab','٣ یاریی نوێ|٣ ألعاب جديدة|3 advanced psychology games'],
  [page('detective'),'لێکۆڵەری مێشک|محقّق العقل|Mind Detective','٤ کەیس|٤ قضايا|4 mysteries'],
  [page('life'),'ئەگەر تۆ بوویتایە؟|لو كنت مكاني؟|What would you do?','٥ چیرۆک، ٢٠ کۆتایی|٥ قصص، ٢٠ نهاية|Life simulator · 5 stories, 20 endings'],
  [page('arcade'),'یاریگەی مێشک|ساحة العقل|Mind Arcade','مەتەڵی ڕۆژانە و سترۆپ|لغز يومي وستروب|Daily puzzle & Stroop sprint'],
  [page('gym'),'ڕاهێنگەی بیرەوەری و سەرنج|تدريب الذاكرة والتركيز|Memory and focus gym','٨ ڕاهێنانی مێشک|٨ تدريبات للذاكرة والتركيز|8 focused brain drills'],
  [page('lab'),'تاقیگەی دەروونناسی|مختبر علم النفس|Psychology lab','مێشکی 3D، فێڵی بینین و بڕیار|دماغ ثلاثي الأبعاد وخدع بصرية|3D brain, illusions & choice']]],
 ['ڤیدیۆ-پۆدکاست و دەنگی ستۆدیۆ|البودكاست المرئي وصوتيات الاستوديو|Visual Video Podcasts & Studio Audio',[
  [media+'#podcast','ستۆدیۆی ڤیدیۆ-پۆدکاست|استوديو البودكاست المرئي|Visual Video Podcast Studio','١٨ ئەڵقەی ڤیدیۆیی بۆ هەموو بابەتەکان (بێ دەنگی ڕۆبۆتی)|١٨ حلقة مرئية لكل المواضيع (بلا صوت روبوتي)|18 HD visual video episodes across all topics'],
  [media+'#relax','تێکەڵکەری دەنگی ستۆدیۆ|مازج الاستوديو الصوتي|5-Layer Studio Sound Mixer','٥ چینی دەنگی گەرمی ستۆدیۆ بەبێ ئینتەرنێت|٥ طبقات استوديو دافئة بلا إنترنت|5 offline mastered acoustic soundscape layers']]],
 ['کۆرس و خوێندن|الدورات والدراسة|Courses & Study',[
  [page('start'),'کام کۆرس بۆ منە؟|أي دورة تناسبني؟|Which course is for me?','ڕێنیشاندەری یەک خولەک|دليل الدقيقة|A one-minute guide'],
  [page('course'),'کۆرسی CBT|دورة CBT|CBT course','٢٤ وانە، لە بناغەوە تا پێشکەوتوو|٢٤ درساً من الأساس إلى المتقدّم|24 lessons, basic to advanced'],
  [page('social-course'),'کۆرسی ترس لە خەڵک|دورة القلق الاجتماعي|Social anxiety course','بۆ شەرم و ترس لە حوکمی خەڵک|للخجل والخوف من حكم الناس|For shyness and fear of being judged'],
  [page('anxiety-course'),'کۆرسی نیگەرانی|دورة القلق|Worry and anxiety course','بۆ مێشکێک کە دەڵێت «ئەی ئەگەر؟»|لعقل يقول «ماذا لو؟»|For a “What if?” mind'],
  [page('sleep-course'),'کۆرسی خەو|دورة النوم|Sleep course','١٠ وانە بۆ شەوێکی ئارامتر|١٠ دروس لليلة أهدأ|10 lessons for calmer nights'],
  [page('depression-course'),'کۆرسی خەمۆکی|دورة الاكتئاب|Depression course','٩ وانەی کورت و نەرم|٩ دروس قصيرة ولطيفة|9 short, gentle lessons'],
  [page('ocd-course'),'کۆرسی وەسواس|دورة الوسواس|OCD course','٩ وانە و پەڕەی کارکردن|٩ دروس وأوراق عمل|9 lessons and worksheets'],
  [page('panic-course'),'کۆرسی پانیک|دورة الهلع|Panic course','٨ وانە و پەڕەی کارکردن|٨ دروس وأوراق عمل|8 lessons and worksheets'],
  [page('academy'),'ئەکادیمیا|الأكاديمية|Academy','وانەی کورت|دروس قصيرة|Short lessons'],
  [page('study'),'خوێندن و تاقیکردنەوە|الدراسة والامتحانات|Study and exams','پلان بۆ قوتابیان|خطة للطلبة|A plan for students'],
  [page('dictionary'),'فەرهەنگی دەروونناسی|قاموس علم النفس|Psychology dictionary','٦٠ زاراوە|٦٠ مصطلحاً|60 terms']]],
 ['ڕاهێنان و چاودێری|التمارين والرعاية|Practice & Care',[
  [page('news'),'هەواڵی ڕۆژانەی دەروونناسی|أخبار الطب النفسي اليومية|Daily Psych & Psychiatry News','کورتەی ٦٠ چرکەیی، پێوەری بەڵگە و توێژینەوەی ڕاستەوخۆ|موجزات ٦٠ ثانية، قوة الدليل وأبحاث محكّمة يومياً|60s briefings, evidence meter & live research wire'],
  [page('cards'),'٥ کارتی ئەمڕۆ|٥ بطاقات لليوم|5 Daily Cards','٥ کارتی هێمن و ستۆریی ١٠٨٠×١٩٢٠|٥ بطاقات هادئة وتصدير ستوري|5 daily psychology cards & Story PNG'],
  [page('night'),'پەناگەی شەو (خەو)|ملاذ الليل (النوم)|Night Sanctuary','تیشکی گەرم، هەناسەی ٤-٧-٨ و دەنگی شەو|ضوء دافئ وتنفس ٤-٧-٨ وصوتيات نوم|Warm amber light, 4-7-8 breath & sleep audio'],
  [page('thought'),'تاقیکردنەوەی بیرێک (CBT)|مراجعة فكرة مقلقة (CBT)|3-minute thought check','پشکنینی بیرێکی خۆت لە ٣ خولەکدا|فحص فكرتك في ٣ دقائق|Reframe a worry in 4 steps'],
  [page('firstaid'),'فریاگوزاریی سەرەتایی|الإسعافات الأولية|First aid','خنکان، سووتان، خوێن، جەڵتە و فێ · بێ ئینتەرنێت|اختناق وحروق ونزيف وسكتة وتشنج · بلا إنترنت|Choking, burns, bleeding, stroke, seizures · works offline'],
  [page('health'),'تەندروستیی خێزان|صحة العائلة|Family Health','دەرمان، هەستیاری و کارتی فریاکەوتن|أدوية وحساسية وبطاقة طوارئ|Medicines, allergies and an emergency card'],
  [page('visit'),'ئامادەکاری بۆ دیداری پزیشک|التحضير لزيارة الطبيب|Doctor Appointment Prep','پەڕەی کوردی و ئینگلیزیی پزیشکی|ورقة بلغتك وبالإنجليزية الطبية|Kurdish ↔ Clinical English sheet'],
  [page('brave'),'هەنگاوی بوێری|خطوات شجاعة صغيرة|Small brave steps','٢٤ ڕاهێنانی بچووک|٢٤ تجربة صغيرة|24 small experiments'],
  [page('worry-journal'),'دەفتەری نیگەرانی|دفتر القلق|Worry journal','پێشبینی بکە، دواتر بیپشکنە|توقّع ثم تحقّق|Predict, then check'],
  [page('sleep-diary'),'ڕۆژانەی خەو|يوميات النوم|Sleep diary','بەیانیان دوو خولەک|دقيقتان صباحاً|Two minutes each morning'],
  [page('program'),'بەرنامەی کورت|برامج قصيرة|Short programmes','ڕۆژانە یەک هەنگاو|خطوة كل يوم|One step a day'],
  [page('wellness'),'کات بۆ خۆم|وقت لنفسي|My wellness','ڕۆژنامەی تایبەت و تەحەدای ٧ ڕۆژە|مذكرات وتحدي ٧ أيام|Private journal & 7-day challenge'],
  [page('weekly'),'هەفتەکەم|أسبوعي|My weekly insights','کورتەی هەفتە و پێشکەوتن|ملخّص الأسبوع والتقدّم|Weekly summary & heatmap']]],
 ['پەیوەندی و گفتوگۆ|العلاقات والحوار|Relationships & Conversations',[
  [page('question'),'پرسیاری ئەمڕۆ|سؤال اليوم|Question of the day','بۆ هاوسەر، خێزان و هاوڕێ|للزوجين والعائلة والأصدقاء|For couples, family and friends'],
  [page('say'),'چی بڵێم؟|ماذا أقول؟|What should I say?','وشە بۆ گفتوگۆی قورس|كلمات للحوارات الصعبة|Words for hard conversations'],
  [page('conversations'),'ڕاهێنانی گفتوگۆ|تدريب الحوار|Conversation practice','گفتوگۆی واقعی و ئارام|حوارات عملية هادئة|Guided dialogue practice'],
  [page('bonds'),'١٠٠ پرسیار پێش هاوسەرگیری|١٠٠ سؤال قبل الزواج|100 questions before marriage','بۆ پەیوەندیی قووڵتر|لعلاقات أعمق وأوضح|For deeper conversations'],
  [page('together'),'چەند یەکتر دەناسین؟|كم نعرف بعضنا؟|How well do we know each other?','بۆ دوو کەس|لشخصين|For two people'],
  [page('discover'),'خۆت بناسە|اكتشف نفسك|Discover Yourself','ڕوانگە و خەسڵەتەکانت|استكشف أنماطك|Personal reflection cards'],
  [page('why'),'بۆچی وا دەکات؟|لماذا نتصرف هكذا؟|Why do people behave this way?','تێگەیشتن لە ڕەفتار|فهم السلوك البشري|Understanding everyday behaviour']]]
];
play.innerHTML='<h2 id="playTitle">'+t('یاری و فێربوون|ألعاب وتعلّم|Games and learning')+'</h2>'+groups.map(([g,items])=>'<h3>'+t(g)+'</h3><div class="list32">'+
 items.map(([u,a,b])=>'<a href="'+u+'"><b>'+t(a)+'</b><small>'+t(b)+'</small><i aria-hidden="true">'+arrow+'</i></a>').join('')+'</div>').join('');
// Keep the full list accessible by default and let people narrow it on mobile.
const filters=make('div','playFilters');
filters.setAttribute('role','group');
filters.setAttribute('aria-labelledby','playTitle');
const headings=play.querySelectorAll('h3');
const labels=[t('هەموو|الكل|All'),...groups.map(([name])=>t(name))];
labels.forEach((name,n)=>{
 const b=make('button','',name);b.type='button';b.setAttribute('aria-pressed',String(n===0));
 b.onclick=()=>{
  for(const item of filters.children)item.setAttribute('aria-pressed',String(item===b));
  headings.forEach((h,j)=>{h.hidden=h.nextElementSibling.hidden=!!n&&n!==j+1});
 };
 filters.append(b);
});
play.querySelector('h2').after(filters);
wrap.append(play);
// Keep support actions together and avoid a second directory link below them.
if(i)q('#support .hubLinks a[href="#doctors"]')?.remove();
{const start=make('a','start39','<span aria-hidden="true">🧭</span><b>'+t('لە کوێوە دەست پێ بکەم؟|من أين أبدأ؟|Where do I start?')+'</b><small>'+t('ڕێنیشاندەری ئاگایی · هەنگاوی داهاتووت|دليل ئاگایی · خطوتك الجاية|Agaii Navigator · Find your next step')+'</small><i aria-hidden="true">'+arrow+'</i>');
 start.href=page('start');const choices=q('.four32');
 if(choices){
  const row=make('div','wayfinding wrap');
  const fam=make('a','fam50','<span aria-hidden="true">🩺</span><span><b>'+t('تەندروستیی خێزان|صحة العائلة|Family Health')+'</b><small>'+t('بە کوردی بینووسە، پزیشک بە عەرەبی یان ئینگلیزی دەیخوێنێتەوە|اكتب بلغتك، ويقرأ الطبيب بالعربية أو الإنجليزية|Write in Kurdish, the doctor reads Arabic or English')+'</small></span><i aria-hidden="true">'+arrow+'</i>');fam.href='health.html?lang='+lang;
  const heading=make('h2','',t('بەشەکان|استكشف ئاگایی|Explore Agaii'));
  const tools=make('button','browseTools',t('هەموو ئامرازەکان|كل الأدوات|All tools')+' '+arrow);
  tools.type='button';
  tools.setAttribute("aria-haspopup","dialog");
  tools.onclick=()=>q(".toolOpen")?.click();
  row.append(heading);
  if(q('.toolOpen'))row.append(tools);
  fam.classList.add('wrap');choices.before(fam,row);
  // Choose a perspective, without storing a role or personal information.
  const modes=[
   ['ژیانی ڕۆژانە|الحياة اليومية|Everyday life','M12 21C-7 9 5 0 12 8C19 0 31 9 12 21Z'],
   ['قوتابیان|الطلبة|Students','M2 9L12 4 22 9 12 14Z M6 12V17Q12 21 18 17V12M22 9V15',
    'وانەیەک بخوێنەوە، پاشان بەبێ سەیرکردن باسی بکە.|اقرأ درساً ثم اشرحه من ذاكرتك.|Read a lesson, then explain it from memory.',
    ['academy','dictionary','lab','study'],
    'چۆن تێگەیشتنت تاقی دەکەیتەوە؟|كيف تختبر فهمك؟|Can you teach it back?',
    'کتێبەکە دابخە. چەمکەکە بە یەک ڕستە پێناسە بکە و نموونەیەک بهێنەوە. پاشان بەراوردی بکە.|أغلق الدرس. عرّف المفهوم بجملة وأعطِ مثالاً ثم قارن إجابتك بالدرس.|Close the lesson. Define the idea in one sentence, give a new example, then check both against the lesson.'],
   ['دەروونناسان|الأخصائيون النفسيون|Psychologists','M3 4H17V14H9L5 18V14H3Z M20 8H22V19H19V22L15 19H11V17M7 9H13',
    'بۆ فێرکاری و ڕاهێنان، تەنها نموونەی خەیاڵی بەکاربهێنە.|للتعليم والتدريب، استخدم أمثلة خيالية فقط.|Practise explaining an idea using a fictional example.',
    ['course','thought','say','worry-journal'],
    'ڕاهێنان لە جیاکردنەوەی ڕووداو و لێکدانەوە|تمرين لفصل الحدث عن تفسيره|Separate an event from its interpretation',
    '«هاوڕێکەم وەڵامی نەدامەوە.» چی دەزانیت؟ چی گریمانە دەکەیت؟ دوو ئەگەری دیکە باس بکە.|«صديقي لم يردّ». ماذا تعرف؟ ماذا تفترض؟ اذكر تفسيرين آخرين.|“My friend hasn’t replied.” What do you know? What are you assuming? Offer two other explanations.'],
   ['پزیشکانی دەروونی|الأطباء النفسيون|Psychiatrists','M4 3V8A6 6 0 0 0 16 8V3M4 3H6M16 3H14M10 14V16A5 5 0 0 0 20 16V13M20 13A2 2 0 1 0 20 9A2 2 0 1 0 20 13',
    'لێکۆڵینەوەکان بخوێنەوە و سەرچاوە سەرەکییەکان بپشکنە.|راجع الأبحاث وتحقق من المصادر الأصلية.|Review research and check the original sources.',
    ['news','dictionary','sleep-course','visit'],
    'پێش گفتوگۆ لەسەر توێژینەوەیەک|قبل مناقشة دراسة|Journal club checklist',
    'کێ بەشداری کرد؟ چی بەراورد کرا؟ چ ئەنجامێک پێورا؟ چی سنووری بەکارهێنانی ئەنجامەکان دیاری دەکات؟|من شارك؟ ما المقارنة؟ ما النتيجة المقاسة؟ ما حدود تطبيق النتائج؟|Who took part? What was compared? Which outcome was measured? What limits how the results apply elsewhere?']
  ];
  const picker=make('div','modes40 wrap');
  picker.setAttribute('role','group');
  picker.setAttribute('aria-label',t('ڕێگایەک هەڵبژێرە|اختر مسارك|Choose your space'));
  const panel=make('section','space40 wrap');
  panel.id='space40';
  panel.hidden=true;
  const catalog=new Map(groups.flatMap(([,items])=>items.map(item=>[item[0],item])));
  const buttons=modes.map(([label,path],index)=>{
   const btn=make('button','', '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'+t(label));
   btn.type='button';
   btn.setAttribute('aria-controls',index?panel.id:'everyday40');
   btn.onclick=()=>selectSpace(index);
   picker.append(btn);
   return btn;
  });
  choices.id='everyday40';
  row.after(picker,panel);
  let space=0;
  function selectSpace(index){
   buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(index===j)));
   space=index;
   panel.replaceChildren();
   panel.hidden=!index;
   if(!index)return;
   const [label,,intro,links,question,answer]=modes[index];
   const title=make('h3','',t(label));
   title.id='spaceHeading40';
   panel.setAttribute('aria-labelledby',title.id);
   const list=make('div','resources40');
   for(const key of links){
    const item=catalog.get(page(key));
    if(!item)continue;
    const [url,name,detail]=item;
    const link=make('a','','<b>'+t(name)+'</b><small>'+t(detail)+'</small><i aria-hidden="true">'+arrow+'</i>');
    link.href=url;
    list.append(link);
   }
   const practice=make('details','practice40');
   practice.append(make('summary','',t(question)),make('p','',t(answer)));
   panel.append(title,make('p','',t(intro)),list,practice);
   if(index>=2)panel.append(make('small','notice40',t('تەنها بۆ فێربوونە. زانیاریی نەخۆش مەنووسە. بۆ بڕیاری پزیشکی بەکاری مەهێنە.|للتعليم فقط. لا تدخل بيانات المرضى ولا تعتمد عليه لاتخاذ قرارات سريرية.|For education only. Do not enter patient information or use these tools for clinical decisions.')));
  }
  buttons[0].hidden=true;
  selectSpace(1);
  // One fictional case, four perspectives. No answers or role choices are stored.
  const perspectives=[
   ['چۆن قسە دەست پێ بکەم؟|شلون أبدأ الكلام؟|How could I start a conversation?',
    'لەوەوە دەست پێ بکە کە چی گۆڕاوە. بۆ داواکردنی یارمەتی پێویست ناکات ناوێک لە هەستەکەت بنێیت.|ابدأ باللي تغيّر بحياتك. ما تحتاج تسمّي حالتك حتى تطلب مساعدة.|Start with what changed. You can ask for help without knowing what to call it.',
    'سارا چی دەتوانێت بە هاوڕێیەک بڵێت؟|شنو ممكن سارة تگول لصديقتها؟|What could Sara say to a friend?',
    '«ماوەیەکە چێژ لە شتەکان وەرناگرم. دەتوانیت ئەمڕۆ گوێم لێ بگریت و یارمەتیم بدەیت کاتێک لە پزیشک وەربگرم؟»|«صارلي فترة ما أستمتع بالأشياء. ممكن تسمعيني اليوم وتساعديني أحجز موعد ويا طبيب؟»|“I haven’t been enjoying things lately. Could you listen for a few minutes today and help me book a doctor’s appointment?”'],
   ['ماوە و کاریگەری|المدة والتأثير|Duration and impact',
    'لە ئەڵقەی خەمۆکیدا، دڵتەنگی یان لەدەستدانی حەز زۆربەی ڕۆژ، نزیکەی هەموو ڕۆژێک، بۆ لانیکەم دوو هەفتە بەردەوامە. تەنها ماوە بەس نییە بۆ دەستنیشانکردن.|في نوبة الاكتئاب يستمر انخفاض المزاج أو فقدان الاهتمام معظم اليوم، كل يوم تقريباً، لأسبوعين على الأقل. المدة وحدها لا تكفي للتشخيص.|In a depressive episode, low mood or loss of interest lasts much of the day on nearly every day for at least two weeks. Duration alone cannot establish a diagnosis.',
    'چی دەزانین و چی نەزانراوە؟|ماذا نعرف وما الذي ينقصنا؟|What do we know and what is missing?',
    'سێ هەفتە و نەچوون بۆ وانە گرنگن. بپرسە لە ڕۆژێکدا چەند کات ئەم هەستەی هەیە، خەو و سەرنجی چۆنن و ئایا بیری خۆکوشتنی هەیە.|ثلاثة أسابيع والغياب عن المحاضرات مهمان. اسأل عن مدة الشعور خلال اليوم والنوم والتركيز وأفكار الانتحار.|Three weeks and missed classes matter. Ask how much of each day is affected, about sleep and concentration, and directly about suicidal thoughts.'],
   ['گریمانەیەک بەیەکەوە تاقی بکەنەوە|اختبار فرضية معاً|Test a shared hypothesis',
    'دوورکەوتنەوە لە هاوڕێکان لەوانەیە بۆ ماوەیەکی کورت فشار کەم بکاتەوە، بەڵام دەرفەتی پەیوەندی کەم بکات. لە سارا بپرسە ئایا ئەمە لەگەڵ ئەزموونەکەی دەگونجێت.|قد يقلل الانسحاب الضغط مؤقتاً لكنه قد يحدّ من فرص التواصل. اسأل سارة إن كان ذلك يصف تجربتها.|Withdrawing might ease pressure briefly while reducing opportunities for connection. Ask Sara whether that fits her experience.',
    'چۆن بە هەنگاوێکی بچووک تاقی بکەینەوە؟|كيف نختبر الفكرة بخطوة صغيرة؟|What small experiment could test this?',
    'ئەگەر سارا بیەوێت، پەیوەندییەکی پێنج خولەکی لەگەڵ هاوڕێیەک دابنێن. پێشبینییەکەی بەوە بەراورد بکەن کە دوای پەیوەندییەکە هەستی پێکرد.|إذا رغبت سارة، اتفقا على مكالمة لخمس دقائق مع صديقة. قارنا توقّعها بما شعرت به بعدها.|If Sara wants to, plan a five-minute call with a friend. Compare her prediction with how connected she felt afterwards.'],
   ['پێش دەستنیشانکردن|قبل التشخيص|Before making a diagnosis',
    'ڕاستەوخۆ لە بیرو نیازی خۆکوشتن بپرسە. ئەڵقەکانی پێشوو، کاریگەری لەسەر ژیان، دۆخی جەستەیی، دەرمان و بەکارهێنانی ماددەکان هەڵبسەنگێنە.|اسأل مباشرة عن أفكار الانتحار والنية. راجع النوبات السابقة والأداء اليومي والصحة الجسدية والأدوية وتعاطي المواد.|Ask directly about suicidal thoughts and intent. Review prior episodes, daily functioning, physical health, medicines and substance use.',
    'کام مێژوو ڕەنگە دەستنیشانکردن بگۆڕێت؟|ما التاريخ الذي قد يغيّر التشخيص التفريقي؟|Which history could change the differential?',
    'لە ماوەکانی پێشووی بەرزبوونەوەی نائاساییی مەزاج و زیادبوونی چالاکی بپرسە. ئەمە هۆکارێکە بۆ هەڵسەنگاندنی نەخۆشیی دوو جەمسەری، بە تەنها بەڵگەی دەستنیشانکردن نییە.|استكشف فترات سابقة من ارتفاع المزاج غير المعتاد وزيادة النشاط. تستدعي تقييماً للاضطراب ثنائي القطب ولا تؤكد التشخيص وحدها.|Explore earlier periods of unusually elevated mood and increased activity. These warrant assessment for bipolar disorder and do not establish it on their own.']
  ];
  const topic41=t('خەمۆکی|الاكتئاب|Depression');
  const feature=make('button','case41 wrap');
  feature.type='button';
  feature.setAttribute('aria-haspopup','dialog');
  feature.append(make('b','',topic41),make('span','',t('یەک چیرۆک، چوار دید|قصة واحدة، أربع وجهات نظر|One story, four perspectives')),make('i','',arrow));
  choices.after(feature);
  const clinic=make('a','case41 wrap');
  clinic.href=page('patients');
  clinic.append(make('b','',t('نەخۆشی خەیاڵی|مرضى افتراضيون|Virtual patients')),make('span','',t('ڕاهێنان لە چاوپێکەوتنی دەروونی|تدرّب على المقابلة النفسية|Practise a psychiatric interview')),make('i','',arrow));
  feature.after(clinic);
  const hospital=make('a','case41 wrap');
  hospital.href=page('hospital');
  hospital.append(make('b','',t('نەخۆشخانەی خەیاڵیی دەروونی|المستشفى النفسي الافتراضي|Virtual psychiatric hospital')),make('span','',t('هەشت بەش، هەشت حاڵەت|ثمانية أقسام وثماني حالات|Eight departments, eight cases')),make('i','',arrow));
  clinic.after(hospital);
  const dialog=make('dialog','reader41');
  dialog.setAttribute('aria-labelledby','title41');
  const top=make('div','top41'), title=make('h2','',topic41),close=make('button','',t('داخستن|إغلاق|Close')+' ×');
  title.id='title41';
  close.onclick=()=>dialog.close();
  top.append(title,close);
  const story=make('p','story41',t('نموونەی خەیاڵی · سارا ٢٢ ساڵە. سێ هەفتەیە نزیکەی هەموو ڕۆژێک دڵتەنگە. چیتر چێژ لە وێنەکێشان وەرناگرێت، کەمتر هاوڕێکانی دەبینێت و چەند وانەیەکی لەدەست داوە.|مثال خيالي · سارة عمرها ٢٢ سنة. منذ ثلاثة أسابيع تشعر بالحزن كل يوم تقريباً. لم تعد تستمتع بالرسم، وقلّت لقاءاتها بصديقاتها وغابت عن عدة محاضرات.|Fictional case · Sara, 22, has felt low nearly every day for three weeks. She no longer enjoys drawing, sees friends less often and has missed several classes.'));
  const views=make('div','views41'),body=make('div','body41');
  views.setAttribute('role','group');
  views.setAttribute('aria-label',t('دیدێک هەڵبژێرە|اختر منظوراً|Choose a perspective'));
  body.setAttribute('aria-live','polite');
  const tabs=modes.map(([label],j)=>{
   const button=make('button','',t(label));
   button.onclick=()=>render41(j);
   views.append(button);
   return button;
  });
  function render41(j){
   tabs.forEach((button,k)=>button.setAttribute('aria-pressed',String(j===k)));
   const [heading,explanation,prompt,answer]=perspectives[j].map(t);
   const recall=make('details','practice40');
   recall.append(make('summary','',prompt),make('p','',answer));
   body.replaceChildren(make('h3','',heading),make('p','',explanation),recall);
  }
  const safety=make('a','safe41',t('ئەگەر مەترسیی دەستبەجێ هەیە، ئێستا پەیوەندی بکە: ١٢٢ لە کوردستان، ٩١١ لە شوێنەکانی تری عێراق.|عند وجود خطر فوري اتصل الآن: ١٢٢ في كوردستان، ٩١١ في باقي العراق.|In immediate danger, call now: 122 in Kurdistan, 911 in the rest of Iraq.'));
  safety.href='#'+helpId;
  safety.onclick=()=>dialog.close();
  const refs=make('div','refs41');
  for(const [label,url] of [['WHO','https://www.who.int/news-room/fact-sheets/detail/depression'],['NICE NG222','https://www.nice.org.uk/guidance/ng222/chapter/Recommendations']]){
   const link=make('a','',label+' ↗');
   link.href=url;link.target='_blank';link.rel='noopener noreferrer';refs.append(link);
  }
  dialog.append(top,story,views,body,safety,make('small','',t('تەنها بۆ فێربوونە. پشکنینی کلینیکیی سەربەخۆ نەکراوە.|للتعليم فقط. لم يخضع لمراجعة سريرية مستقلة.|Education only. No independent clinical review.')),refs);
  document.body.append(dialog);
  feature.onclick=()=>{render41(space);dialog.showModal();dialog.scrollTop=0};


  chat.after(start);
  const actions=make('div','launchers');
  chat.before(actions);
  actions.append(start,chat);
  if(i){
   const menu=make('nav','wideLinks');
   for(const link of document.querySelectorAll('.dock a'))menu.append(link.cloneNode(true));
   if(menu.childElementCount)q('.header .brand')?.after(menu);
  }
 }}
const feel=q('.feel32');
if(feel){
 for(const heading of [...feel.querySelectorAll('h2')]){
  const links=heading.nextElementSibling;
  if(!links)continue;
  const details=make('details','pathsMenu'),summary=make('summary');
  summary.textContent=heading.textContent;
  if(heading.id)summary.id=heading.id;
  heading.replaceWith(details);details.append(summary,links);
 }
}

/* A calmer home page: the first choices stay open, everything else waits in two folds */
{
 const home=feel||q('.four32'),fold=(id,icon,name,hint,items)=>{
  items=items.filter(Boolean);if(!items.length)return null;
  const box=make('details','fold44 wrap');box.id=id;
  box.append(make('summary','','<span aria-hidden="true">'+icon+'</span><b>'+t(name)+'</b><small>'+t(hint)+'</small>'),...items);
  return box;
 };
 const day=fold('myday44','🌿','ڕۆژەکەم|يومي|My day','پێنج خولەک بۆ خۆت، یاری، پۆدکاست و بیرهێنانەوە|خمس دقائق لنفسك ولعبة وبودكاست وتذكير|Five minutes for you, a game, a podcast and reminders',[q('.dailyHub'),q('.personal')]);
 const work=fold('work44','🎓','بۆ قوتابی و پسپۆڕان|للطلبة والمختصين|For students and professionals','وانە، نموونەی خەیاڵی و هەواڵی توێژینەوە|دروس وحالات خيالية وأخبار الأبحاث|Lessons, fictional cases and research news',[q('.modes40'),q('#space40'),...document.querySelectorAll('.case41')]);
 if(home&&q('.four32')!==home)q('.four32').after(home);
 home?.after(...[day,work].filter(Boolean));
 // People who chose to track their day want it open
 try{if(day&&JSON.parse(localStorage.getItem('agaii.hub.v1')||'null'))day.open=true}catch{}
}

/* Which blocks belong together */
const together={[helpId]:['now32',helpId],checkin:['checkin','today'],care:['care','basics']};
const alias={journal:'checkin',challenge:'checkin',today:'checkin',breathe:'tools',ground:'tools',screen:'tools',quiz:'tools',basics:'basics',games:'playroom'};
let view;
function find(id){
 if(!id||id==='top')return 'home';
 if(alias[id])id=alias[id];
 let el=document.getElementById(id);
 if(!el||!wrap.contains(el))return null;
 while(el.parentElement!==wrap)el=el.parentElement;
 return el.id||null
}
function show(id){
 const next=find(id);if(!next)return false;
 view=next;root.dataset.view=view;
 const on=together[view]||[view];
 for(const el of wrap.children)el.classList.toggle('on32',on.includes(el.id));
 return true
}
// Whole sections start at the way back; single topics and exercises start at themselves
const place=id=>{if(view==='home')scrollTo(0,0);else if(id===view)back.scrollIntoView({block:'start'})};
function dock(){for(const a of document.querySelectorAll('.dock a,.wideLinks a'))if(a.pathname===location.pathname){if((view==='home'&&a.hash==='#top')||a.hash==='#'+view)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}

if(window.reveal){ // Sorani page: app.js opens every section through reveal()
 const old=window.reveal;
 window.reveal=id=>{show(id);old(id);place(id);dock()}
}else{
 addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]');if(a&&!e.defaultPrevented&&!e.ctrlKey&&!e.metaKey){const id=a.hash.slice(1);if(show(id))setTimeout(()=>{place(id);dock()})}},true);
 addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(show(id)){if(view!=='home')document.getElementById(id)?.scrollIntoView();place(id);dock()}});
}
const first=location.hash.slice(1);
if(!show(first))show('');
if(view!=='home'){if(window.reveal)window.reveal(first);else{const land=()=>setTimeout(()=>{document.getElementById(first)?.scrollIntoView();place(first)});if(document.readyState==='complete')land();else addEventListener('load',land,{once:true})}}
dock();addEventListener('scroll',dock,{passive:true});
})();
