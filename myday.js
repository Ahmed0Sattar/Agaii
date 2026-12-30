// My Day inside the daily screen: three priorities, a focus timer and four habits.
// Everything stays in this browser, and only after the person ticks a "remember" box.
(()=>{
'use strict';
const dg=v=>document.documentElement.lang==='en'?String(v):String(v).replace(/\d/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]);
const $=id=>document.getElementById(id),langs=['ckb','ar','en'],key='agaii.day.v1',habitKey='agaii.habits.v1',root=document.documentElement;
if(!$('myday'))return;
let i=0,tab=0,slot=-1,minutes=5,left=300,end=0,plan={},keep=false;
const t=s=>s.split('|')[i],blank=()=>Array.from({length:3},()=>({text:'',done:false}));
function date(offset=0){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+offset);return d}
const day=k=>date(k).toDateString();
let today=day(0);
function rows(k=tab){return plan[day(k)]??=blank()}
function warn(){$('warning').textContent=t('گۆڕانکاری لە بیرگەی وێبگەڕ سەرکەوتوو نەبوو.|تعذر تحديث بيانات المتصفح.|Could not update browser storage. Check browser settings.')}
function persist(){
 for(const k of Object.keys(plan))if(![-1,0,1].some(o=>day(o)===k))delete plan[k];
 if(!keep)return;
 try{localStorage.setItem(key,JSON.stringify({plan,today,minutes,left,end,slot}));window.summary28?.refresh();$('warning').textContent=''}
 catch{warn()}
}
try{
 const saved=JSON.parse(localStorage.getItem(key));
 if(saved?.plan){
 keep=true;
 for(let k of [-1,0,1]){
 const a=saved.plan[day(k)];
 if(Array.isArray(a)&&a.length===3&&a.every(v=>typeof v?.text==='string'&&typeof v.done==='boolean'))plan[day(k)]=a
 }
 if(saved.today===today&&[5,10,25].includes(saved.minutes)&&Number.isFinite(saved.left)&&Number.isFinite(saved.end)){
 minutes=saved.minutes;left=saved.left;end=saved.end;slot=[0,1,2].includes(saved.slot)?saved.slot:-1
 }
 }
}catch{}
$('keep').checked=keep;
$('keep').onchange=()=>{
 if($('keep').checked){keep=true;try{localStorage.removeItem('agaii.day.off')}catch{}persist()}
 else try{localStorage.removeItem(key);localStorage.setItem('agaii.day.off','1');keep=false;window.summary28?.refresh();$('warning').textContent=''}catch{$('keep').checked=true;warn()}
};
function button(box,text,fn,active){
 const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;
 if(active!==undefined)b.setAttribute('aria-pressed',String(active));box.append(b);return b
}
function reset(){left=minutes*60;end=0}
function time(){
 if(end){
 left=Math.max(0,Math.ceil((end-Date.now())/1000));
 if(!left){end=0;persist()}
 }
 $('time').textContent=[Math.floor(left/60),left%60].map(x=>String(x).padStart(2,'0')).join(':');
 $('bell').textContent=left?'':t('کات تەواو بوو. پشوویەک بدە.|انتهى الوقت. خذ استراحة.|Time’s up. Take a break.');
 $('run').textContent=end?t('ڕاگرتن|إيقاف مؤقت|Pause'):!left?t('دووبارە|مرة أخرى|Again'):left===minutes*60?t('دەستپێکردن|ابدأ|Start'):t('بەردەوام بە|تابع|Resume');
 for(const b of $('length').children)b.disabled=!!end
}
function clock(){
 $('clock').hidden=!!tab;
 $('target').textContent=rows(0)[slot]?.text.trim()||t('کاتی سەرنج|وقت التركيز|Focus time');
 $('length').replaceChildren();
 for(let m of [5,10,25])button($('length'),dg(m)+t(' خولەک| د| min'),()=>{if(m!==minutes){minutes=m;reset();clock();persist()}},minutes===m);
 time()
}
$('run').onclick=()=>{
 if(end){time();end=0}else{if(!left)reset();end=Date.now()+left*1000}
 time();persist()
};
$('reset').onclick=()=>{reset();time();persist()};

