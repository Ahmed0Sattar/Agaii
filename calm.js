// A quieter home: four doors, one suggestion chosen for this moment, and everything else in one place.
// It looks only at the clock and at what is already saved in this browser. Nothing is sent or recorded.
(()=>{
'use strict';
const root=document.documentElement,i=['ckb','ar','en'].indexOf(root.lang),q=s=>document.querySelector(s),intro=q('.intro.calm32');
if(i<0||!intro||!root.classList.contains('simple'))return;
const lang=root.lang,t=s=>s.split('|')[i],page=(p,x='')=>p+'.html?lang='+lang+x,digits=n=>i===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
const ns='http://www.w3.org/2000/svg',icon=d=>{const s=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');p.setAttribute('d',d);s.append(p);return s};
const force=new URLSearchParams(location.search).get('hour'),hour=()=>force!==null&&+force>=0&&+force<24?+force:new Date().getHours(),part=h=>h>=5&&h<11?'morning':h>=11&&h<17?'day':h>=17&&h<22?'evening':'night';
const HI={morning:'بەیانیت باش|صباح الخير|Good morning',day:'ڕۆژت باش|نهارك سعيد|Good afternoon',evening:'ئێوارەت باش|مساء الخير|Good evening',night:'شەوێکی ئارام|ليلة هادئة|A quiet night'};

/* ---------- One suggestion for now ---------- */
function due(){ // things the person already asked Agaii to keep
 const out=[],d=new Date(),iso=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),from=[5,11,17,20],f=read('agaii.family.v1');
 if(Array.isArray(f?.people)){let n=0;for(const p of f.people)for(const m of Array.isArray(p?.meds)?p.meds:[]){if(!m||m.end||m.f==='n'||m.start>iso||m.f==='w'&&m.d!==d.getDay())continue;for(const k of m.t?.length?m.t:[4])if((from[k]??5)<=hour()&&!p.log?.[iso]?.[m.id+k])n++}
  // The home page may be seen by others, so it never says whose medicine or which one
  if(n)out.push(['health',digits(n)+t(' نیشانەی دەرمان ماوە|  علامات أدوية متبقية|'+(n>1?' medicine marks left':' medicine mark left')),'ئەگەر بەکارت هێناوە نیشانەی بکە. دوو ژەم پێکەوە مەخۆ.|علّمها إذا أخذتها. لا تأخذ جرعتين معاً.|Mark them if taken. Don’t take two doses together.',page('health')])}
 const b=read('agaii.bazaar.v1'),today=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5;if(Number.isInteger(b?.due)&&b.due<=today)out.push(['brain','ڕۆژەکەی قەیسەریت لەبیر ماوە؟|هل تتذكر يومك في القيصرية؟|Do you remember your day in the Qaysari?','تاقیکردنەوەیەکی دوو خولەکی|اختبار من دقيقتين|A two-minute check',page('bazaar')]);
 const r=read('agaii.reset.v1'),dn=Math.floor((Date.now()+108e5)/864e5);if(r&&Number.isInteger(r.day)&&dn>r.day&&dn-r.day<8)out.push(['list','هەنگاوە بچووکەکەت چۆن بوو؟|كيف كانت خطوتك الصغيرة؟|How was your small step?','تەنانەت بەشێکیشی هەژمار دەکرێت|حتى جزء منها يُحسب|Even part of it counts',page('reset')]);
 const st=read('agaii.story.v1');if(st&&st.done>0&&st.done<5&&Number.isInteger(st.last)&&today-st.last>=4)out.push(['talk','بەشی داهاتووی چیرۆکەکە ئامادەیە|الجزء التالي من القصة جاهز|The next part of the story is ready','نزیکەی ١٠ خولەک|نحو ١٠ دقائق|About 10 minutes',page('story')]);
 return out;
}
const IDEAS={
 morning:[['sun','ڕۆژەکەت بە ئارامی دەست پێ بکە|ابدأ يومك بهدوء|Start your day calmly','مەزاج، هەنگاوێک و چیرۆکێک · ٥ خولەک|مزاجك وخطوة وقصة · ٥ دقائق|Mood, one step and a story · 5 minutes',page('daily')],['list','سێ کاری گرنگی ئەمڕۆ|ثلاثة أمور مهمة اليوم|Your three important things','پلانێکی کورت بۆ ڕۆژەکەت|خطة قصيرة ليومك|A short plan for your day',page('daily','#myday')],['brain','مێشکت بەئاگا بهێنەرەوە|أيقظ ذهنك|Wake up your mind','یارییەکی کورتی بیرەوەری|لعبة ذاكرة قصيرة|A short memory game',page('arena','#garden3d')]],
 day:[['breath','پشوویەکی یەک خولەکی|استراحة دقيقة واحدة|A one-minute pause','ئێستا چی یارمەتیت دەدات؟|ما الذي يساعدك الآن؟|What would help right now?',page('now')],['brain','بچۆ بۆ قەیسەری|اذهب إلى القيصرية|Walk through the Qaysari','یاریی بیرەوەری · ٥ خولەک|لعبة ذاكرة · ٥ دقائق|A memory game · 5 minutes',page('bazaar')],['card','٥ کارتی ئەمڕۆ|٥ بطاقات اليوم|Today’s five cards','بیرۆکەیەکی کورت و بەسوود|فكرة قصيرة مفيدة|Short, useful ideas',page('cards')]],
 evening:[['talk','پرسیارێک بۆ خێزانەکەت|سؤال لعائلتك|A question for your family','پێکەوە وەڵامی بدەنەوە|أجيبوا عنه معاً|Answer it together',page('question')],['listen','گوێ لە شتێکی ئارام بگرە|استمع إلى شيء هادئ|Listen to something calm','پۆدکاستی کورت|بودكاست قصير|A short podcast',['media.html','ar-media.html','en-media.html'][i]+'#podcast'],['moon','خۆت بۆ خەو ئامادە بکە|استعدّ للنوم|Get ready for sleep','ڕووناکیی کەم و هەناسەی هێمن|ضوء خافت وتنفس هادئ|Low light and slow breathing',page('night')]],
 night:[['moon','خەوت نایەت؟|لا تستطيع النوم؟|Can’t sleep?','ڕووناکیی کەم و هەناسەی هێمن|ضوء خافت وتنفس هادئ|Low light and slow breathing',page('night')],['breath','بیرکردنەوەکان ناوەستن؟|الأفكار لا تتوقف؟|Is your mind racing?','هەنگاوێکی کورت بۆ ئێستا|خطوة قصيرة الآن|One short step for now',page('now')]]
};
const ICONS={sun:'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2',moon:'M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z',list:'M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2',brain:'M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V6a2.5 2.5 0 0 0-3-2zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1',breath:'M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3M3 19h7',card:'M7 3h12v15H7zM4 7v14h12',talk:'M3 5h13v9H9l-4 4v-4H3zM19 9h2v9h-2v3l-4-3h-4',listen:'M3 15v-3a9 9 0 0 1 18 0v3M3 13h4v7H5q-2 0-2-2zM21 13h-4v7h2q2 0 2-2z',health:'M6 3v5a4 4 0 0 0 8 0V3M10 12v4a5 5 0 0 0 10 0v-3M20 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4',heart:'M12 21C-7 9 5 0 12 8C19 0 31 9 12 21Z',people:'M8 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M1.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M17 14a6.5 6.5 0 0 1 5.5 6',doctor:'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0M12 14v5M9.500 16.500h5'};
let list=[],at=0,shown='';
const box=make('section','for50 wrap');box.setAttribute('aria-labelledby','for50t');
const head=make('div','for50h'),title=make('h2','',t('بۆ ئێستای تۆ|لك الآن|For you now')),swap=make('button','swap50',t('شتێکی تر|شيء آخر|Something else'));title.id='for50t';swap.type='button';head.append(title,swap);
const card=make('a','card50');card.setAttribute('aria-live','polite');box.append(head,card);
function paint(){const [ic,a,b,u]=list[at%list.length];card.href=u;const ico=make('span','i50');ico.append(icon(ICONS[ic]));const tx=make('span','x50');tx.append(make('b','',a.includes('|')?t(a):a.trim()),make('small','',t(b)));const go=make('i','',i===2?'→':'←');go.setAttribute('aria-hidden','true');card.replaceChildren(ico,tx,go)}
swap.onclick=()=>{at++;paint()};
function refresh(force){
 const p=part(hour());root.dataset.time=p;const h=intro.querySelector('h1');if(h&&(force||shown!==p))h.textContent=t(HI[p]);
 const ideas=IDEAS[p],k=new Date().getDate()%ideas.length,next=[...due(),...(p==='night'?ideas:[...ideas.slice(k),...ideas.slice(0,k)])];if(force||shown!==p||JSON.stringify(next)!==JSON.stringify(list)){list=next;at=0;paint()}
 sleep.href=p==='night'||p==='evening'?page('night'):lang+'-insomnia.html';shown=p
}

/* ---------- Four doors ---------- */
const slogan=make('p','slogan53',t('بۆ ئەو هەستانەی بە وشە ناوترێن.|للمشاعر اللي ما تگدر تعبّر عنها.|For the feelings you cannot put into words.'));intro.querySelector('h1')?.after(slogan);
const need=make('section','need50 wrap');need.setAttribute('aria-labelledby','need50t');const nt=make('h2','',t('ئەمڕۆ چی تۆی هێناوەتە ئێرە؟|شنو اللي جابك اليوم؟|What brings you here today?'));nt.id='need50t';const grid=make('div','doors51');let sleep;
// Each door opens to a few plain choices, and only one is open at a time.
for(const [cls,ic,name,hint,links] of [
 ['now51','heart','هەست بە باشی ناکەم|مو زين اليوم|I don’t feel well today','وشەیەک بۆ هەستەکەت و هەنگاوێکی کورت|كلمة لإحساسك وخطوة قصيرة|A word for the feeling and one short step',[['ڕاستی هەستەکەم چییە؟|شنو حقيقة إحساسي؟|What am I really feeling?',page('feelings')],['ئارامبوونەوە لە ٢ خولەکدا|تهدئة بدقيقتين|Calm down in 2 minutes',page('now')],['زۆر دڵتەنگم · ١٢ خولەک|حزين كلش · ١٢ دقيقة|I feel very low · 12 minutes',page('reset','&for=low')],['بیرکردنەوەم ناوەستێت · ١٢ خولەک|تفكيري ما يوگف · ١٢ دقيقة|I can’t stop overthinking · 12 minutes',page('reset','&for=worry')],['خەوم نایەت|ما يجيني نوم|I can’t sleep','sleep'],['لە مەترسیدام|أنا بخطر|I’m in danger',i?'#support':'#help','red51']]],
 ['week51','talk','دەمەوێت لە کێشەیەک تێبگەم|أريد أفهم مشكلة أمر بيها|I want to understand a problem','خێزان، شەرم، پارە، پەیوەندی|عائلة، خجل، فلوس، علاقات|Family, shame, money, relationships',[['ئەو شتانەی ناتوانین باسیان بکەین|أشياء ما نگدر نحچي بيها|Things we cannot talk about',page('hard')],['خێزانی کوردی: حەوت ڕووداو|العائلة الكوردية: سبع مواقف|Kurdish family: seven scenes',page('family')],['چیرۆکی هیوا · ٥ بەش|قصة هيوا · ٥ أجزاء|Hiwa’s story · 5 parts',page('story')],['هەموو بابەتەکان|كل المواضيع|All topics','#topics']]],
 ['help51','people','دەمەوێت یارمەتی کەسێک بدەم|أريد أساعد شخص قريب|I want to help someone close','چی بڵێم، چی نەڵێم؟|شنو أگول وشنو ما أگول؟|What to say and what not to say',[['چۆن بە خێزانەکەم بڵێم؟|شلون أشرح لأهلي؟|Explain it to my family',page('teach')],['چی بڵێم؟|شنو أگول؟|What should I say?',page('say')],['بۆ خێزانی کەسێک کە چارەسەر وەردەگرێت|لعائلة شخص ياخذ علاج|For the family of someone in treatment',page('treat','#family')],['تەندروستیی خێزان|صحة العائلة|Family Health',page('health')]]],
 ['doc51','doctor','بەدوای یارمەتی پسپۆڕیدا دەگەڕێم|أبحث عن مساعدة مختصة|I’m looking for professional help','یەکەم سەردان، دەرمان، ناونیشان|أول زيارة، أدوية، عناوين|First visit, medicines, addresses',[['یەکەم سەردانم|أول زيارة إلي|My first appointment',page('first-visit')],['لە کوێ یارمەتی وەربگرم؟|وين ألگى مساعدة؟|Where can I get help?',page('directory')],['دەرمانە دەروونییەکان|الأدوية النفسية|Psychiatric medicines',page('treat')],['خۆپشکنین بۆ پزیشک|فحص ذاتي للطبيب|Self-check for the doctor',page('check')],['پەڕەی پزیشک|ورقة الطبيب|The doctor’s page',page('visit')]]]]){
 const d=make('details','door51 '+cls),sm=make('summary'),ico=make('span','i50'),tx=make('span','x50'),ul=make('div','links51');d.name='doors51';ico.append(icon(ICONS[ic]));tx.append(make('b','',t(name)),make('small','',t(hint)));sm.append(ico,tx);
 for(const [n,u,c] of links){const a=make('a',c||'',t(n));if(u==='sleep')sleep=a;else a.href=u;ul.append(a)}
 d.append(sm,ul);d.addEventListener('toggle',()=>{if(d.open)for(const x of grid.children)if(x!==d)x.open=false});grid.append(d)}
const guide=make('a','guide50',t('نازانیت؟ با ڕێنماییت بکەین|لست متأكداً؟ دعنا نرشدك|Not sure? Let us guide you')+' '+(i===2?'→':'←'));guide.href=page('help');const aid=make('a','aid50');aid.href=page('firstaid');aid.append(icon('M12 5v14M5 12h14'),make('b','',t('فریاگوزاریی سەرەتایی|الإسعافات الأولية|First aid')),make('small','',t('خنکان، سووتان، خوێن، جەڵتە، فێ|اختناق، حرق، نزيف، سكتة، تشنج|Choking, burn, bleeding, stroke, seizure')));need.append(nt,grid,aid,guide);

/* ---------- Everything else waits in one place ---------- */
const more=make('details','more50 wrap');more.id='more50';const sum=make('summary');sum.append(make('b','',t('هەموو شتێک لە ئاگایی|كل ما في ئاگایی|Everything in Agaii')),make('small','',t('بابەت، یاری، فێربوون، ڕێکخستن|مواضيع وألعاب وتعلّم وإعدادات|Topics, games, learning and settings')));more.append(sum);
const wrap=q('#topics')?.parentElement,inner=make('div','in50');more.append(inner);
q('.fam50')?.remove();for(const e of [q('.launchers'),q('.wayfinding'),q('.four32'),q('.feel32'),q('#myday44'),q('#work44'),q('.customize')])if(e)inner.append(e);
for(const e of inner.children)e.classList.remove('wrap');
const low=make('div','foot53 wrap');low.setAttribute('role','navigation');low.setAttribute('aria-label',t('بەشەکانی تر|أقسام ثانية|More sections'));for(const [n,u] of [['بۆ خوێندکاران|للطلاب|For students',page('students')],['پێش هاوسەرگیری|قبل الزواج|Before marriage',page('bonds')],['ئایین و دەروونناسی|الدين وعلم النفس|Psychology and faith',page('faith')],['دەنگی ئاگایی|صوت ئاگایی|Agaii Voice',page('voice')],['بۆ پزیشکان|للأطباء|For clinicians',page('clinicians')],['سیمولەیتەر|محاكيات|Simulators',page('life')],['نەخۆشخانەی خەیاڵی|المستشفى الافتراضي|Virtual hospital',page('hospital')],['سەربەخۆیی و تایبەتمەندی|الاستقلالية والخصوصية|Independence and privacy',lang+'-about.html#independence']]){const a=make('a','',t(n));a.href=u;low.append(a)}
intro.after(need,box,more,low);root.classList.add('calm50');refresh(true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});addEventListener('storage',()=>refresh());setInterval(()=>{if(!document.hidden)refresh()},300000);
})();
