(()=>{
const $=id=>document.getElementById(id),n=['ckb','ar','en'].indexOf(new URLSearchParams(location.search).get('lang')),i=n<0?0:n,t=s=>s.split('|')[i],root=document.documentElement;
root.lang=['ckb','ar','en'][i];root.dir=i===2?'ltr':'rtl';
const lang=['ckb-IQ','ar-IQ','en-GB'][i],link=['./','ar.html','en.html'][i];
try{const p=localStorage.getItem('agaii-theme');root.dataset.palette=p;root.classList.toggle('dark',p==='dark'||p==='midnight')}catch{}
$('back').href=$('home').href=link;$('home').textContent=t('گەڕانەوە بۆ ئاگایی|العودة إلى الدليل|Back to Agaii');
$('langs').children[i].setAttribute('aria-current','page');
$('title').textContent=document.title=t('کاتێک بۆ خۆم|وقت لنفسي|My wellness');
const pathLink=document.createElement('a');pathLink.href='paths.html?lang='+root.lang;pathLink.className='source';pathLink.style.marginTop='16px';pathLink.textContent=t('ڕێگای فێربوونم|مسارات التعلّم|My learning paths');$('openAll').after(pathLink);
$('welcome').textContent=t('ڕۆژنامچە و پێشکەوتنت|يومياتك وتقدّمك|Your journal and progress');
$('privacy').textContent=t('لێرە تۆمارەکانی پێشووی ڕۆژنامچەکەتیش دەبینیت. داتاکان تەنها لەم وێبگەڕەدان، قوفڵ نەکراون و هەر کەسێک بەکاری بهێنێت دەیتوانێت بیانبینێت. سڕینەوەی داتای ماڵپەڕ تۆمارەکان دەسڕێتەوە.|ستظهر هنا أيضاً يومياتك السابقة. تُحفظ البيانات في هذا المتصفح فقط دون قفل، ويمكن لأي شخص يستخدمه فتحها. مسح بيانات الموقع يحذفها.|This includes your existing journal. Saved entries stay in this browser without a lock. Anyone using it can open them. Clearing site data removes them.');
$('openAll').textContent=t('کردنەوەی پەڕەکەم|فتح صفحتي|Open my space');
$('hideAll').textContent=t('شاردنەوە|إخفاء|Hide');
const screen=$('screen'),journal='agaii.journal.v1',programKey=k=>k===7?'agaii.week.v1':'agaii.program.'+k;
const moods=['😊 دڵخۆشم|😊 سعيد|😊 Happy','😢 دڵتەنگم|😢 حزين|😢 Sad','😟 نیگەرانم|😟 قلق|😟 Worried','😠 تووڕەم|😠 غاضب|😠 Angry','😴 ماندووم|😴 متعب|😴 Tired','😔 تەنیام|😔 وحيد|😔 Lonely','🤔 پڕبیرم|🤔 مشغول البال|🤔 Preoccupied'].map(t);
const sleep=t('خەو|النوم|Sleep'),stress=t('فشار|الضغط|Stress'),mood=t('هەست|المزاج|Mood'),hours=t('کاتژمێر|ساعة|hours'),today=t('ئەمڕۆ|اليوم|Today'),cancel=t('پاشگەزبوونەوە|إلغاء|Cancel'),del=t('سڕینەوە|حذف|Delete'),empty=t('تۆمار نییە|لا توجد بيانات|No entries'),saved=t('پاشەکەوت کرا|تم الحفظ|Saved'),err=t('نەتوانرا داتاکان بخوێنرێنەوە یان پاشەکەوت بکرێن.|تعذّرت قراءة البيانات أو حفظها.|Could not read or save browser data.');
const months='کانوونی دووەم|شوبات|ئازار|نیسان|ئایار|حوزەیران|تەممووز|ئاب|ئەیلوول|تشرینی یەکەم|تشرینی دووەم|کانوونی یەکەم'.split('|');
const digits=x=>String(x).replace(/[0-9]/g,v=>'٠١٢٣٤٥٦٧٨٩'[v]);
const day=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate(),12),add=(d,k)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+k,12),now=()=>day(new Date()),fmt=d=>!i?digits(d.getDate()+' '+months[d.getMonth()]+' '+d.getFullYear()):d.toLocaleDateString(lang,{day:'numeric',month:'short',year:'numeric'}),num=v=>typeof v==='number'&&Number.isFinite(v);
const btn=(parent,label,fn,cls='')=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;b.className=cls;$(parent).append(b);return b};
const say=s=>$('msg').textContent=s;
let tab=0,date=now(),records=[],dirty=false,period=7,metric=0,length=7,step=0,url,entryPrompt=0;
const leave=()=>!dirty||confirm(t('دەقی پاشەکەوتنەکراو بسڕیتەوە؟|تجاهل التغييرات غير المحفوظة؟|Discard unsaved changes?'));
function read(key){
 const a=JSON.parse(localStorage.getItem(key)||'[]');
 if(!Array.isArray(a)||a.some(e=>key===journal?(!e||!Number.isSafeInteger(e.id)||!Number.isFinite(+new Date(e.id))||typeof e.note!=='string'||!(e.mood===null||Number.isInteger(e.mood)&&moods[e.mood])):!Number.isInteger(e)))throw Error();
 return a
}
function open(){
 try{records=read(journal);$('workspace').hidden=false;$('gate').hidden=true;$('hideAll').hidden=false;render()}catch{say(err)}
}
function hide(){transient={};step=0;entryPrompt=0;records=[];dirty=false;date=now();tab=0;screen.replaceChildren();$('workspace').hidden=true;$('gate').hidden=false;$('hideAll').hidden=true;say('');if(url)URL.revokeObjectURL(url)}
$('openAll').onclick=open;$('hideAll').onclick=()=>{if(leave())hide()};
window.addEventListener('pagehide',hide);
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}});
window.addEventListener('storage',e=>{if(!e.key||e.key.startsWith('agaii.')){if(!$('workspace').hidden&&!dirty)open()}});
['ڕۆژژمێر|التقويم|Calendar','ڕەوت|المؤشرات|Trends','بەرنامەکان|البرامج|Programs','بیرهێنانەوە|تذكير|Reminders'].forEach((s,k)=>btn('tabs',t(s),()=>{if(leave()){tab=k;open()}}));
function render(){
 dirty=false;say('');if(url)URL.revokeObjectURL(url);
 [...$('tabs').children].forEach((b,k)=>b.setAttribute('aria-pressed',tab===k));
 [calendar,trends,program,reminder][tab]()
}
const onDay=d=>records.filter(e=>+day(new Date(e.id))===+d).sort((a,b)=>b.id-a.id);
function calendar(){
 screen.innerHTML='<div class="grid"><section class="card"><div class="line"><button id="prev">‹</button><h2 id="month"></h2><button id="next">›</button></div><div class="cal" id="cal"></div><div class="line"><small>'+t('دوا هەستی ڕۆژ · خاڵ بۆ تۆماری بێ هەست|آخر مزاج يومي · النقطة لسجل بلا مزاج|Last mood each day · Dot for entries without a mood')+'</small><button id="today">'+today+'</button></div></section><section class="card" id="dayCard"><h2>'+fmt(date)+'</h2><div id="entry"></div><div id="past"></div></section></div>';
 const y=date.getFullYear(),m=date.getMonth(),first=new Date(y,m,1,12);
 $('month').textContent=!i?months[m]+' '+digits(y):date.toLocaleDateString(lang,{month:'long',year:'numeric'});
 const go=(d,scroll=false)=>{if(leave()){date=d;render();if(scroll&&matchMedia('(max-width:780px)').matches)$('dayCard').scrollIntoView()}};
 $('prev').textContent=i===2?'‹':'›';$('next').textContent=i===2?'›':'‹';
 $('prev').ariaLabel=t('مانگی پێشوو|الشهر السابق|Previous month');$('next').ariaLabel=t('مانگی دواتر|الشهر التالي|Next month');
 $('prev').onclick=()=>go(new Date(y,m-1,1,12));$('next').onclick=()=>go(new Date(y,m+1,1,12));$('next').disabled=new Date(y,m+1,1,12)>now();$('today').onclick=()=>go(now());
 for(let j=0;j<7;j++)$('cal').insertAdjacentHTML('beforeend','<span>'+(!i?['یە','دو','سێ','چو','پێ','هە','ش'][j]:new Date(2024,0,7+j).toLocaleDateString(lang,{weekday:'narrow'}))+'</span>');
 for(let j=0;j<first.getDay();j++)$('cal').append(document.createElement('span'));
 for(let j=1;j<=new Date(y,m+1,0).getDate();j++){
 const d=new Date(y,m,j,12),list=onDay(d),mark=list.find(e=>e.mood!==null),b=btn('cal',i?j:digits(j),()=>go(d,true));
 b.disabled=d>now();b.setAttribute('aria-pressed',+d===+date);if(+d===+now())b.setAttribute('aria-current','date');
 b.ariaLabel=fmt(d)+' '+(mark?moods[mark.mood]:list.length?'•':empty);b.insertAdjacentHTML('beforeend','<small>'+(mark?moods[mark.mood].split(' ')[0]:list.length?'•':'&nbsp;')+'</small>')
 }
 btn('entry',t('تۆماری نوێ|إضافة سجل|Add entry'),()=>editor(),'go');
 const list=onDay(date);if(!list.length)$('past').textContent=empty;
 for(const e of list){
 const a=document.createElement('article'),p=document.createElement('p'),head=document.createElement('b');
 head.textContent=[e.mood===null?'':moods[e.mood],num(e.sleep)?sleep+' '+e.sleep+' '+hours:'',num(e.stress)?stress+' '+e.stress+'/10':''].filter(Boolean).join(' · ');
 p.dir='auto';p.textContent=e.note;a.append(head,p);$('past').append(a);
 const row=document.createElement('div');row.className='controls';row.id='r'+e.id;a.append(row);
 btn(row.id,t('دەستکاری|تعديل|Edit'),()=>editor(e));btn(row.id,del,()=>{if(confirm(t('ئەم تۆمارە بسڕیتەوە؟|حذف هذا السجل؟|Delete this entry?')))update(e,null)})
 }
}
function update(old,fresh){
 try{
 const all=read(journal);
 if(old){
 const k=all.findIndex(r=>r.id===old.id);
 if(k<0||JSON.stringify(all[k])!==JSON.stringify(old)){alert(t('تۆمارەکە گۆڕاوە|تغيّر السجل. أعد فتحه.|Entry changed. Reopen it before editing.'));return}
 if(fresh)all[k]=fresh;else all.splice(k,1)
 }else{while(all.some(r=>r.id===fresh.id))fresh.id++;all.push(fresh)}
 all.sort((a,b)=>b.id-a.id);if(all.length)localStorage.setItem(journal,JSON.stringify(all));else localStorage.removeItem(journal);
 records=all;render();say(fresh?saved:t("سڕایەوە|تم الحذف|Deleted"))
 }catch{alert(err)}
}
function editor(old){
 $('past').hidden=true;dirty=false;
 $('entry').innerHTML='<form id="write" autocomplete="off"><label>'+mood+'<select id="feeling"><option value="">—</option>'+moods.map((s,k)=>'<option value="'+k+'">'+s+'</option>').join('')+'</select></label><label>'+sleep+' · '+hours+' (0–24)<input type="number" id="sleep" min="0" max="24" step="0.1" inputmode="decimal"></label><label>'+stress+' · '+t('٠ هیچ، ١٠ زۆر|٠ لا ضغط، ١٠ شديد|0 none, 10 intense')+'<input id="stress" type="number" min="0" max="10" step="1" inputmode="numeric"></label><div class="note"><p id="prompt"></p><button type="button" id="change">'+t('پرسیاری تر|سؤال آخر|Another prompt')+'</button></div><label>'+t('تێبینیی ئارەزوومەندانە|ملاحظة اختيارية|Optional note')+'<textarea rows="4" dir="auto" maxlength="3000" spellcheck="false" id="note"></textarea></label><p id="error" role="alert"></p><div class="controls"><button type="submit" class="go">'+t('پاشەکەوتکردن|حفظ|Save')+'</button><button type="button" id="cancel">'+cancel+'</button></div></form>';
 for(const [id,key] of [['feeling','mood'],['sleep','sleep'],['stress','stress'],['note','note']])$(id).value=old?.[key]??'';
 $('prompt').textContent=t(tasks[entryPrompt]);$('change').onclick=()=>{$('prompt').textContent=t(tasks[entryPrompt=(entryPrompt+1)%tasks.length])};
 $('write').oninput=()=>dirty=true;$('cancel').onclick=()=>{if(leave())render()};
 $('write').onsubmit=e=>{
 e.preventDefault();const value=id=>$(id).value===''?null:Number($(id).value);
 const item={...old,id:old?.id??(+date===+now()?Date.now():+date),mood:value('feeling'),sleep:value('sleep'),stress:value('stress'),note:$('note').value.trim()};
 if(item.mood===null&&item.sleep===null&&item.stress===null&&!item.note){$('error').textContent=t('لانیکەم خانەیەک پڕ بکەرەوە.|أدخل قيمة واحدة على الأقل.|Add at least one value.');return}
 if(!old&&+date!==+now())item.dateOnly=true;
 update(old,item)
 };
}
function trends(){
 screen.innerHTML='<section class="card"><div class="line"><h2>'+t('ڕۆژانی ڕابردوو|الأيام الأخيرة|Recent days')+'</h2><div class="controls" id="period"></div></div><div class="controls" id="metric"></div><p class="muted">'+t('دوا بەهای هەر ڕۆژ. ڕۆژانی بێ تۆمار لە تێکڕادا ناژمێردرێن.|آخر قيمة لكل يوم. الأيام بلا بيانات لا تدخل في المتوسط.|Latest value each day. Averages exclude days without data.')+'</p><div id="summary"></div><div class="plot" id="plot"></div><div id="ends" class="line" dir="ltr"></div><div class="note" id="readout" role="status"></div><div id="inspect" class="controls"></div></section>';
 for(const k of [7,14,30])btn('period',k,()=>{period=k;trends()}).setAttribute('aria-pressed',k===period);
 [mood,sleep,stress].forEach((s,k)=>btn('metric',s,()=>{metric=k;trends()}).setAttribute('aria-pressed',metric===k));
 const key=['mood','sleep','stress'][metric],days=Array.from({length:period},(_,k)=>add(now(),1-period+k)),values=days.map(d=>onDay(d).find(e=>num(e[key]))?.[key]),known=values.filter(num);
 const display=v=>!num(v)?empty:metric===0?moods[v]:v+(metric===1?' '+hours:' / 10');
 const inspect=k=>{
 [...$('plot').children].forEach((b,j)=>b.setAttribute('aria-pressed',k===j));
 $('readout').textContent=fmt(days[k])+' · '+display(values[k]);
 $('inspect').replaceChildren();btn('inspect',t('کردنەوەی ڕۆژ|فتح اليوم|Open day'),()=>{date=days[k];tab=0;render()});
 };
 $('summary').textContent=known.length+' / '+period+' · '+(known.length?metric?t('تێکڕا|المتوسط|Average')+' '+display(Number((known.reduce((a,b)=>a+b,0)/known.length).toFixed(1))):moods.map((s,k)=>[s,known.filter(x=>x===k).length]).filter(x=>x[1]).map(x=>x.join(' × ')).join('  ·  '):empty);
 $('plot').classList.toggle('moodplot',metric===0);
 values.forEach((v,k)=>{
 const b=btn('plot','',()=>inspect(k));b.ariaLabel=b.title=fmt(days[k])+' · '+display(v);
 if(!metric)b.textContent=num(v)?moods[v].split(' ')[0]:'–';
 else{const bar=document.createElement('b');bar.style.height=(num(v)?100*v/(metric===1?24:10):0)+'%';if(!num(v)){bar.style.background='var(--line)';bar.style.minHeight='1px'};b.append(bar)}
 });
 $('ends').innerHTML='<small>'+fmt(days[0])+'</small><small>'+fmt(now())+'</small>';inspect(Math.max(0,values.findLastIndex(num)))
}
const tasks=[
'ئێستا چ هەستێکت هەیە؟ لە کوێی جەستەت هەستی پێ دەکەیت؟|ما شعورك الآن؟ أين تحسّ به في جسمك؟|Name a feeling. Where do you notice it in your body?',
'ئەگەر هاوڕێکەت هەمان بیری ناخۆشی هەبووایە، چیت پێ دەگوت؟|ماذا تقول لصديق تراوده الفكرة المزعجة نفسها؟|What would you tell a friend having the same difficult thought?',
'یەک خولەک بە ئاسایی هەناسە بدە. چیت تێبینی کرد؟ ئەگەر نارەحەت بوویت بوەستە.|لاحظ تنفّسك الطبيعي لدقيقة. توقّف إن شعرت بانزعاج. ماذا لاحظت؟|Notice your natural breathing for a minute. Stop if uncomfortable. What did you notice?',
'نیو کاتژمێر پێش خەو مۆبایلەکەت دابنێ. بۆ سبەی کاتی هەستان دیاری بکە.|ضع الهاتف جانباً قبل النوم بنصف ساعة وحدّد موعد الاستيقاظ.|Put your phone aside half an hour before bed and choose a wake-up time.',
'ئەمڕۆ بۆ چی سوپاسگوزاریت؟ بۆچی؟|ما الشيء الصغير الذي امتننت له اليوم؟ لماذا؟|What small thing did you appreciate today and why?',
'لە هاوڕێیەکی نزیک بپرسە ڕۆژەکەی چۆن بوو.|اسأل صديقاً مقرباً كيف كان يومه.|Ask a close friend how their day went.',
'کام ڕاهێنانی هەفتەکە دووبارە دەکەیتەوە؟|أي تمرين من هذا الأسبوع تودّ تكراره؟|Which practice from this week would you repeat?',
'سێ دەنگی دەوروبەرت بناسەوە. کامیان نزیکترە؟|لاحظ ثلاثة أصوات حولك. أيّها أقرب؟|Notice three sounds around you. Which is closest?',
'کارێکی گەورە بکە بە سێ هەنگاوی بچووک.|قسّم مهمة كبيرة إلى ثلاث خطوات صغيرة.|Break a large task into three small steps.',
'کەی ئەمڕۆ پێویستت بە پشوو بوو؟|متى احتجت إلى استراحة اليوم؟|When did you need a break today?',
'یەک شت بنووسە کە لە دەسەڵاتتدایە.|اكتب شيئاً واحداً تستطيع التحكم به.|Write down one thing within your control.',
'چۆن بە ڕێزەوە نا دەڵێیت؟|كيف تقول لا باحترام؟|Practise saying no respectfully.',
'پێنج خولەک بۆ شتێکی دڵخوازت تەرخان بکە.|خصّص خمس دقائق لشيء تحبه.|Make five minutes for something you enjoy.',
'لە دوو هەفتەدا چیت لە خۆت فێر بوویت؟|ماذا تعلّمت عن نفسك خلال أسبوعين؟|What have these two weeks taught you about yourself?',
'یەک چرکەی ئارام وەسف بکە.|صِف لحظة هادئة.|Describe a quiet moment.',
'کێ دەتوانیت داوای یارمەتی لێ بکەیت؟|ممن تستطيع طلب مساعدة؟|Who could you ask for help?',
'شتێک کە دواخراوە، یەکەم هەنگاوی چییە؟|ما أول خطوة في مهمة أجّلتها؟|What is the first step in a task you postponed?',
'سێ ڕەنگ لە دەوروبەرت بدۆزەوە.|ابحث عن ثلاثة ألوان حولك.|Find three colors nearby.',
'یەک ڕووداو لە لێکدانەوەکەت جیا بکەرەوە.|افصل بين ما حدث وتفسيرك له.|Separate what happened from your interpretation.',
'یەک ڕستەی دڵنەواز بۆ خۆت بنووسە.|اكتب لنفسك جملة لطيفة.|Write yourself one kind sentence.',
'کام کاتی ڕۆژ وزەت زیاتر بوو؟|متى شعرت بأكبر قدر من النشاط؟|At what time did you feel most energetic?',
'هەفتەی داهاتوو چ کارێک کەمتر دەکەیت؟|ما الذي ستقلّله الأسبوع القادم؟|What will you do less of next week?',
'بیر لە شوێنێکی ئارام بکەرەوە. وردەکارییەک بنووسە.|تخيّل مكاناً هادئاً وصِف تفصيلاً منه.|Picture a restful place. Describe one detail.',
'ئەمڕۆ چ شتێکی نوێت فێر بوو؟|ما الشيء الجديد الذي تعلّمته اليوم؟|What new thing did you learn today?',
'کێ گوێی لێ گرتیت؟ چی یارمەتیت دا؟|من استمع إليك؟ ماذا أفادك؟|Who listened to you? What helped?',
'پێش وەڵامدانەوە کەمێک بوەستە. چی گۆڕا؟|تمهّل قبل الرد. ما الذي تغيّر؟|Pause before replying. What changed?',
'یەک سەرکەوتنی بچووک تۆمار بکە.|سجّل نجاحاً صغيراً.|Record a small success.',
'سبەی کەی کات بۆ خۆت تەرخان دەکەیت؟|متى ستخصّص وقتاً لنفسك غداً؟|When will you make time for yourself tomorrow?',
'کام عادت دەتەوێت بەردەوام بێت؟|أي عادة تريد الاستمرار بها؟|Which habit would you like to continue?',
'نامەیەک بۆ خۆت لە مانگی داهاتوو بنووسە.|اكتب رسالة لنفسك تقرؤها الشهر القادم.|Write a letter to open next month.'
];
let transient={};
function program(){
 const key=programKey(length);let raw,done;
 try{raw=localStorage.getItem(key);done=new Set(raw===null?transient[length]||[]:read(key).filter(x=>x>=0&&x<length))}catch{say(err);return}
 screen.innerHTML='<section class="card"><h2>'+t('بەرنامەی ڕۆژانە|برنامج يومي|Daily program')+'</h2><div class="controls" id="plans"></div><p>'+t('هەمان ڕاهێنان بە درێژیی جیاواز. پێشکەوتنی ٧ ڕۆژ لەگەڵ بەرنامە کوردییەکە هاوبەشە.|تمارين متدرّجة بأطوال مختلفة. يتشارك برنامج الأسبوع تقدّمه المحفوظ مع التحدّي الكردي.|Choose how far to follow the same sequence. The seven-day plan shares saved progress with the Sorani challenge.')+'</p><label><input type="checkbox" id="remember"> '+t('پێشکەوتنی ئەم بەرنامەیە بپارێزە|حفظ تقدّم هذا البرنامج في المتصفح|Remember this plan’s progress in this browser')+'</label><p id="count"></p><progress id="bar" aria-labelledby="count"></progress><div id="steps"></div><div class="note" id="task"></div><div class="controls" id="actions"></div></section>';
 $('remember').checked=raw!==null;
 function write(){
 try{
 if($('remember').checked)localStorage.setItem(key,JSON.stringify([...done]));else localStorage.removeItem(key);
 transient[length]=[...done];program()
 }catch{say(err)}
 }
 $('remember').onchange=()=>{if(!$('remember').checked&&!confirm(t('پێشکەوتنی پاشەکەوتکراو بسڕیتەوە؟|حذف التقدّم المحفوظ؟|Remove saved progress?'))){$('remember').checked=true;return}write()};
 for(const k of [7,14,30])btn('plans',k+' '+t('ڕۆژ|يوم|days'),()=>{length=k;step=0;program()}).setAttribute('aria-pressed',k===length);
 $('count').textContent=done.size+' / '+length+(done.size===length?' ✓':'');$('bar').max=length;$('bar').value=done.size;
 for(let j=0;j<length;j++)btn('steps',(j+1)+(done.has(j)?' ✓':''),()=>{step=j;program()},done.has(j)?'done':'').setAttribute('aria-pressed',step===j);
 $('task').textContent=(step+1)+' · '+t(tasks[step]);
 btn('actions',done.has(step)?t('لابردنی نیشانە|إلغاء الإنجاز|Undo completion'):t('تەواو بوو|تمّ الإنجاز|Mark complete'),()=>{if(done.has(step))done.delete(step);else done.add(step);write()},'go');
 if(done.size<length)btn('actions',t('دواتر|التالي|Next unfinished'),()=>{do{step=(step+1)%length}while(done.has(step));program()});
 btn('actions',t('لە ڕۆژنامچەدا بنووسە|اكتب في اليوميات|Journal with this prompt'),()=>{date=now();tab=0;entryPrompt=step;render();editor();$('dayCard').scrollIntoView()});
 if(done.size)btn('actions',t('دەستپێکردنەوە|إعادة البدء|Restart'),()=>{if(confirm(t('پێشکەوتنی ئەم بەرنامەیە بسڕیتەوە؟|مسح تقدّم هذا البرنامج؟|Reset this plan?'))){done.clear();step=0;write()}})
}
function reminder(){
 const neutral=t('کاتێک بۆ خۆم|وقت لنفسي|Time for myself');
 screen.innerHTML='<section class="card"><h2>'+neutral+'</h2><p>'+t('فایلەکە بۆ ڕۆژژمێرەکەت زیاد بکە. بیرهێنانەوەی ڕۆژانە بۆ ٣٠ ڕۆژە، بەبێ تێبینی و هەست. کەسانی تری ڕۆژژمێری هاوبەش دەیبینن. ئاگادارکردنەوە و سڕینەوە لە ڕۆژژمێرەکەتە.|أضف الملف إلى تقويمك لتذكير يومي لمدة ٣٠ يوماً بلا ملاحظات أو بيانات مزاج. قد يظهر لمستخدمي التقويم المشترك. تحكّم بالتنبيهات والحذف من التقويم.|Import the file into your calendar for 30 daily reminders. The title is shown above. No journal data is included. Shared calendar users may see the event. Manage alerts or delete the series in your calendar app.')+'</p><label>'+t('کاتی ناوخۆیی|الوقت المحلّي|Local time')+'<input type="time" id="time" value="20:00"></label><a id="reminder" download="personal-time.ics">'+t('داگرتنی فایل|تنزيل ملف التقويم|Download calendar file')+'</a></section>';
 function build(){
 if(url)URL.revokeObjectURL(url);$('reminder').hidden=!$('time').value;if(!$('time').value)return;
 const [h,m]=$('time').value.split(':').map(Number),d=new Date();d.setHours(h,m,0,0);if(d<=new Date())d.setDate(d.getDate()+1);
 const pad=x=>String(x).padStart(2,'0'),stamp=d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'T'+pad(h)+pad(m)+'00';
 const data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Personal//Calendar//EN','BEGIN:VEVENT','UID:'+Date.now()+'@personal.local','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART:'+stamp,'DURATION:PT10M','RRULE:FREQ=DAILY;COUNT=30','SUMMARY:'+neutral,'CLASS:PRIVATE','BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0M','DESCRIPTION:'+neutral,'END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
 url=URL.createObjectURL(new Blob([data],{type:'text/calendar;charset=utf-8'}));$('reminder').href=url
 }
 $('time').oninput=build;build()
}
})();
