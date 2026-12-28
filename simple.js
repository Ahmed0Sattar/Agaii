// Shows one part of the home page at a time. Without JavaScript the whole page stays readable.
(()=>{
'use strict';
const root=document.documentElement,i=['ckb','ar','en'].indexOf(root.lang),t=s=>s.split('|')[i],q=s=>document.querySelector(s);
const wrap=q('#topics')?.parentElement;
if(i<0||!wrap){root.classList.remove('simple');return}
const lang=root.lang,arrow=i===2?'→':'←',helpId=i?'support':'help';
const make=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;return e};

/* Way back to the four choices */
const back=make('a','back32','<span aria-hidden="true">'+(i===2?'←':'→')+'</span> '+t('سەرەکی|الرئيسية|Home'));back.href='#top';
wrap.before(back);

/* Help: the urgent things come first */
const now=make('section','now32');now.id='now32';now.setAttribute('aria-labelledby','nowTitle');
now.innerHTML='<h2 id="nowTitle">'+t('ئێستا یارمەتیم دەوێت|أحتاج مساعدة الآن|I need help now')+'</h2>'+
 '<p>'+t('ئەگەر ژیانت یان ژیانی کەسێکی تر لە مەترسیدایە، ئێستا پەیوەندی بکە و بە تەنها مەمێنەوە.|إذا كانت حياتك أو حياة شخص آخر في خطر، فاتصل الآن ولا تبقَ وحدك.|If your life or someone else’s is in danger, call now and don’t stay alone.')+'</p>'+
 '<div class="calls32">'+[['122','فریاکەوتن|الإسعاف|Ambulance'],['104','پۆلیس|الشرطة|Police'],['119','پاراستنی خێزان (کوردستان)|حماية الأسرة (كوردستان)|Family helpline (Kurdistan)']]
 .map(([n,s])=>'<a href="tel:'+n+'"><b dir="ltr">'+n+'</b><span>'+t(s)+'</span></a>').join('')+'</div>'+
 '<div class="next32"><button type="button" id="calm32">'+t('ئارامم بکەرەوە|ساعدني على الهدوء|Help me calm down')+'</button>'+
 '<a href="now.html?lang='+lang+'">'+t('ئێستا چی بکەم؟|ماذا أفعل الآن؟|What can I do now?')+'</a>'+
 '<a href="#doctors">'+t('پسپۆڕێک بدۆزەرەوە|ابحث عن مختص|Find a specialist')+'</a>'+
 '<a href="visit.html?lang='+lang+'">'+t('ئامادەکاری بۆ پزیشک|التحضير لزيارة الطبيب|Prepare for doctor visit')+'</a></div>';
wrap.prepend(now);
now.querySelector('#calm32').onclick=()=>document.getElementById('agaiiSosBtn')?.click();

/* Games and learning */
const media=['media.html','ar-media.html','en-media.html'][i],page=p=>p+'.html?lang='+lang;
const play=make('section','play32v');play.id='playroom';play.setAttribute('aria-labelledby','playTitle');
const groups=[
 ['یاری|ألعاب|Games',[
  [page('focuslab'),'تاقیگەی مێشک|مختبر العقل|Mind Lab','٣ یاریی نوێ|٣ ألعاب جديدة|3 advanced psychology games'],
  [page('detective'),'لێکۆڵەری مێشک|محقّق العقل|Mind Detective','٤ کەیس|٤ قضايا|4 mysteries'],
  [page('life'),'ئەگەر تۆ بوویتایە؟|لو كنت مكاني؟|What would you do?','٥ چیرۆک، ٢٠ کۆتایی|٥ قصص، ٢٠ نهاية|Life simulator · 5 stories, 20 endings'],
  [page('arcade'),'یاریگەی مێشک|ساحة العقل|Mind Arcade','مەتەڵی ڕۆژانە|لغز يومي|A daily puzzle'],
  [media+'#games','یارییە کورتەکان|ألعاب قصيرة|Short games','جووتەکان، شوێنەکان، ڕەنگەکان|أزواج وأنماط وألوان|Pairs, patterns, colours'],
  [page('gym'),'ڕاهێنگەی بیرەوەری و سەرنج|تدريب الذاكرة والتركيز|Memory and focus gym','١١ یاری|١١ لعبة|11 games'],
  [page('palace'),'کۆشکی بیرەوەری|قصر الذاكرة|Memory palace','١٠٠ وێستگە بە 3D|١٠٠ محطة ثلاثية الأبعاد|100 stations in 3D']]],
 ['گفتوگۆ|الحوار|Conversations',[
  [page('question'),'پرسیاری ئەمڕۆ|سؤال اليوم|Question of the day','بۆ هاوسەر، خێزان و هاوڕێ|للزوجين والعائلة والأصدقاء|For couples, family and friends'],
  [page('together'),'چەند یەکتر دەناسین؟|كم نعرف بعضنا؟|How well do we know each other?','بۆ دوو کەس|لشخصين|For two people'],
  [page('say'),'چی بڵێم؟|ماذا أقول؟|What should I say?','وشە بۆ گفتوگۆی قورس|كلمات للحوارات الصعبة|Words for hard conversations']]],
 ['کۆرس و خوێندن|الدورات والدراسة|Courses and study',[
  [page('start'),'کام کۆرس بۆ منە؟|أي دورة تناسبني؟|Which course is for me?','ڕێنیشاندەری یەک خولەک|دليل الدقيقة|A one-minute guide'],
  [page('academy'),'ئەکادیمیا|الأكاديمية|Academy','وانەی کورت|دروس قصيرة|Short lessons'],
  [page('course'),'کۆرسی CBT|دورة CBT|CBT course','٢٤ وانە، لە بناغەوە تا پێشکەوتوو|٢٤ درساً من الأساس إلى المتقدّم|24 lessons, basic to advanced'],
  [page('anxiety-course'),'کۆرسی نیگەرانی|دورة القلق|Worry and anxiety course','بۆ مێشکێک کە دەڵێت «ئەی ئەگەر؟»|لعقل يقول «ماذا لو؟»|For a “What if?” mind'],
  [page('sleep-course'),'کۆرسی خەو|دورة النوم|Sleep course','١٠ وانە بۆ شەوێکی ئارامتر|١٠ دروس لليلة أهدأ|10 lessons for calmer nights'],
  [page('depression-course'),'کۆرسی خەمۆکی|دورة الاكتئاب|Depression course','٩ وانەی کورت و نەرم|٩ دروس قصيرة ولطيفة|9 short, gentle lessons'],
  [page('ocd-course'),'کۆرسی وەسواس|دورة الوسواس|OCD course','٩ وانە و پەڕەی کارکردن|٩ دروس وأوراق عمل|9 lessons and worksheets'],
  [page('panic-course'),'کۆرسی پانیک|دورة الهلع|Panic course','٨ وانە و پەڕەی کارکردن|٨ دروس وأوراق عمل|8 lessons and worksheets'],
  [page('study'),'خوێندن و تاقیکردنەوە|الدراسة والامتحانات|Study and exams','پلان بۆ قوتابیان|خطة للطلبة|A plan for students'],
  [page('dictionary'),'فەرهەنگی دەروونناسی|قاموس علم النفس|Psychology dictionary','٦٠ زاراوە|٦٠ مصطلحاً|60 terms']]],
 ['ڕاهێنان|تمارين|Practice',[
  [page('worry-journal'),'دەفتەری نیگەرانی|دفتر القلق|Worry journal','پێشبینی بکە، دواتر بیپشکنە|توقّع ثم تحقّق|Predict, then check'],
  [page('sleep-diary'),'ڕۆژانەی خەو|يوميات النوم|Sleep diary','بەیانیان دوو خولەک|دقيقتان صباحاً|Two minutes each morning'],
  [page('program'),'بەرنامەی کورت|برامج قصيرة|Short programmes','ڕۆژانە یەک هەنگاو|خطوة كل يوم|One step a day'],
  [page('thought'),'تاقیکردنەوەی بیرێک (CBT)|مراجعة فكرة مقلقة (CBT)|3-minute thought check','پشکنینی بیرێکی خۆت لە ٣ خولەکدا|فحص فكرتك في ٣ دقائق|Reframe a worry in 4 steps']]],
 ['گوێگرتن|استمع|Listen',[
  [media+'#podcast','پۆدکاست|بودكاست سوراني|Sorani podcasts','بە کوردیی سۆرانی|بالكردية السورانية|In Sorani Kurdish'],
  [media+'#relax','دەنگی ئارام|أصوات هادئة|Calm sounds','باران و زریان|مطر وريح|Rain and wind']]],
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
{const start=make('a','start39','<span aria-hidden="true">🧭</span><b>'+t('لە کوێوە دەست پێ بکەم؟|من أين أبدأ؟|Where do I start?')+'</b><small>'+t('یەک خولەک، یەک هەنگاوی گونجاو بۆ تۆ|دقيقة واحدة وخطوة تناسبك|One minute, one step that fits you')+'</small><i aria-hidden="true">'+arrow+'</i>');
 start.href=page('start');q('.four32')?.append(start);}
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

/* Which blocks belong together */
const together={[helpId]:['now32',helpId],checkin:['checkin','today'],care:['care','basics']};
const alias={journal:'checkin',challenge:'checkin',today:'checkin',breathe:'tools',ground:'tools',screen:'tools',quiz:'tools',basics:'basics'};
let view;
function find(id){
 if(!id||id==='top')return 'home';
 if(alias[id])id=alias[id];
 else if(window.gameGuide&&Object.hasOwn(window.gameGuide.items,id))id='games';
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
function dock(){for(const a of document.querySelectorAll('.dock a'))if(a.pathname===location.pathname){if((view==='home'&&a.hash==='#top')||a.hash==='#'+view)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}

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