const habits=['کەمێک جووڵام بە پێی توانام|تحرّكت بما يناسبني|Moved in a way that suited me','پشووم لە شاشە دا|أخذت استراحة من الشاشة|Took a screen break','پەیوەندیم بە کەسێکەوە کرد|تواصلت مع شخص|Connected with someone','کاتم بۆ خۆم تەرخان کرد|خصصت وقتاً لنفسي|Made time for myself'];
let marks=habits.map(()=>false),rem=false;
function initHabits(){
 marks=habits.map(()=>false);rem=false;
 try{
 const h=JSON.parse(localStorage.getItem(habitKey));
 if(h&&Array.isArray(h.marks)&&h.marks.length===4&&h.marks.every(x=>typeof x==='boolean')){
 rem=true;if(h.date===today)marks=h.marks
 }
 }catch{}
 $('saveHabits').checked=rem
}
function storeHabits(){
 try{
 if(rem){localStorage.removeItem('agaii.habits.off');localStorage.setItem(habitKey,JSON.stringify({date:today,marks}))}
 else{localStorage.removeItem(habitKey);localStorage.setItem('agaii.habits.off','1')}
 window.summary28?.refresh();
 $('habitWarn').textContent=''
 }catch{rem=!rem;$('saveHabits').checked=rem;$('habitWarn').textContent=t('پاشەکەوتکردن سەرکەوتوو نەبوو.|تعذر تحديث الحفظ.|Could not update saved habits.')}
}
$('saveHabits').onchange=()=>{rem=$('saveHabits').checked;storeHabits()};
function habitCount(){$('habitCount').textContent=t('عادەتەکان |العادات |Habits ')+marks.filter(Boolean).length+' / 4'}
function drawHabits(){
 $('checks').replaceChildren();
 habits.forEach((s,j)=>{
 const label=document.createElement('label'),b=document.createElement('input');b.type='checkbox';b.checked=marks[j];
 b.onchange=()=>{marks[j]=b.checked;if(rem)storeHabits();habitCount()};
 label.append(b,t(s));$('checks').append(label)
 });
 habitCount()
}
function progress(){
 const a=rows(),count=a.filter(v=>v.done).length;
 const p=$('plan').querySelector('progress');p.value=count;p.setAttribute('aria-label',t('تەواوکراو|مكتمل|Completed'));
 $('stamp').textContent=(i?date(tab).toLocaleDateString(['ckb-IQ','ar-IQ','en-GB'][i],{day:'numeric',month:'short'}):String(date(tab).getDate()).replace(/\d/g,n=>'٠١٢٣٤٥٦٧٨٩'[n])+'ی '+'کانوونی دووەم|شوبات|ئازار|نیسان|ئایار|حوزەیران|تەممووز|ئاب|ئەیلوول|تشرینی یەکەم|تشرینی دووەم|کانوونی یەکەم'.split('|')[date(tab).getMonth()])+' · '+dg(count)+' / '+dg(3)+' '+t('تەواوکراو|مكتمل|done')
}
function draw(note=''){
 $('message').textContent=note;$('days').replaceChildren();$('tasks').replaceChildren();
 [t('ئەمڕۆ|اليوم|Today'),t('سبەی|غداً|Tomorrow')].forEach((v,j)=>button($('days'),v,()=>{tab=j;draw()},tab===j));
 const box=$('tasks');
 function move(source,j,to){
 const dest=rows(to),free=dest.findIndex(x=>!x.text.trim());
 if(free<0){$('message').textContent=t('هەرسێ شوێنەکە پڕن.|الأماكن الثلاثة مشغولة.|All three spaces are full.');return}
 dest[free]=rows(source)[j];rows(source)[j]=blank()[0];
 if(!source&&slot===j){slot=-1;reset()}
 persist();draw(to?t('گوازرایەوە بۆ سبەی.|نُقلت إلى الغد.|Moved to tomorrow.'):t('گوازرایەوە بۆ ئەمڕۆ.|نُقلت إلى اليوم.|Moved to today.'))
 }
 rows().forEach((v,j)=>{
 const line=document.createElement('div'),check=document.createElement('input'),field=document.createElement('input'),tools=document.createElement('div');
 line.className='task';tools.className='tools';check.type='checkbox';check.checked=v.done;field.type='text';field.dir='auto';field.maxLength=120;field.value=v.text;field.autocomplete='off';
 field.placeholder=[t('چی گرنگترە؟|ما الأهم؟|What matters most?'),t('ئەرکێکی بچووک|مهمة صغيرة|One small task'),t('ئەگەر کات ما|إذا بقي وقت|If there’s time')][j];
 field.setAttribute('aria-label',field.placeholder);check.setAttribute('aria-label',t('تەواوکردنی ئەرکی |إكمال المهمة |Complete task ')+(j+1));
 line.append(check,field);box.append(line,tools);
 function sync(){
 const empty=!v.text.trim();tools.hidden=empty||v.done;check.disabled=empty||!!tab;
 if(!tab&&slot===j){if(empty||v.done){slot=-1;tools.children[0].setAttribute('aria-pressed','false');reset()}clock()}
 progress()
 }
 field.oninput=()=>{v.text=field.value;if(!v.text.trim()){check.checked=v.done=false}sync();persist()};
 check.onchange=()=>{v.done=check.checked;sync();persist()};
 if(!tab)button(tools,t('سەرنج لەسەر ئەمە|ركّز عليها|Focus on this'),()=>{
 if(slot!==j){slot=j;reset();persist();draw()}
 $('run').focus()
 },slot===j);
 button(tools,tab?t('بۆ ئەمڕۆ|إلى اليوم|Move to today'):t('بۆ سبەی|إلى الغد|Move to tomorrow'),()=>move(tab,j,1-tab));
 sync()
 });
 if(!tab)rows(-1).forEach((v,j)=>{if(v.text.trim()&&!v.done)button(box,t('لە دوێنێوە زیاد بکە · |أضف من الأمس · |Bring back from yesterday · ')+v.text,()=>move(-1,j,0))});
 clock();progress()
}
function show(){
 i=Math.max(0,langs.indexOf(root.lang));
 const labels={
 dayTitle:'ڕۆژی من|يومي|My Day',
 dayHint:'سێ ئەرک، کاتێکی سەرنج و چوار عادەتی بچووک. هەر کاتێک بتەوێت بەکاریان بهێنە.|ثلاث مهام ووقت للتركيز وأربع عادات صغيرة. استخدمها متى شئت.|Three tasks, a focus timer and four small habits. Use them whenever you like.',
 toPlan:'ڕۆژی من: ئەرک و عادەتەکان ↓|يومي: المهام والعادات ↓|My Day: tasks and habits ↓',
 priorities:'ئەرکەکان و کاتی سەرنج|الأولويات ووقت التركيز|Priorities and focus',
 save:'پلانەکەم لەم وێبگەڕەدا بپارێزە|احفظ خطتي في هذا المتصفح|Remember my plan in this browser',
 privacy:'بەبێ پاشەکەوتکردن، بە نوێکردنەوەی پەڕەکە پلانەکەت دەسڕێتەوە. ئەگەر بیپارێزیت، بەکارهێنەرانی ئەم وێبگەڕە دەیبینن. بۆ سڕینەوە نیشانەکە لابەرە.|بدون الحفظ تختفي الخطة عند تحديث الصفحة. يمكن لمستخدمي المتصفح رؤية الخطة المحفوظة. ألغِ التحديد لحذف النسخة.|Refreshing clears an unsaved plan. Anyone using this browser can see a saved plan. Uncheck to remove the saved copy.',
 reset:'سەرلەنوێ|إعادة ضبط|Reset',
 habitTitle:'عادەتەکانی ئەمڕۆ|عادات اليوم|Today’s habits',
 saveLabel:'نیشانەکان لەم وێبگەڕە بپارێزە|احفظ العلامات في هذا المتصفح|Remember checks in this browser'
 };
 for(const [k,v] of Object.entries(labels))if($(k))$(k).textContent=t(v);
 drawHabits();draw()
}
function tick(){if(today!==day(0)){today=day(0);slot=-1;tab=0;reset();initHabits();drawHabits();draw();persist()}else if(end)time()}
window.addEventListener('storage',e=>{
 if((e.key===key||e.key===null)&&keep){
 keep=$('keep').checked=false;
 $('warning').textContent=t('پلانەکە لە پەڕەیەکی تر گۆڕا. پاشەکەوتکردن وەستا.|تغيرت الخطة في صفحة أخرى. توقف الحفظ.|The plan changed in another tab. Saving paused. Reload for that version or re-enable saving to keep this one.')
 }
});
document.addEventListener('agaii:lang',show);
initHabits();show();persist();setInterval(tick,500);document.addEventListener('visibilitychange',tick);window.addEventListener('pageshow',tick)
})();
