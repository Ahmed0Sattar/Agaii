(()=>{
const $=id=>document.getElementById(id),root=document.documentElement,langs=['ckb','ar','en'],key='agaii.study.v1';
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang'))),school=true,items=[],editing=null,active=null,budget=25,seconds=0,deadline=0,saving=true;
const t=s=>s.split('|')[i],unit=86400000,day=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/unit};
let today=day();
const iso=d=>new Date(d*unit).toISOString().slice(0,10),number=s=>Date.parse(s+'T00:00:00Z')/unit;
function el(box,tag,label,cls){const a=document.createElement(tag);if(label)a.textContent=label;if(cls)a.className=cls;box.append(a);return a}
function btn(box,label,fn,cls){const b=el(box,'button',label,cls);b.onclick=fn;return b}
function fail(){$('warn').textContent=t('بیرگەی وێبگەڕ نوێ نەکرایەوە.|تعذر تحديث تخزين المتصفح.|Could not update browser storage.')}
try{
 if(localStorage.getItem('agaii.study.off')==='1')saving=false;
 const s=JSON.parse(localStorage.getItem(key));
 if(s&&Array.isArray(s.items)&&s.items.every(x=>x&&['topic','front','back','exam'].every(k=>typeof x[k]==='string')&&Number.isInteger(number(x.exam))&&Number.isInteger(x.due)&&Number.isInteger(x.level))){
 items=s.items;school=!!s.school;budget=[5,10,25,50].includes(s.budget)?s.budget:25;saving=true
 }
}catch{fail()}
$('keep').checked=saving;
function save(){
 if(!saving)return;
 try{localStorage.removeItem('agaii.study.off');localStorage.setItem(key,JSON.stringify({items,school,budget}));$('warn').textContent=''}catch{fail()}
}
$('keep').onchange=()=>{
 if($('keep').checked){saving=true;save()}
 else try{localStorage.removeItem(key);localStorage.setItem('agaii.study.off','1');saving=false;$('warn').textContent=''}catch{$('keep').checked=true;fail()}
};
const fields=['topic','exam','front','back'];
function clear(){editing=null;fields.forEach(k=>$(k).value='');$('error').textContent='';$('editor').open=!items.length}
$('cancel').onclick=()=>{clear();render()};
$('form').onsubmit=e=>{
 e.preventDefault();syncDay();
 const a=Object.fromEntries(fields.map(k=>[k,$(k).value.trim()]));
 if(fields.some(k=>!a[k])||!Number.isFinite(number(a.exam))||number(a.exam)<today){$('error').textContent=t('هەموو خانەکان پڕ بکەرەوە و ئەمڕۆ یان دواتر هەڵبژێرە.|أكمل الحقول واختر اليوم أو تاريخاً لاحقاً.|Fill all fields and choose today or later.');return}
 if(editing){if(a.front!==editing.front||a.back!==editing.back){editing.last=null;editing.level=0;editing.due=today}Object.assign(editing,a);editing.due=Math.min(editing.due,number(a.exam))}
 else items.push({...a,due:today,level:0});
 clear();save();render();$('message').textContent=''
};
function countdown(x){
 const n=number(x.exam)-today;
 return x.exam+' · '+(n<0?t('بەسەرچوو|انتهى|Exam passed'):n===0?t('تاقیکردنەوە ئەمڕۆیە|الامتحان اليوم|Exam today'):n+t(' ڕۆژ ماوە| يوم متبقٍ| day(s) left'))
}
const block=()=>Math.min(25,budget);
function dueNow(x){return x.due<=today&&x.last!==today}
function queue(){
 return items.filter(x=>number(x.exam)>=today).sort((a,b)=>{
 const due=x=>dueNow(x)?0:1;
 return due(a)-due(b)||number(a.exam)-number(b.exam)||a.due-b.due||a.level-b.level
 })
}
function plan(){
 const box=$('schedule'),cards=$('cards');box.replaceChildren();cards.replaceChildren();
 const q=queue(),due=q.filter(dueNow),batch=(due.length?due:q).slice(0,budget/block());
 if(!q.length)el(box,'p',t('بابەت و بەرواری تاقیکردنەوە زیاد بکە.|أضف موضوعاً وتاريخ امتحانه.|Add a topic with an upcoming exam date.'));
 else{
 el(box,'small',due.length?t('ئەمڕۆ · نزیکترین تاقیکردنەوە سەرەتا|لليوم · الامتحان الأقرب أولاً|Due now · earliest exam first'):t('پێداچوونەوەی ئەمڕۆ تەواوە. ئەگەر ئارەزووتە پێشوەختە بخوێنەوە.|أنهيت مراجعات اليوم. يمكنك التدرب مبكراً.|All caught up. Early practice is optional.'));
 const ol=el(box,'ol');
 batch.forEach(x=>el(ol,'li',x.topic+' · '+block()+t(' خولەک| د| min')).dir='auto');
 btn(box,t('دەست پێ بکە|ابدأ الجلسة|Start session'),()=>start(batch[0]),'go')
 }
 for(const x of [...q,...items.filter(x=>number(x.exam)<today)]){
 const a=el(cards,'article');el(a,'small',countdown(x));el(a,'h2',x.topic).dir='auto';el(a,'p',x.front).dir='auto';
 if(number(x.exam)>=today)el(a,'small',x.last===today&&number(x.exam)===today?t('ئەمڕۆ تەواو بوو|تمت اليوم|Reviewed today'):dueNow(x)?t('کاتی پێداچوونەوەیە|حان وقت المراجعة|Due now'):t('پێداچوونەوە · |مراجعة · |Review · ')+iso(x.due));
 const row=el(a,'div','','row');
 if(number(x.exam)>=today)btn(row,t('ڕاهێنان|تدرّب|Practice'),()=>start(x),'go');
 btn(row,t('دەستکاری|تعديل|Edit'),()=>{editing=x;fields.forEach(k=>$(k).value=x[k]);$('editor').open=true;render();$('topic').focus()});
 btn(row,t('سڕینەوە|حذف|Delete'),()=>{if(!confirm(t('کارتەکە بسڕیتەوە؟|حذف البطاقة؟|Delete this card?')))return;if(editing===x)clear();items=items.filter(y=>y!==x);if(!items.length)$('editor').open=true;save();render()})
 }
}
function start(x){
 active=x;seconds=block()*60;deadline=0;$('attempt').value='';$('feedback').hidden=true;$('reveal').hidden=false;$('message').textContent='';render();$('focus').focus()
}
function timer(){
 if(deadline){seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));if(!seconds)deadline=0}
 $('time').textContent=[Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
 $('run').textContent=deadline?t('ڕاگرتن|توقف مؤقت|Pause'):t('دەستپێکردن|تشغيل|Start timer');
 $('end').textContent=seconds?'':t('کات تەواوە. وەڵامەکەت بپشکنە.|انتهى الوقت. راجع إجابتك.|Time’s up. Check your answer.')
}
$('run').onclick=()=>{if(deadline){timer();deadline=0}else{if(!seconds)seconds=block()*60;deadline=Date.now()+1000*seconds}timer()};
$('reset').onclick=()=>{seconds=block()*60;deadline=0;timer()};
$('reveal').onclick=()=>{$('feedback').hidden=false;$('reveal').hidden=true;$('again').focus()};
function finish(grade){
 syncDay();
 if(grade!==null){
 active.last=grade?today:null;active.level=grade?Math.min(active.level+1,3):0;
 active.due=Math.min(number(active.exam),today+[0,1,3,7][active.level]);
 if(!grade){items=items.filter(x=>x!==active);items.push(active)}
 $('message').textContent=grade&&number(active.exam)<=today?t('تەواو بوو|تمت المراجعة|Review complete.'):active.due<=today?t('ئەمڕۆ دووبارەی بکەرەوە.|راجعها اليوم.|Review again today.'):t('پێداچوونەوەی دواتر · |المراجعة التالية · |Next review · ')+iso(active.due);save()
 }
 active=null;deadline=0;$('attempt').value='';$('answer').textContent='';render();$('plan').focus()
}
$('stop').onclick=()=>finish(null);$('again').onclick=()=>finish(false);$('got').onclick=()=>finish(true);
function render(){
 root.lang=langs[i];root.dir=i===2?'ltr':'rtl';$('home').href=['./','ar.html','en.html'][i];
 document.querySelectorAll('nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]);render()}});
 const labels={
 title:'ناوەندی خوێندکاران|مركز الطلبة|Student Survival Centre',
 hint:'بۆ هەر پرسیارێک کارتێک زیاد بکە. سەرەتا ئەو کارتانە بخوێنەوە کە کاتیان هاتووە.|أضف بطاقة لكل سؤال. ابدأ بالمراجعات المستحقة.|Add one card per question. Start with the reviews due today.',
 school:'پۆلی ١٢|الصف ١٢|Grade 12',uni:'زانکۆ|الجامعة|University',
 pause:'فشاری تاقیکردنەوە؟|ضغط الامتحان؟|Feeling exam pressure?',
 calm:'کەمێک بوەستە. پێکانت لەسەر زەوی دابنێ. سێ شت ناو ببە کە دەیبینیت. پاشان تەنها پرسیارێک بۆ پێنج خولەک هەڵبژێرە.|توقف قليلاً وضع قدميك على الأرض. سمّ ثلاثة أشياء تراها. اختر بعدها سؤالاً واحداً لخمس دقائق.|Pause and feel your feet on the floor. Name three things you can see. Then give just one question five minutes.',
 break:'ڕاهێنانی کورت|استراحة قصيرة|Take a guided break',
 new:editing?'دەستکاری کارت|تعديل البطاقة|Edit card':'کارتێکی نوێ|بطاقة جديدة|Add a study card',
 name:school?'بابەت و بەش|المادة والفصل|Subject and chapter':'بابەت و وانە|المادة والمحاضرة|Course and lecture',
 date:'بەرواری تاقیکردنەوە|تاريخ الامتحان|Exam date',
 question:'پرسیاری خۆت|سؤالك|Your recall question',
 solution:'وەڵامی سەرچاوەکەت|الإجابة من مرجعك|Answer from your notes',
 add:editing?'گۆڕین|تحديث|Update':'زیادکردن|إضافة|Add to plan',cancel:'پاشگەزبوونەوە|إلغاء|Cancel',
 save:'کارتەکان لەم وێبگەڕە بپارێزە|احفظ البطاقات في هذا المتصفح|Remember cards in this browser',
 privacy:'کارتەکان بە نوێکردنەوەی پەڕە دەسڕێنەوە مەگەر پاشەکەوتیان بکەیت. بەکارهێنەرانی ئەم وێبگەڕە دەیانبینن. نیشانەکە لابەرە بۆ سڕینەوەی کۆپییەکە.|تختفي البطاقات عند التحديث ما لم تحفظها. يراها مستخدمو هذا المتصفح. أزل العلامة لحذف النسخة.|Reloading clears unsaved cards. Anyone using this browser can see saved cards. Uncheck to remove the saved copy.',
 available:'چەند کاتت هەیە؟|كم لديك من الوقت؟|How much time do you have?',
 reset:'سەرلەنوێ|إعادة ضبط|Reset',
 instruction:school?'کتێب دابخە. وەڵام یان هەنگاوەکان لە یادەوە بنووسە.|أغلق الكتاب. اكتب الإجابة أو خطوات الحل من الذاكرة.|Close your book. Recall the answer or work through the steps.':'بە وشەی خۆت ڕوونی بکەرەوە و نموونەیەک بدە.|اشرح الفكرة بكلماتك وأعطِ مثالاً.|Explain it in your own words and give an example.',
 reveal:'وەڵام پیشان بدە|أظهر الإجابة|Reveal answer',again:'دووبارە|راجع مجدداً|Review again',got:'لەبیرم بوو|تذكّرتها|I recalled it',stop:'گەڕانەوە بەبێ هەڵسەنگاندن|عودة دون تقييم|Back without grading'};
 for(const [id,s] of Object.entries(labels))$(id).textContent=t(s);
 document.title=$('title').textContent+' · Agaii';
 $('break').href=['media.html','ar-media.html','en-media.html'][i]+'#senses';
 $('school').setAttribute('aria-pressed',String(school));$('uni').setAttribute('aria-pressed',String(!school));
 $('topic').placeholder=t(school?'زیندەزانی · بەشی ١|الأحياء · الفصل ١|Biology · Chapter 1':'فیزیۆلۆجی · وانەی ٢|الفسلجة · المحاضرة ٢|Physiology · Lecture 2');
 $('front').placeholder=t(school?'ئەرکی پەردەی خانە چییە؟|ما وظيفة غشاء الخلية؟|What does the cell membrane do?':'چۆن ئەم پرەنسیپە بەکار دەهێنیت؟|كيف تطبّق هذا المبدأ؟|How would you apply this principle?');
 $('attempt').setAttribute('aria-label',t('وەڵامی کاتی|إجابة مؤقتة|Practice answer, not saved'));
 $('exam').min=iso(today);$('plan').tabIndex=-1;
 $('focus').hidden=!active;for(const id of ['plan','cards','editor'])$(id).hidden=!!active;
 if(active){$('current').textContent=active.topic;$('prompt').textContent=active.front;$('answer').textContent=active.back;timer();return}
 $('durations').replaceChildren();
 for(const m of [5,10,25,50])btn($('durations'),m+t(' خولەک| د| min'),()=>{budget=m;save();render()}).setAttribute('aria-pressed',String(budget===m));
 plan()
}
function syncDay(){if(day()!==today){today=day();render()}}
$('school').onclick=()=>{school=true;save();render()};$('uni').onclick=()=>{school=false;save();render()};
$('editor').open=!items.length;
setInterval(()=>{syncDay();if(deadline)timer()},500);
document.addEventListener('visibilitychange',()=>{syncDay();if(deadline)timer()});
window.addEventListener('storage',e=>{if(saving&&(e.key===key||e.key===null)){saving=$('keep').checked=false;fail()}});
render()
})();
