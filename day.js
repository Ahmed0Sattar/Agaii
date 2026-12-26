(()=>{
'use strict';
const $=id=>document.getElementById(id),langs=['ckb','ar','en'],key='agaii.day.v1',root=document.documentElement;
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang'))),tab=0,slot=-1,minutes=5,left=300,end=0,plan={},keep=true;
const t=s=>s.split('|')[i], blank=()=>Array.from({length:3},()=>({text:'',done:false}));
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
 if(localStorage.getItem('agaii.day.off')==='1')keep=false;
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
}catch{warn()}
$('keep').checked=keep;
$('keep').onchange=()=>{
 if($('keep').checked){keep=true;try{localStorage.removeItem('agaii.day.off')}catch{}persist()}
 else try{localStorage.removeItem(key);localStorage.setItem('agaii.day.off','1');keep=false;window.summary28?.refresh();$('warning').textContent=''}catch{$('keep').checked=true;warn()}
};
function button(box,text,fn,active){
 const b=document.createElement('button');b.textContent=text;b.onclick=fn;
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
 for(let m of [5,10,25])button($('length'),m+t(' خولەک| د| min'),()=>{if(m!==minutes){minutes=m;reset();clock();persist()}},minutes===m);
 time()
}
$('run').onclick=()=>{
 if(end){time();end=0}else{if(!left)reset();end=Date.now()+left*1000}
 time();persist()
};
$('reset').onclick=()=>{reset();time();persist()};
const moods=[
'😊 دڵخۆشم|😊 سعيد|😊 Happy','😢 دڵتەنگم|😢 حزين|😢 Sad','😟 نیگەرانم|😟 قلق|😟 Worried','😠 تووڕەم|😠 غاضب|😠 Angry','😴 ماندووم|😴 متعب|😴 Tired','😔 تەنیام|😔 وحيد|😔 Lonely','🤔 پڕبیرم|🤔 مشغول البال|🤔 Preoccupied'];
const tips=[
'چی ئەمڕۆ دڵخۆشی کردیت؟ یەک وردەکاری بۆ هاوڕێیەک بگێڕەوە.|ما الذي أسعدك اليوم؟ شارك صديقاً بتفصيل صغير من اللحظة.|What made today feel good? Tell a friend one small detail about that moment.',
'هەنگاوێکی بچووک هەڵبژێرە. ئەگەر دەتەوێت قسە بکەیت، بنووسە «کاتت هەیە کەمێک گوێم لێ بگریت؟»|اختر خطوة صغيرة. إذا أردت الحديث، جرّب «هل عندك وقت تسمعني قليلاً؟»|Pick a small step. If you want company, try “Do you have a few minutes to listen?”',
'چی لە دەستی تۆدایە؟ تەنها یەک هەنگاو لە لیستەکەت بنووسە.|ما الذي تستطيع التحكم فيه الآن؟ أضف خطوة واحدة منه إلى قائمتك.|What’s within your control right now? Put one action you can take on your list.',
'پێش ناردنی وەڵام، پشوویەک بدە. کاتێک ئامادە بوویت بڵێ چی ڕوویدا و چیت دەوێت.|تمهّل قبل إرسال الرد. حين تكون مستعداً، صف ما حدث وما تحتاجه.|Pause before sending that reply. When you’re ready, describe what happened and what you need.',
'پشوو بدە. ئەگەر ئەرکێک دەتوانێت چاوەڕێ بکات، بیگوازەوە بۆ سبەی.|خذ استراحة. إن كانت هناك مهمة يمكن أن تنتظر، انقلها إلى الغد.|Take a break. If a task can wait, move it to tomorrow.',
'بۆ کەسێکی متمانەپێکراو بنووسە «ئەمڕۆ بیرم لێکردیتەوە، چۆنیت؟»|راسل شخصاً تثق به «خطرت على بالي اليوم، كيف حالك؟»|Try a short message to someone you trust. “I thought of you today. How are you?”',
'یەک شت هەڵبژێرە و پێنج خولەکی پێ بدە. ئەوانی تر بۆ دواتر بنووسە.|اختر شيئاً واحداً لخمس دقائق واكتب الباقي لوقت لاحق.|Give one thing five minutes. Write the others down for later.'];
const habits=['کەمێک جووڵام بە پێی توانام|تحرّكت بما يناسبني|Moved in a way that suited me','پشووم لە شاشە دا|أخذت استراحة من الشاشة|Took a screen break','پەیوەندیم بە کەسێکەوە کرد|تواصلت مع شخص|Connected with someone','کاتم بۆ خۆم تەرخان کرد|خصصت وقتاً لنفسي|Made time for myself'];
const questions=[
'چی ئەمڕۆت کەمێک ئاسانتر کرد؟|ما الذي جعل يومك أسهل قليلاً؟|What made today a little easier?',
'سبەی دەتەوێت چی دووبارە بکەیتەوە؟|ماذا تريد أن تكرر غداً؟|What would you like to repeat tomorrow?',
'چی دەتوانێت تا سبەی چاوەڕێ بکات؟|ما الذي يمكن أن ينتظر حتى الغد؟|What can wait until tomorrow?',
'کام ساتت دەوێت لەبیرت بمێنێت؟|أي لحظة تريد أن تتذكرها؟|Which moment would you like to remember?',
'ئەمڕۆ لە چی هەوڵت دا، تەنانەت ئەگەر تەواو نەبوو؟|فيمَ بذلت جهداً اليوم حتى لو لم تكمله؟|What did you put effort into, even if it’s unfinished?'];
const journalKey='agaii.journal.v1',habitKey='agaii.habits.v1';
let mood=null,marks=habits.map(()=>false),rem=true,q19=0;
function init19(){
 mood=null;marks=habits.map(()=>false);rem=true;
 const d=date();q19=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)%questions.length;
 try{
 if(localStorage.getItem('agaii.habits.off')==='1')rem=false;
 const h=JSON.parse(localStorage.getItem(habitKey));
 if(h&&Array.isArray(h.marks)&&h.marks.length===4&&h.marks.every(x=>typeof x==='boolean')){
 rem=true;if(h.date===today)marks=h.marks
 }
 }catch{}
 $('saveHabits').checked=rem
}
function store19(){
 try{
 if(rem){localStorage.removeItem('agaii.habits.off');localStorage.setItem(habitKey,JSON.stringify({date:today,marks}))}
 else{localStorage.removeItem(habitKey);localStorage.setItem('agaii.habits.off','1')}
 window.summary28?.refresh();
 $('habitWarn').textContent=''
 }catch{rem=!rem;$('saveHabits').checked=rem;$('habitWarn').textContent=t('پاشەکەوتکردن سەرکەوتوو نەبوو.|تعذر تحديث الحفظ.|Could not update saved habits.')}
}
function recap(){
 const a=rows(0).filter(x=>x.text.trim()),b=a.filter(x=>x.done).length;
 $('recap').textContent=(a.length?t('ئەرکی تەواوکراو |مهام مكتملة |Tasks completed ')+b+' / '+a.length+' · ':'')+t('عادەتەکان |عادات |Habits ')+marks.filter(Boolean).length+' / 4'
}
function moodView(){
 $('feel').replaceChildren();
 moods.forEach((s,j)=>button($('feel'),t(s),()=>{$('notice19').textContent='';mood=mood===j?null:j;moodView();$('feel').children[j].focus()},mood===j));
 $('tip').textContent=mood===null?'':t(tips[mood]);
 $('useMood').hidden=mood!==null
}
function read19(){
 const a=JSON.parse(localStorage.getItem(journalKey)||'[]');
 if(!Array.isArray(a)||a.some(e=>!e||!Number.isSafeInteger(e.id)||!Number.isFinite(+new Date(e.id))||typeof e.note!=='string'||!(e.mood===null||Number.isInteger(e.mood)&&moods[e.mood])))throw Error();
 return a
}
$('useMood').onclick=()=>{
 try{
 const last=read19().filter(e=>e.mood!==null&&new Date(e.id).toDateString()===today).sort((a,b)=>b.id-a.id)[0];
 if(last){mood=last.mood;moodView()}else $('tip').textContent=t('ئەمڕۆ هەستێک تۆمار نەکراوە.|لا يوجد مزاج مسجل اليوم.|No mood logged today.')
 }catch{warn()}
};
$('saveHabits').onchange=()=>{rem=$('saveHabits').checked;store19()};
$('another').onclick=()=>{q19=(q19+1)%questions.length;$('prompt').textContent=t(questions[q19])};
$('record').onclick=()=>{
 const note=$('reflection').value.trim();
 if(!note&&mood===null){$('notice19').textContent=t('هەستێک هەڵبژێرە یان بنووسە.|اختر مزاجاً أو اكتب ملاحظة.|Choose a mood or write a note.');return}
 try{
 const all=read19();let id=Date.now();while(all.some(e=>e.id===id))id++;
 all.unshift({id,mood,note,sleep:null,stress:null});localStorage.setItem(journalKey,JSON.stringify(all));
 $('reflection').value='';mood=null;moodView();$('notice19').textContent=t('لە ڕۆژنامچە پاشەکەوت کرا.|تم الحفظ في اليوميات.|Saved to your journal.')
 }catch{$('notice19').textContent=t('پاشەکەوت نەکرا.|لم يتم الحفظ.|Could not save this entry.')}
};
function render19(){
 const labels={
 hint:'بە هەستەکەت دەست پێ بکە و بە یەک دێڕ ڕۆژەکەت کۆتایی پێ بهێنە.|ابدأ بمزاجك واختتم يومك بسطر واحد.|Check in now and close the day with one line.',
 jp:'پلان|خطتي|Plan',jh:'عادەتەکان|عاداتي|Habits',je:'ئێوارە|المساء|Evening',
 ask:'ئێستا هەستت چۆنە؟|كيف تشعر الآن؟|How do you feel right now?',
 useMood:'هەستی ئەمڕۆم لە ڕۆژنامچە پیشان بدە|اعرض مزاج اليوم من يومياتي|Show today’s mood from my journal',
 priorities:'ئەرکەکان و کاتی سەرنج|الأولويات ووقت التركيز|Priorities and focus',
 save:'پلانەکەم لەم وێبگەڕەدا بپارێزە|احفظ خطتي في هذا المتصفح|Remember my plan in this browser',
 habitTitle:'عادەتەکانی ئەمڕۆ|عادات اليوم|Today’s habits',
 saveLabel:'نیشانەکان لەم وێبگەڕە بپارێزە|احفظ العلامات في هذا المتصفح|Remember checks in this browser',
 review:'پێداچوونەوەی ئێوارە|مراجعة المساء|Evening reflection',prompt:questions[q19],
 another:'پرسیارێکی تر|سؤال آخر|Another question',
 private:'هەست و تێبینی تەنها بە دوگمەی خوارەوە پاشەکەوت دەبن. بەکارهێنەرانی ئەم وێبگەڕە دەتوانن تۆمارەکان ببینن.|يُحفظ المزاج والملاحظة فقط بالزر أدناه. يمكن لمستخدمي هذا المتصفح قراءة اليوميات.|Only the button below saves your selected mood and note. Others using this browser can read saved entries.',
 record:'زیادکردن بۆ ڕۆژنامچە|أضف إلى اليوميات|Add to journal',journal:'ڕۆژنامچە|يومياتي|Open journal'
 };
 for(const [k,v] of Object.entries(labels))$(k).textContent=t(v);
 $('journal').href='wellness.html?lang='+langs[i];
 $('checks').replaceChildren();
 habits.forEach((s,j)=>{
 const label=document.createElement('label'),b=document.createElement('input');b.type='checkbox';b.checked=marks[j];
 b.onchange=()=>{marks[j]=b.checked;if(rem)store19();recap()};
 label.append(b,t(s));$('checks').append(label)
 });
 $('notice19').textContent='';moodView();recap()
}
$('reflection').oninput=()=>{$('notice19').textContent=''};init19();
function progress(){
 recap();
 const a=rows(),count=a.filter(v=>v.done).length;
 const p=document.querySelector('progress');p.value=count;p.setAttribute('aria-label',t('تەواوکراو|مكتمل|Completed'));
 $('stamp').textContent=date(tab).toLocaleDateString(['ckb-IQ','ar-IQ','en-GB'][i],{day:'numeric',month:'short'})+' · '+count+' / 3 '+t('تەواوکراو|مكتمل|done')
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
 root.lang=langs[i];root.dir=i===2?'ltr':'rtl';$('home').href=['./','ar.html','en.html'][i];
 document.querySelectorAll('nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(j===i));b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]);show()}});
 $('title').textContent=t('ڕۆژی من|يومي|My Day');document.title=$('title').textContent+' · Agaii';
 $('hint').textContent=t('بە یەک ئەرک دەست پێ بکە. پێنج خولەک سەرنجی بدەرێ.|ابدأ بمهمة واحدة وامنحها خمس دقائق.|Start with one task. Give it five minutes.');
 $('reset').textContent=t('سەرلەنوێ|إعادة ضبط|Reset');$('run').className='go';
 $('save').textContent=t('لە ئەم وێبگەڕەدا بیپارێزە|احفظ في هذا المتصفح|Remember in this browser');
 $('privacy').textContent=t('بەبێ پاشەکەوتکردن، بە نوێکردنەوەی پەڕەکە پلانەکەت دەسڕێتەوە. ئەگەر بیپارێزیت، بەکارهێنەرانی ئەم وێبگەڕە دەیبینن. بۆ سڕینەوە نیشانەکە لابەرە.|بدون الحفظ تختفي الخطة عند تحديث الصفحة. يمكن لمستخدمي المتصفح رؤية الخطة المحفوظة. ألغِ التحديد لحذف النسخة.|Refreshing clears an unsaved plan. Anyone using this browser can see a saved plan. Uncheck to remove the saved copy.');
 $('weekly').href='weekly.html?lang='+langs[i];$('weekly').textContent=t('هەفتەکەم|أسبوعي|My weekly insights');
 $('practice').href='today.html?lang='+langs[i];$('practice').textContent=t('پشوویەکی کورت · ڕاهێنانی ئەمڕۆ|استراحة قصيرة · تمرين اليوم|Take a break · Daily practice');
 render19();draw()
}
function tick(){if(today!==day(0)){today=day(0);slot=-1;tab=0;reset();init19();render19();draw();persist()}else if(end)time()}
window.addEventListener('storage',e=>{
 if((e.key===key||e.key===null)&&keep){
 keep=$('keep').checked=false;
 $('warning').textContent=t('پلانەکە لە پەڕەیەکی تر گۆڕا. پاشەکەوتکردن وەستا.|تغيرت الخطة في صفحة أخرى. توقف الحفظ.|The plan changed in another tab. Saving paused. Reload for that version or re-enable saving to keep this one.')
 }
});
show();persist();setInterval(tick,500);document.addEventListener('visibilitychange',tick);window.addEventListener('pageshow',tick)
})();
