(()=>{
 const root=document.documentElement,lang=root.lang,idx=['ckb','ar','en'].indexOf(lang),t=(...v)=>v[idx],q=s=>document.querySelector(s);
 const ui=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};
 const icons={home:'M3 10L12 3L21 10V21H15V14H9V21H3Z',topics:'M12 6Q8 3 2 4V19Q8 18 12 21Q16 18 22 19V4Q16 3 12 6V21',checkin:'M12 21C-8 7 7-2 12 7C17-2 32 7 12 21Z',games:'M7 6H17Q21 6 22 18Q21 22 16 16H8Q3 22 2 18Q3 6 7 6ZM6 11H10M8 9V13M16 12H16.1M18 10H18.1',hub:'M5 3H19V22L12 17L5 22Z',settings:'M3 7H8M12 7H21M3 17H13M17 17H21M8 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M13 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0',doctors:'M4 4H20V20H4ZM7 12H17M12 7V17',support:'M12 21C-8 7 7-2 12 7C17-2 32 7 12 21Z'};
 const icon=id=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+icons[id]+'"/></svg>';
 const entries=[...document.querySelectorAll(idx?'#briefs article':'details[data-group]')];
 entries.forEach(a=>{
  if(idx){a.prepend(topicArt(a.id));return}
  a.querySelector('summary').firstElementChild.replaceWith(topicArt(a.id));
 });
 const settings=t('ڕێکخستن','التخصيص','Customize'),close=t('داخستن','إغلاق','Close');
 const themes=[['auto',t('خۆکار','تلقائي','Automatic')],['ocean',t('دەریا','المحيط','Ocean')],['forest',t('دارستان','الغابة','Forest')],['midnight',t('نیوەشەو','منتصف الليل','Midnight')]];
 const groups=[
 [t('خەو','النوم','Sleep'),'sleep','insomnia','nightmares'],
 [t('ئارامی','الهدوء','Calm'),'stress','mindfulness','reframe'],
 [t('پەیوەندی','العلاقات','Relationships'),'relations','anger','loneliness'],
 [t('خوێندن','التعلّم','Learning'),'problem-solving','memory','dyslexia'],
 [t('خۆناسین','فهم الذات','Self-awareness'),'esteem','personality','daily']
 ];
 const pref=ui('dialog','preferences','<div class="prefTop"><h2 id="prefLabel">'+settings+'</h2><button class="soft" aria-label="'+close+'">×</button></div><h3>'+t('ڕەنگی ماڵپەڕ','المظهر','Appearance')+'</h3><div class="palette"></div><h3>'+t('چی سەرنجت ڕادەکێشێت؟','ما الذي يهمّك؟','What interests you?')+'</h3><p>'+t('بابەتە هەڵبژێردراوەکان لە سەرەوەی پەڕەکە دەردەکەون.','تظهر اقتراحاتك في أعلى الصفحة.','Your suggested topics will appear at the top of the page.')+'</p><div class="interests"></div><label><input type="checkbox" id="keepInterests">'+t('حەزەکانم لەم وێبگەڕەدا بپارێزە. بەکارهێنەرانی تریش دەیانبینن.','احفظ اهتماماتي في هذا المتصفح. يمكن لمن يستخدمه رؤيتها.','Remember interests in this browser. Other people using it can see them.')+'</label><p class="prefError" role="status"></p><div class="prefTop"><button class="soft resetPrefs">'+t('پاککردنەوە','مسح الاهتمامات','Clear interests')+'</button><button class="solid applyPrefs">'+t('جێبەجێکردن','تطبيق','Apply')+'</button></div>');
 pref.setAttribute('aria-labelledby','prefLabel');document.body.append(pref);
 const key='agaii.interests.v1',valid=arr=>Array.isArray(arr)?[...new Set(arr.filter(i=>Number.isInteger(i)&&groups[i]))]:[];
 let selected=[],draft=[],themeName='auto',draftTheme;
 try{const v=localStorage.getItem('agaii-theme');themeName=v==='dark'?'midnight':themes.some(([k])=>k===v)?v:'auto';selected=valid(JSON.parse(localStorage.getItem(key)))}catch{}
 // Automatic follows the phone's own light or dark setting
 const dusk=matchMedia('(prefers-color-scheme:dark)');
 function paint(v){if(v==='auto')v=dusk.matches?'midnight':'ocean';root.dataset.palette=v;root.classList.toggle('dark',v==='midnight');q('meta[name="theme-color"]').content=({forest:'#e7f3e6',ocean:'#faf7f1',midnight:'#0c2124'})[v]}
 paint(themeName);dusk.addEventListener?.('change',()=>paint(pref.open?draftTheme:themeName));
 const panel=ui('section','personal wrap','<div class="prefTop"><h2>'+t('بۆ تۆ','لك','For you')+'</h2><button>'+settings+'</button></div><div class="picks"></div>');
 (q('.four32')||q('.intro')).after(panel);
 // Each row follows the interest order above. First four prompts rotate,
 // then the longer versions add one or two follow-up steps.
 const practices=[
 [
 'یەک شت دیاری بکە کە دەتوانێت تا بەیانی چاوەڕێ بکات.|حدّد أمراً يمكنه الانتظار حتى الصباح.|Name one thing that can wait until morning.',
 'بۆ ئەمشەو شوێنێک بۆ دانانی مۆبایلەکەت هەڵبژێرە.|اختر مكاناً تضع فيه هاتفك الليلة.|Choose where to leave your phone tonight.',
 'بیر لە شەوێکی ئارام بکەرەوە. چی جیاواز بوو؟|تذكّر ليلة هادئة. ما الذي كان مختلفاً؟|Think of a peaceful evening. What was different?',
 'پێش خەوتن حەز دەکەیت گوێ لە چ دەنگێک بگریت؟|أي صوت تحب سماعه قبل النوم؟|What sound would you enjoy before bed?',
 'دوو کاری سادە بۆ کۆتایی شەوەکەت ڕیز بکە.|رتّب خطوتين بسيطتين لإنهاء يومك.|Put two simple evening activities in order.',
 'چی لەوانەیە ڕێگرت لێ بکات؟ پلانێکی کورتتر دابنێ.|ما الذي قد يعطّلك؟ حضّر نسخة أقصر من خطتك.|What might get in the way? Make a shorter version of your plan.'
 ],[
 'سێ ڕەنگ لە دەوروبەرت بدۆزەرەوە.|ابحث عن ثلاثة ألوان حولك.|Find three colours around you.',
 'گوێ لە دەنگێکی نزیک و دەنگێکی دوور بگرە.|انتبه لصوت قريب وآخر بعيد.|Notice one nearby sound and one far away.',
 'تێبینی بکە پێیەکانت چۆن بەر زەوی دەکەون.|لاحظ كيف تلامس قدماك الأرض.|Notice how your feet meet the floor.',
 'شتێک هەڵبژێرە و سێ وردەکاریی تێدا بدۆزەرەوە.|اختر شيئاً ولاحظ فيه ثلاث تفاصيل.|Pick an object and notice three small details.',
 'وەسفی ئەوە بکە کە تێبینیت کرد، بەبێ هەڵسەنگاندن.|صِف ما لاحظته من دون تقييمه.|Describe what you noticed without judging it.',
 'بۆ دوو خولەک سەرنج بدەرەوە بە دەوروبەرت. چی گۆڕاوە؟|راقب محيطك لدقيقتين. ما الذي تغيّر؟|Spend two minutes noticing your surroundings again. What changed?'
 ],[
 'بیر لە کەسێک بکەرەوە کە دەتەوێت سوپاسی بکەیت. بۆچی؟|فكّر بشخص تود شكره. لماذا؟|Think of someone you want to thank. What did they do?',
 'پرسیارێک بۆ هاوڕێیەک ئامادە بکە کە وەڵامەکەی بەڵێ یان نەخێر نەبێت.|حضّر سؤالاً لصديق لا يُجاب عنه بنعم أو لا.|Think of a question for a friend that needs more than a yes or no.',
 'بیر لە جارێک بکەرەوە کە کەسێک بە باشی گوێی لێ گرتیت.|تذكّر مرّة أنصت لك فيها أحد باهتمام.|Remember a time someone really listened to you.',
 'ڕستەیەک بۆ داواکردنی کەمێک کات بۆ خۆت دابڕێژە.|صغ جملة تطلب فيها بعض الوقت لنفسك.|Find a kind way to ask for a little time to yourself.',
 'ئەوەی دەتەوێت بیڵێیت بە دوو ڕستە تاقی بکەرەوە.|تدرّب على ما تريد قوله بجملتين.|Practise what you might say in two sentences.',
 'خۆت لە جێی بەرامبەرەکەت دابنێ. کام وشە دەگۆڕیت؟|تخيّل نفسك مكان الطرف الآخر. أي كلمة ستغيّر؟|Imagine hearing those words. Which one would you change?'
 ],[
 'بەبێ سەیرکردنی تێبینییەکانت سێ خاڵ لە وانەی دوێنێ بهێنەرەوە یاد.|استرجع ثلاث نقاط من درس الأمس دون ملاحظاتك.|Recall three points from yesterday’s lesson without notes.',
 'چەمکێکی نوێ بە یەک ڕستە ڕوون بکەرەوە.|اشرح مفهوماً جديداً بجملة واحدة.|Explain a new idea in one sentence.',
 'بابەتێکی سەخت بکە بە پرسیارێک.|حوّل موضوعاً صعباً إلى سؤال.|Turn a difficult topic into a question.',
 'دوو چەمک کە تێکەڵیان دەکەیت بەراورد بکە.|قارن بين مفهومين يختلطان عليك.|Compare two ideas you often mix up.',
 'وەڵامەکەت بە تێبینییەکانت بەراورد بکە. چی لەبیر چوو؟|قارن إجابتك بملاحظاتك. ماذا فاتك؟|Check your notes. What did you miss?',
 'تێبینییەکانت دابخە و بە نموونەیەک باسی بکەرەوە.|أغلق ملاحظاتك واشرح الفكرة بمثال.|Close your notes and teach the idea using an example.'
 ],[
 'بە وشەیەکی ورد ناوی هەستی ئێستات بنێ.|سمِّ شعورك الآن بكلمة دقيقة.|Find a precise word for how you feel right now.',
 'ئەمڕۆ چی وزەی پێ بەخشیت؟|ما الذي منحك طاقة اليوم؟|What gave you energy today?',
 'یەک بڕیاری بچووک کە شانازی پێوە دەکەیت بهێنەرەوە یاد.|تذكّر قراراً صغيراً تفتخر به.|Recall a small choice you are proud of.',
 'ئەمڕۆ چیت پێویست بوو و داوات نەکرد؟|ماذا احتجت اليوم ولم تطلبه؟|What did you need today but leave unspoken?',
 'پێش ئەو ساتە چی ڕوویدا؟ تەنها ئەوە بڵێ کە دەیزانیت.|ماذا حدث قبل تلك اللحظة؟ اكتفِ بما تعرفه.|What happened just before that moment? Stick to what you know.',
 'ئەگەر هاوڕێیەکت لە جێی تۆ بووایە چیت پێ دەگوت؟|ماذا كنت ستقول لصديق في مكانك؟|What would you tell a friend in your position?'
 ]];
 function choosePractice(interests,day,offset,minutes){
  const pool=interests.length?interests:groups.map((_,i)=>i);
  const turn=day+offset,group=pool[turn%pool.length],row=practices[group];
  const first=Math.floor(turn/pool.length)%4;
  return {group,steps:[row[first],row[4],row[5]].slice(0,(minutes+1)/2).map(s=>s.split('|')[idx])};
 }
 const practice=ui('div','practice30','');
 const times=ui('div','minutes30',''),steps=ui('ol','steps30',''),reason=ui('b','reason30','');
 const next=ui('button','next30',t('پێشنیارێکی تر','اقتراح آخر','Another idea'));
 const live=ui('div','live30','');
 live.setAttribute('aria-live','polite');live.setAttribute('aria-atomic','true');
 live.append(reason,steps);practice.append(times,live,next);
 panel.querySelector('.picks').before(practice);
 let minutes=1,offset=0,lastDay;
 for(const m of [1,3,5]){
  const b=ui('button','',new Intl.NumberFormat(lang).format(m)+t(' خولەک',' د',' min'));
  b.onclick=()=>{minutes=m;renderPractice()};times.append(b)
 }
 function renderPractice(){
  const d=new Date(),day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
  if(day!==lastDay){lastDay=day;offset=0}
  const {group,steps:items}=choosePractice(selected,day,offset,minutes);
  reason.textContent=(selected.length?t('لە حەزەکانت','من اهتماماتك','From your interests'):t('پێشنیاری ئەمڕۆ','اقتراح اليوم','Today’s pick'))+' · '+groups[group][0];
  steps.replaceChildren(...items.map(s=>ui('li','',s)));
  [...times.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(minutes===2*i+1)))
 }
 next.onclick=()=>{offset++;renderPractice()};
 window.addEventListener('pageshow',renderPractice);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)renderPractice()});
 function showPicks(){
  offset=0;renderPractice();const list=q('.picks');list.hidden=!selected.length;list.replaceChildren();
  for(let j=1;j<=3;j++)for(const i of selected){
   if(list.children.length>=6)break;
   const id=groups[i][j],a=document.getElementById(id);
   const link=ui('a','pick','<b>'+a.querySelector(idx?'h3':'strong').textContent+'</b>');link.href='#'+id;
   link.prepend(topicArt(id));list.append(link)
  }
 }
 showPicks();
 const opener=ui('button','customize',icon('settings')+'<span>'+settings+'</span>');
 q('.locales').after(opener);
 function highlight(){
  [...q('.palette').children].forEach((b,i)=>b.setAttribute('aria-pressed',themes[i][0]===draftTheme));
  [...q('.interests').children].forEach((b,i)=>b.setAttribute('aria-pressed',draft.includes(i)))
 }
 themes.forEach(([v,label])=>{
 const b=ui('button',v,'<i></i>'+label);b.onclick=()=>{draftTheme=v;paint(v);highlight()};q('.palette').append(b)
 });
 groups.forEach(([label],i)=>{
 const b=ui('button','',label);b.onclick=()=>{draft=draft.includes(i)?draft.filter(x=>x!==i):[...draft,i];highlight()};q('.interests').append(b)
 });
 const keep=q('#keepInterests');
 function open(){draft=[...selected];draftTheme=themeName;keep.checked=false;try{keep.checked=!!localStorage.getItem(key)}catch{}q('.prefError').textContent='';highlight();pref.showModal()}
 opener.onclick=q('.personal button').onclick=open;
 if(!idx){q('#theme').onclick=open;q('#theme').setAttribute('aria-label',settings);q('#theme').removeAttribute('aria-pressed')}
 q('.preferences .prefTop button').onclick=()=>pref.close();
 pref.onclose=()=>paint(themeName);
 q('.resetPrefs').onclick=()=>{draft=[];keep.checked=false;highlight()};
 q('.applyPrefs').onclick=()=>{
  selected=[...draft];themeName=draftTheme;paint(themeName);showPicks();
  try{
   if(keep.checked&&selected.length){localStorage.removeItem('agaii.interests.off');localStorage.setItem(key,JSON.stringify(selected))}else{localStorage.removeItem(key);if(!keep.checked)localStorage.setItem('agaii.interests.off','1')}
   themeName==='auto'?localStorage.removeItem('agaii-theme'):localStorage.setItem('agaii-theme',themeName)
  }catch{q('.prefError').textContent=t('گۆڕانکارییەکان تەنها لەم پەڕەیەدا بەردەستن.','التغييرات متاحة لهذه الصفحة فقط.','Changes apply to this page only.');return}
  pref.close();if(selected.length)panel.scrollIntoView({block:'nearest'})
 };
 const media=['media.html','ar-media.html','en-media.html'][idx];
 const tabs=[['#top','home',t('سەرەکی','الرئيسية','Home')],['#topics','topics',t('فێربوون','تعلّم','Learn')],['#playroom','games',t('یاری','العب','Play')],[media+'#podcast','listen',t('گوێگرتن','استمع','Listen')]];
 icons.listen='M3 15v-3a9 9 0 0 1 18 0v3M3 13h4v7H5q-2 0-2-2zM21 13h-4v7h2q2 0 2-2z';
 const dock=ui('div','dock',tabs.map(([url,k,title])=>'<a href="'+url+'">'+icon(k)+title+'</a>').join('')+'<button>'+icon('hub')+t('پەڕەکەم','صفحتي','Saved')+'</button>');
 dock.setAttribute('role','navigation');dock.setAttribute('aria-label',t('دەستگەیشتنی خێرا','تنقّل سريع','Quick navigation'));
 dock.querySelector('button').onclick=()=>q('#openHub').click();document.body.append(dock);
 const sections=[...document.querySelectorAll('main .section, #support')];
 function current(){
 const id=sections.filter(s=>s.offsetParent&&s.getBoundingClientRect().top<150).pop()?.id||'top';
 for(const a of dock.querySelectorAll('a'))if(a.pathname===location.pathname&&a.hash==='#'+id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
 }
 window.addEventListener('scroll',current,{passive:true});current();
 if(location.hash&&!idx)requestAnimationFrame(()=>{if(entries.some(a=>'#'+a.id===location.hash)){const block=matchMedia('(min-width:761px)').matches?q('.cards'):document.getElementById(location.hash.slice(1));block.scrollIntoView({block:'start'})}});
})();
