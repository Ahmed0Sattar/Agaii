(()=>{
const $=id=>document.getElementById(id),root=document.documentElement,langs=['ckb','ar','en'],box=$('report'),history28=window.summary28;
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang'))),open=false,stamp='';
const t=s=>s.split('|')[i],moods=['😊 دڵخۆش|😊 سعيد|😊 Happy','😢 دڵتەنگ|😢 حزين|😢 Sad','😟 نیگەران|😟 قلق|😟 Worried','😠 تووڕە|😠 غاضب|😠 Angry','😴 ماندوو|😴 متعب|😴 Tired','😔 تەنیا|😔 وحيد|😔 Lonely','🤔 پڕبیر|🤔 مشغول البال|🤔 Preoccupied'];
const habits=['جووڵە|الحركة|Movement','پشوو لە شاشە|استراحة من الشاشة|Screen break','پەیوەندی|تواصل|Connection','کات بۆ خۆم|وقت لنفسي|Time for myself'];
function el(p,tag,v,cls){const e=document.createElement(tag);if(v!==undefined)e.textContent=v;if(cls)e.className=cls;p.append(e);return e}
function read(k){return JSON.parse(localStorage.getItem(k)||'null')}
function summarize(){
 const {days,rows,enabled}=history28.collect(),journal=read('agaii.journal.v1')||[],practice=read('agaii.today.v1')?.days||[];
 if(!Array.isArray(journal)||!Array.isArray(practice))throw Error();
 const week=days.map(d=>{
 const k=d.toDateString(),entry=journal.filter(e=>Number.isSafeInteger(e?.id)&&Number.isInteger(e.mood)&&moods[e.mood]&&new Date(e.id).toDateString()===k).sort((a,b)=>b.id-a.id)[0];
 return {d,...rows[k],mood:entry?.mood,practice:practice.includes(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
 });
 const logs=week.filter(x=>x.mood!==undefined),checks=week.filter(x=>x.marks),plans=week.filter(x=>x.counts),done=plans.reduce((s,x)=>s+x.counts[0],0),total=plans.reduce((s,x)=>s+x.counts[1],0),exercises=week.filter(x=>x.practice).length;
 const a=el(box,'article'),title=t('حەوت ڕۆژی ڕابردوو|آخر سبعة أيام|Last seven days');
 el(a,'h2',title);
 if(!logs.length&&!checks.length&&!total&&!exercises)el(a,'p',t('هێشتا تۆمارێک نییە. لە ڕۆژی من یەک ئەرک پاشەکەوت بکە یان هەستێک زیاد بکە بۆ ڕۆژنامچە.|لا سجلات بعد. احفظ مهمة في يومي أو أضف مزاجاً إلى يومياتك.|No records yet. Save a task in My Day or add a mood to your journal.'));
 const table=el(a,'table'),head=el(el(table,'thead'),'tr'),body=el(table,'tbody');table.setAttribute('aria-label',title);
 for(const h of ['ڕۆژ|اليوم|Date','هەست|المزاج|Mood','عادەت|عادات|Habits','ئەرک|مهام|Tasks','ڕاهێنان|تمرين|Practice'])el(head,'th',t(h)).scope='col';
 for(const x of week){
 const row=el(body,'tr');el(row,'th',(x.d.getDate()+'/'+(x.d.getMonth()+1))+'').scope='row';row.children[0].dir='ltr';
 const mood=moods[x.mood]?t(moods[x.mood]):'—';const cell=el(row,'td',mood.split(' ')[0]);cell.setAttribute('aria-label',mood);cell.title=mood;
 el(row,'td',x.marks?x.marks.filter(Boolean).length+'/4':'—').dir='ltr';el(row,'td',x.counts?x.counts.join('/'):'—').dir='ltr';el(row,'td',x.practice?'✓':'—')
 }
 el(a,'small',t('ڕۆژ/مانگ · هەر ڕۆژێک دوا هەستی تۆمارکراو دەردەکەوێت. — واتە تۆمار نییە.|يوم/شهر · يظهر آخر مزاج مسجّل لكل يوم. — يعني لا سجل.|Day/month · Latest mood logged each day. A dash means no saved record.'));
 if(logs.length){
 const m=el(a,'p');el(m,'b',t('هەستەکان · |المزاج · |Mood days · '));m.append(moods.map((v,j)=>{const n=logs.filter(x=>x.mood===j).length;return n?t(v)+' × '+n:''}).filter(Boolean).join(' · '))
 }
 if(total)el(a,'p',t('ئەرکی تەواوکراو|مهام مكتملة|Tasks completed')+' · '+done+' / '+total+' · '+plans.length+t(' ڕۆژی تۆمارکراو| أيام مسجلة| days with plans'));
 if(exercises)el(a,'p',t('ڕۆژانی ڕاهێنان|أيام التمرين|Practice days')+' · '+exercises);
 const byHabit=habits.map((_,j)=>checks.filter(x=>x.marks[j]).length);
 if(checks.length){
 el(a,'h2',t('عادەت لە ڕۆژە تۆمارکراوەکاندا|العادات في الأيام المسجلة|Habits on recorded days'));
 habits.forEach((v,j)=>{const row=el(a,'div','','bar');el(row,'span',t(v));const bar=el(row,'progress');bar.max=checks.length;bar.value=byHabit[j];bar.setAttribute('aria-label',t(v));el(row,'b',byHabit[j]+' / '+checks.length).dir='ltr'})
 }
 const next=el(box,'article','','next');el(next,'h2',t('بۆ هەفتەی داهاتوو|للأسبوع القادم|For next week'));
 if(total>done)el(next,'p',t('یەک ئەرکی تەواونەکراو هەڵبژێرە. بۆ یەکەم هەنگاو پێنج خولەک دابنێ.|اختر مهمة لم تكتمل وخصص خمس دقائق لأول خطوة.|Pick one unfinished task and give its first step five minutes.'));
 else if(total)el(next,'p',t('کام بەشی پلانەکەت یارمەتیت دا؟ سبەی دووبارەی بکەرەوە.|أي جزء من خطتك ساعدك؟ كرّره غداً.|Which part of your plan helped you finish? Try it again tomorrow.'));
 if(checks.length){
 const best=byHabit.indexOf(Math.max(...byHabit));
 el(next,'p',byHabit[best]?t(habits[best])+' · '+t('ئەم عادەتە دوای کارێکی ڕۆژانە دووبارە بکەرەوە.|جرّب تكرار هذه العادة بعد نشاط يومي.|Try repeating this habit after something you already do each day.'):t('سبەی یەک عادەتی بچووک تاقی بکەرەوە.|جرّب عادة واحدة صغيرة غداً.|Try one small habit tomorrow.'))
 }
 if(logs.length)el(next,'p',t('لە ڕۆژێکدا کە هەستت بە|في يوم شعرت فيه بـ|Think of a day you marked')+' '+t(moods[logs.at(-1).mood])+' · '+t('چیت پێویست بوو؟|ماذا كنت تحتاج؟|What did you need that day?'));
 if(!logs.length&&!total&&!checks.length)el(next,'p',t('دوای چای بەیانی یەک خولەک ڕاهێنان بکە.|جرّب تمرين دقيقة بعد شاي الصباح.|Try a one-minute practice after your morning tea.'));
 const prefs=el(box,'article'),label=el(prefs,'label'),check=el(label,'input');check.type='checkbox';check.checked=enabled;label.append(t('مێژووی حەوت ڕۆژ بپارێزە|احتفظ بسجل سبعة أيام|Keep seven days of history'));
 el(prefs,'small',t('لە ڕۆژی من پاشەکەوتکردنی پلان یان عادەت چالاک بکە. لێرە تەنها ژمارەی ئەرک و نیشانەی عادەتەکان دەپارێزرێن. بۆ سڕینەوەی ئەم مێژووە نیشانەکە لابەرە.|فعّل حفظ الخطة أو العادات في يومي. يُحفظ هنا عدد المهام وعلامات العادات فقط. أزل العلامة لحذف هذا السجل الإضافي.|Enable plan or habit saving in My Day. This adds only task counts and habit checks. Uncheck to delete this extra history. Original records stay in their tools.'));
 check.onchange=()=>{try{if(check.checked)history28.collect(true);else history28.remove();render()}catch{error()}}
}
function error(){box.replaceChildren();$('warning').textContent=t('نەتوانرا تۆمارەکان بخوێنرێنەوە یان نوێ بکرێنەوە.|تعذّر قراءة السجلات أو تحديثها.|Could not read or update browser records.')}
function render(){
 stamp=new Date().toDateString();const lang=langs[i];root.lang=lang;root.dir=i===2?'ltr':'rtl';$('home').href=['./','ar.html','en.html'][i];
 document.querySelectorAll('nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]);render()}});
 document.title=$('title').textContent=t('هەفتەکەم|أسبوعي|My weekly insights');
 $('intro').textContent=t('پوختەی تۆمارە پاشەکەوتکراوەکانی ئەم وێبگەڕە. دەقی ڕۆژنامچە و ناوی ئەرکەکان پیشان نادرێن. بەکارهێنەرانی ئەم وێبگەڕە دەتوانن پوختەکە بکەنەوە.|ملخص لما حفظته في هذا المتصفح. لا يعرض نصوص اليوميات أو أسماء المهام. يستطيع مستخدمو المتصفح فتحه.|Based on saved records in this browser. Journal text and task names stay out of the report. Anyone using this browser can open it.');
 $('toggle').textContent=t(open?'شاردنەوە|إخفاء|Hide report':'بینینی پوختە|عرض ملخصي|Show my report');$('toggle').setAttribute('aria-expanded',String(open));box.replaceChildren();$('warning').textContent='';
 if(open)try{summarize()}catch{error()}
 const links=$('links');links.replaceChildren();['day','wellness','today'].forEach((page,j)=>el(links,'a',t(['ڕۆژی من|يومي|My Day','ڕۆژنامچە|يومياتي|Journal','ڕاهێنانی ڕۆژانە|تمرين يومي|Daily practice'][j])).href=({day:'daily',today:'daily'}[page]||page)+'.html?lang='+lang+(page==='day'?'#myday':''))
}
$('toggle').onclick=()=>{open=!open;render()};
function hide(){if(open){open=false;render()}}
window.addEventListener('pagehide',hide);document.addEventListener('visibilitychange',()=>{if(document.hidden)hide()});
window.addEventListener('storage',e=>{if(open&&(!e.key||e.key.startsWith('agaii.')))render()});
setInterval(()=>{if(open&&stamp!==new Date().toDateString())render()},30000);render()
})();
