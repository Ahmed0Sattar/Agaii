(()=>{
const root=document.documentElement,isHome=!!document.querySelector('.intro'),q=s=>document.querySelector(s),langs=['ckb','ar','en'];
let lang,i,tools,home;
const t=s=>s.split('|')[i],key='agaii.shortcuts.v1',defaults=['academy','relax','games','wellness'];
const icons={
 podcast:'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0V6M5 11v1a7 7 0 0 0 14 0v-1M12 19v3M9 22h6',
 academy:'M2 9l10-5 10 5-10 5z M6 12v5q6 5 12 0v-5 M22 9v7',
 relax:'M2 9Q7 3 12 9T22 9 M2 15Q7 9 12 15T22 15',
 games:'M9 6h6q5-2 6 6l1 5q0 5-6-1H8q-6 6-6 1l1-5q1-8 6-6Z M6 11h4m-2-2v4m8-3h.3m2 2h.3',
 wellness:'M12 21Q-4 10 5 5Q9 3 12 8Q15 3 19 5Q28 10 12 21Z',
 lab:'M9 3h6m-5 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
 media:'M3 16v-4a9 9 0 0 1 18 0v4M3 13h4v7H5q-2 0-2-2zM21 13h-4v7h2q2 0 2-2z',
 paths:'M5 20h11a4 4 0 0 0 0-8H8a4 4 0 0 1 0-8h11m-3-3 3 3-3 3',
 conversations:'M4 4h16v13H9l-5 4zM8 9h8m-8 4h5',
 topics:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 doctors:'M3 3h18v18H3zM7 12h10M12 7v10',
 all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
};
function icon(k){return '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7"><path d="'+icons[k]+'"/></svg>'}
function make(tag,cls,text){const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e}
let pins=defaults;
try{const ids=JSON.parse(localStorage.getItem(key));if(Array.isArray(ids)&&ids.length===4&&new Set(ids).size===4&&ids.every(k=>Object.hasOwn(icons,k)&&k!=='all'))pins=ids;
if(!isHome&&q('link[href="topic.css"]')){const p=localStorage.getItem('agaii-theme');if(['midnight','dark','ocean','forest'].includes(p))root.dataset.palette=p}
}catch{}
const sheet=make('dialog','toolSheet');sheet.setAttribute('aria-labelledby','toolTitle');document.body.append(sheet);
const trigger=make('button','toolOpen');trigger.onclick=()=>open(false);
const bar=make('div','toolRow'),grid=make('div','toolGrid'),area=make('div','toolArea wrap'),edit=make('button','toolEdit');
edit.onclick=()=>open(true);
const original=q('.quick')||q('.welcome .hubLinks');
if(isHome){
 const hero=make('div','heroLinks'),browse=make('a','browse14'),help=make('a','doctor14');
 browse.href='#topics';help.href='#doctors';hero.append(browse,help);original.replaceWith(hero);
 
 bar.append(make('h2','shortTitle'),edit,trigger);area.append(bar,grid);q('.intro').after(area);
}else{
 bar.append(trigger,make('a','toolBack'));q('header').after(bar)
}
function tile(k){
 const [href,label]=tools[k],a=make('a','toolTile');a.href=href;a.dataset.tool=k;
 a.innerHTML='<span>'+icon(k)+'</span>';a.append(make('b','',label));a.onclick=()=>sheet.close();return a
}
function guideLinks(){
 const group=make('div','guides21'),a=make('a','now20 say21');a.href='say.html?lang='+lang;
 a.innerHTML=icon('conversations')+'<b>'+t('چی بڵێم؟|ماذا أقول؟|What should I say?')+'</b><span aria-hidden="true">'+(i===2?'→':'←')+'</span>';
 const d=make('a','now20 discover22');d.href='discover.html?lang='+lang;
 d.innerHTML=icon('wellness')+'<b>'+t('خۆت بناسە|اكتشف نفسك|Discover Yourself')+'</b><span aria-hidden="true">'+(i===2?'→':'←')+'</span>';
 const pair=make('a','now20 pair24');pair.href='together.html?lang='+lang;
 pair.innerHTML=icon('games')+'<b>'+t('چەند یەکتر دەناسین؟|كم نعرف بعضنا؟|How well do we know each other?')+'</b><span aria-hidden="true">'+(i===2?'→':'←')+'</span>';
 const bonds=make('a','now20 bonds25');bonds.href='bonds.html?lang='+lang;
 bonds.innerHTML=icon('wellness')+'<b>'+t('پەیوەندییەکان · ١٠٠ پرسیار پێش هاوسەرگیری|العلاقات · ١٠٠ سؤال قبل الزواج|Relationships · 100 questions before marriage')+'</b><span aria-hidden="true">'+(i===2?'→':'←')+'</span>';
 const why=make('a','now20 why26');why.href='why.html?lang='+lang;
 why.innerHTML=icon('topics')+'<b>'+t('بۆچی وا دەکات؟|لماذا نتصرف هكذا؟|Why do people behave this way?')+'</b><span aria-hidden="true">'+(i===2?'→':'←')+'</span>';
 const study=make('a','now20 study27');study.href='study.html?lang='+lang;
 study.innerHTML=icon('academy')+'<b>'+t('ناوەندی خوێندکاران · پلانی تاقیکردنەوە|مركز الطلبة · خطة الامتحانات|Student Survival Centre · Exam planner')+'</b><span aria-hidden="true">'+(i===2?'→':'←')+'</span>';
 const dic=make('a','now20 dic30');dic.href='dictionary.html?lang='+lang;
 dic.innerHTML=icon('topics')+'<b>'+t('فەرهەنگی دەروونناسی کوردی (٦٠ زاراوە)|قاموس علم النفس (٦٠ مصطلحاً)|Kurdish Psychology Dictionary (60 terms)')+'</b><span aria-hidden="true">'+(i===2?'→':'←')+'</span>';
 const creator=make('a','now20 cr30');creator.href='creator.html?lang='+lang;
 creator.innerHTML=icon('media')+'<b>'+t('ستۆدیۆی کارتی ستۆری (Instagram/TikTok)|استوديو بطاقات الستوري|Story Card Creator Studio')+'</b><span aria-hidden="true">'+(i===2?'→':'←')+'</span>';
 const week=make('a','now20 week28');week.href='weekly.html?lang='+lang;
 week.innerHTML=icon('paths')+'<b>'+t('هەفتەکەم|أسبوعي|My weekly insights')+'</b><span aria-hidden="true">'+(i===2?'→':'←')+'</span>';
 const gym=make('a','now20 gym31');gym.href='gym.html?lang='+lang;
 gym.innerHTML=icon('games')+'<b>'+t('ڕاهێنگەی بیرەوەری و سەرنج|تدريب الذاكرة والتركيز|Memory and focus gym')+'</b><span aria-hidden="true">'+(i===2?'→':'←')+'</span>';
 const palace=make('a','now20 palace30');palace.href='palace.html?lang='+lang;
 palace.innerHTML=icon('games')+'<b>'+t('کۆشکی بیرەوەری · ١٠٠ وێستگە|قصر الذاكرة · ١٠٠ محطة|Memory Palace · 100 stations')+'</b><span aria-hidden="true">'+(i===2?'→':'←')+'</span>';
 group.append(nowLink(),dic,a,d,pair,bonds,why,gym,palace,study,week,creator);return group
}
function nowLink(){
 const a=make('a','now20');a.href='now.html?lang='+lang;
 a.innerHTML=icon('paths')+'<b>'+t('ئێستا چی بکەم؟|ماذا أفعل الآن؟|What should I do right now?')+'</b><span aria-hidden="true">'+(i===2?'→':'←')+'</span>';return a
}
function doneToday(d=new Date()){
 try{
  const days=JSON.parse(localStorage.getItem('agaii.daily.v1'))?.days;
  return Array.isArray(days)&&days.includes(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)
 }catch{return false}
}
function dailyCard(){
 const a=make('a','daily29'),done=doneToday();a.href='daily.html?lang='+lang;
 a.innerHTML='<b>'+t('ئەمڕۆ، ٥ خولەک بۆ خۆت|٥ دقائق لنفسك اليوم|Today, 5 minutes for you')+'</b><small>'+(done?t('✓ ئەمڕۆ تەواوت کردووە|✓ أكملتها اليوم|✓ Done for today'):t('هەستێک، هەنگاوێک، چیرۆکێک و پرسیارێک|مزاج وخطوة وقصة وسؤال|A mood, a step, a story and a question'))+'</small><strong aria-hidden="true">'+(i===2?'→':'←')+'</strong>';return a
}
function planLink(){
 const a=make('a','today16 plan18');a.href='daily.html?lang='+lang+'#myday';
 a.innerHTML='<span>'+icon('wellness')+'</span><b>'+t('ڕۆژی من|يومي|My Day')+'</b><small>'+t('هەست، ئەرک و عادەتەکانم|مزاجي وأولوياتي وعاداتي|Mood, priorities and habits')+'</small><strong aria-hidden="true">'+(i===2?'→':'←')+'</strong>';return a
}
function dailyLink(){
 const a=make('a','today16');a.href='today.html?lang='+lang;
 a.innerHTML='<span>'+icon('paths')+'</span><b>'+t('کاتی ئەمڕۆم|وقتي اليوم|My daily practice')+'</b><small>'+t('١، ٣ یان ٥ خولەک|١ أو ٣ أو ٥ دقائق|1, 3 or 5 min')+'</small><strong aria-hidden="true">'+(i===2?'→':'←')+'</strong>';return a
}
function dashboard(page){
 const intro=q('.intro'),title=q('.intro h1');
 intro.classList.add('morning');
 const date=make('div','dateLine');
 title.before(date);
 title.textContent=t('پێنج خولەک بۆ خۆت|خمس دقائق لنفسك|Five minutes for you');
 const lead=q('.lead')||q('.welcome p');
 lead.textContent=t('هەستەکەت هەڵبژێرە، چیرۆکێک بخوێنەوە و هەنگاوێکی بچووک بنێ.|اختر شعورك، واقرأ قصة قصيرة وجرّب خطوة صغيرة.|Check in with yourself, read a short story and try one small action.');
 const row=make('div','startRow'),start=make('a','startDay');
 start.href=page('daily');
 function refresh(){
  const d=new Date();
  date.textContent=i?new Intl.DateTimeFormat(['ckb-IQ','ar-IQ','en-GB'][i],{weekday:'long',day:'numeric',month:'long'}).format(d):'یەکشەممە دووشەممە سێشەممە چوارشەممە پێنجشەممە هەینی شەممە'.split(' ')[d.getDay()]+'، '+String(d.getDate()).replace(/\d/g,n=>'٠١٢٣٤٥٦٧٨٩'[n])+'ی '+'کانوونی دووەم|شوبات|ئازار|نیسان|ئایار|حوزەیران|تەممووز|ئاب|ئەیلوول|تشرینی یەکەم|تشرینی دووەم|کانوونی یەکەم'.split('|')[d.getMonth()];
  const done=doneToday(d);
  start.textContent=done?t('✓ تەواوت کرد · پێداچوونەوە|✓ اكتملت · مراجعة|✓ Completed · Review'):t('دەست پێ بکە ←|ابدأ الآن ←|Start today →');
 }
 refresh();
 window.addEventListener('pageshow',refresh);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
 const now=nowLink();now.className='helpNow';now.textContent=t('ئێستا چی بکەم؟|ماذا أفعل الآن؟|What can I do now?');
 row.append(start,now);lead.after(row);
 const links=q('.heroLinks');links.append(planLink(),dailyLink());
 for(const a of [...links.children].slice(2)){a.className='';a.textContent=a.querySelector('b').textContent}
 const details=make('details','moreGuides');
 details.append(make('summary','',t('ڕێبەرەکان، فەرهەنگ و هەفتەکەم|الأدلة والقاموس وأسبوعي|Guides, dictionary & my week')),guideLinks());
 area.append(details);
 const lanes=make('div','lanes wrap');
 for(const [key,label,sub] of [
  ['academy','فێربە|تعلّم|Learn','ئەکادیمیا|الأكاديمية|Academy'],
  ['games','یاری بکە|العب|Play','یاریگەی مێشک و پەیوەندیی ئەمڕۆ|ساحة العقل ولغز اليوم|Mind Arcade & Daily Puzzle'],
  ['podcast','گوێ بگرە|استمع|Listen','پۆدکاستی سۆرانی|بودكاست سوراني|Sorani podcasts'],
  ['conversations','گفتوگۆ|تدرّب|Practice','چی بڵێم؟|ماذا أقول؟|What should I say?']
 ]){
  const a=tile(key);if(key==='conversations')a.href=page('say');if(key==='games')a.href=page('arcade');
  a.querySelector('b').textContent=t(label);a.append(make('small','',t(sub)));lanes.append(a)
 }
 intro.after(lanes);
}
function update(){
 lang=root.lang;i=langs.indexOf(lang);if(i<0)return;
 home=isHome?'':['./','ar.html','en.html'][i];
 const media=['media.html','ar-media.html','en-media.html'][i],page=p=>p+'.html?lang='+lang;
 tools={
 topics:[home+'#topics',t('بابەتەکان|المواضيع|Topics')],
 academy:[page('academy'),t('ئەکادیمیا|الأكاديمية|Academy')],
 paths:[page('paths'),t('ڕێگای فێربوون|مسارات التعلّم|Learning paths')],
 lab:[page('lab'),t('تاقیگە|المختبر|Psychology lab')],
 conversations:[page('conversations'),t('گفتوگۆ|تدريب الحوار|Conversations')],
 games:[page('arcade'),t('یاریگەی مێشک|ساحة العقل|Mind Arcade')],
 podcast:[media+'#podcast',t('پۆدکاست|بودكاست سوراني|Sorani podcasts')],
 media:[media,t('دەنگ و چیرۆک|صوت وقصص|Audio & stories')],
 relax:[media+'#relax',t('تێکەڵکەری دەنگ|مازج الأصوات|Sound Mixer')],
 wellness:[page('wellness'),t('کات بۆ خۆم|وقت لنفسي|My wellness')],
 doctors:[home+'#doctors',t('پسپۆڕانی کوردستان|مختصو كوردستان|Kurdistan directory')]};
 trigger.innerHTML=icon('all')+t('هەموو ئامرازەکان|كل الأدوات|All tools');
 if(isHome){
 if(!q('.lanes'))dashboard(page);
 q('.browse14').textContent=t('٥١ بابەت ببینە|تصفّح ٥١ موضوعاً|Browse 51 topics');
 q('.doctor14').textContent=tools.doctors[1];q('.shortTitle').textContent=t('ئامرازەکانم|اختصاراتي|My shortcuts');
 edit.textContent=t('دەستکاری|تعديل|Edit');grid.replaceChildren(...pins.map(tile))
 }else{const a=bar.lastChild;a.textContent=t('یارمەتی|الدعم|Get help');a.href=home+(i?'#support':'#help')}
}
function open(editing){
 sheet.replaceChildren();const head=make('div','toolRow'),title=make('h2','',editing?t('چوار ئامراز هەڵبژێرە|اختر أربع أدوات|Choose four shortcuts'):trigger.textContent),close=make('button','close14','×');
 title.id='toolTitle';close.setAttribute('aria-label',t('داخستن|إغلاق|Close'));close.onclick=()=>sheet.close();head.append(title,close);sheet.append(head);
 if(editing)sheet.append(make('p','hint14',t('یەکێک لە هەڵبژێردراوەکان لابەرە، پاشان یەکێکی تر هەڵبژێرە.|ألغِ اختيار أداة لإضافة أخرى مكانها.|Deselect a shortcut to choose a replacement.')));const list=make('div','toolGrid');if(!editing)sheet.append(dailyCard(),guideLinks());sheet.append(list);
 if(!editing){
 list.append(...Object.keys(tools).map(tile));sheet.append(planLink(),dailyLink());
 const about=make("a","toolBack",t("دەربارەی ئاگایی|عن ئاگایی|About Agaii"));about.href=lang+"-about.html";
 const vaultBtn=make('button','vlt-trigger',t('قوفڵی PIN و پاشەکەوت|قفل PIN والنسخ الاحتياطي|Privacy PIN & Backup'));vaultBtn.type='button';vaultBtn.style.marginTop='12px';vaultBtn.onclick=()=>{sheet.close();window.agaiiVault?.open()};
 sheet.append(vaultBtn,about);
 if(isHome&&!i){const extra=make('div','extra14');extra.append(...[...original.cloneNode(true).querySelectorAll('a')].filter(a=>a.hash&&a.hash!=='#doctors'));extra.onclick=()=>sheet.close();sheet.append(extra)}
 }else{
 let draft=[...pins];const bottom=make('div','toolRow'),apply=make('button','apply14',t('جێبەجێکردن|تطبيق|Apply')),count=make('b',''),reset=make('button','toolEdit',t('بنەڕەت|افتراضي|Defaults')),keep=make('input',''),label=make('label','keep14');keep.type='checkbox';keep.checked=true;try{if(localStorage.getItem('agaii.shortcuts.off')==='1'&&!localStorage.getItem(key))keep.checked=false}catch{}
 label.append(keep,t('لە وێبگەڕەکەدا بیپارێزە|تذكّر في هذا المتصفح|Remember in this browser'));
 count.setAttribute('role','status');count.dir='ltr';
 const sync=()=>{count.textContent=draft.length+' / 4';apply.disabled=draft.length!==4;for(const b of list.children){const active=draft.includes(b.dataset.tool);b.setAttribute('aria-pressed',active);b.disabled=!active&&draft.length===4}};
 for(const k in tools){const b=make('button','toolTile');b.dataset.tool=k;b.innerHTML=tile(k).innerHTML;b.onclick=()=>{draft=draft.includes(k)?draft.filter(x=>x!==k):[...draft,k];sync()};list.append(b)}
 reset.onclick=()=>{draft=[...defaults];sync()};
 apply.onclick=()=>{pins=draft;update();try{if(keep.checked){localStorage.removeItem('agaii.shortcuts.off');localStorage.setItem(key,JSON.stringify(pins))}else{localStorage.removeItem(key);localStorage.setItem('agaii.shortcuts.off','1')}}catch{sheet.append(make('p','',t('پاشەکەوت نەکرا|تعذّر الحفظ|Browser storage unavailable')));return}sheet.close()};
 bottom.append(count,reset,apply);sheet.append(label,bottom);sync()
 }
 sheet.showModal()
}
update();new MutationObserver(update).observe(root,{attributes:true,attributeFilter:['lang']});
for(const href of ['vault.css','sos.css']){if(!document.querySelector('link[href="'+href+'"]')){const l=document.createElement('link');l.rel='stylesheet';l.href=href;document.head.append(l)}}
for(const src of ['vault.js','sos.js']){if(!document.querySelector('script[src="'+src+'"]')){const s=document.createElement('script');s.defer=true;s.src=src;document.head.append(s)}}
})();
