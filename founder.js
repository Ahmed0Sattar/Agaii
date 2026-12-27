(()=>{
'use strict';
const langs=['ckb','ar','en'],i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang'))),lang=langs[i];
const t=s=>s.split('|')[i],$=id=>document.getElementById(id),view=$('screen'),storage='agaii.founder.v1';
document.documentElement.lang=lang;document.documentElement.dir=i===2?'ltr':'rtl';
$('back').href=['./','ar.html','en.html'][i];
const el=(tag,text='',cls='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
function button(text,fn,cls=''){
 const b=el('button',text,cls);b.type='button';b.onclick=()=>{if(!busy)fn()};return b
}
function link(label,url){const a=el('a',label);a.href=url;return a}
for(const [j,l] of langs.entries())if(j!==i)$('langs').append(link(['کوردی','عربي','EN'][j],'?lang='+l));
const day=(d=new Date())=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
const iso=n=>new Date(n*86400000).toISOString().slice(0,10);
const display=n=>new Date(n*86400000).toLocaleDateString(lang,{timeZone:'UTC',month:'short',day:'numeric'});
const say=s=>$('msg').textContent=s;
let data,key,salt,raw,busy=false,tab=0,edit=null,timer;
const enc=new TextEncoder(),random=n=>crypto.getRandomValues(new Uint8Array(n));
function pack(bytes){
 let s='';for(let j=0;j<bytes.length;j+=8192)s+=String.fromCharCode(...bytes.subarray(j,j+8192));
 return btoa(s)
}
const unpack=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function derive(pass,s){
 const source=await crypto.subtle.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt:s,iterations:600000,hash:'SHA-256'},source,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
async function seal(value,k,s){
 const iv=random(12),bytes=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,enc.encode(JSON.stringify(value)));
 return JSON.stringify([pack(s),pack(iv),pack(new Uint8Array(bytes))])
}
async function read(pass,saved){
 const [s,iv,body]=JSON.parse(saved).map(unpack),k=await derive(pass,s);
 const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv},k,body);
 return [k,s,JSON.parse(new TextDecoder().decode(bytes))]
}
function write(next){
 if(localStorage.getItem(storage)!==raw)throw Error('changed');
 localStorage.setItem(storage,next);raw=next
}
const failure=t('پاشەکەوت نەکرا. بۆشایی و تابەکانی تر بپشکنە.|لم يُحفظ. تحقق من المساحة وعلامات التبويب الأخرى.|Not saved. Check storage space and other open tabs.');
async function commit(next){
 busy=true;
 try{
  const secured=await seal(next,key,salt);
  if(!key)return;
  write(secured);data=next;edit=null;render()
 }catch{say(failure)}finally{busy=false}
}
function resetTimer(){
 clearTimeout(timer);if(key)timer=setTimeout(lock,5*60000)
}
function lock(){
 key=data=salt=raw=edit=null;tab=0;resetTimer();gate()
}
for(const event of ['pointerdown','keydown','input','scroll'])document.addEventListener(event,resetTimer,{passive:true});
window.addEventListener('pagehide',lock);
window.addEventListener('storage',e=>{if(e.key===storage||e.key===null)lock()});
$('lock').textContent=t('قوفڵ|قفل|Lock');$('lock').onclick=lock;
function field(box,label,type='text',value=''){
 const l=el('label',label),n=el(type==='textarea'?'textarea':'input');
 if(type!=='textarea')n.type=type;
 n.value=value;n.autocomplete='off';n.maxLength=4000;n.dir='auto';l.append(n);box.append(l);return n
}
function gate(){
 view.replaceChildren();say('');$('lock').hidden=true;$('langs').hidden=false;
 const box=el('div','','gate'),head=el('section','','hero'),form=el('section');box.append(head,form);view.append(box);
 head.append(el('small','AGAII   /   FOUNDER MODE'),el('h1',t('شوێنی کارەکانم|مساحة عملي|My workspace')),el('p',t('پلانی ڕۆژ، فێربوون و بیرۆکەکانت.|خطط ليومك وراجع دروسك وطوّر أفكارك.|Plan your day, review a lesson and grow an idea.')));
 try{raw=localStorage.getItem(storage);if(!window.crypto?.subtle)throw Error()}catch{say(t('وێبگەڕێکی نوێ و HTTPS پێویستە.|يلزم متصفح حديث مع HTTPS والتخزين المحلي.|Use HTTPS and a modern browser with local storage.'));return}
 const saved=raw;
 form.append(el('p',t('تەنها لەم وێبگەڕەدا بە وشەی نهێنی جیاواز پارێزراوە. ئەگەر لەبیرت چوو ناگەڕێتەوە. زانیاریی نەخۆش مەنووسە.|محفوظ بتشفير في هذا المتصفح بكلمة مرور مستقلة لا يمكن استعادتها. لا تدخل معلومات المرضى.|Encrypted in this browser with a separate passphrase. No password recovery. Never enter patient information.')));
 if(!saved)form.append(el('small',t('لانیکەم ١٢ پیت|١٢ حرفاً على الأقل|At least 12 characters')));
 const pass=field(form,t('وشەی نهێنی|عبارة المرور|Passphrase'),'password');
 const confirmPass=saved?null:field(form,t('دووبارەی بکەرەوە|كرّرها|Repeat passphrase'),'password');
 const start=button(saved?t('کردنەوە|فتح|Unlock'):t('دروستکردن|إنشاء مساحة|Create workspace'),async()=>{
  if(!pass.value||(!saved&&(pass.value.trim().length<12||pass.value!==confirmPass.value))){
   say(t('لانیکەم ١٢ پیت و هەردووکیان وەک یەک.|أدخل ١٢ حرفاً على الأقل متطابقة.|Enter at least 12 characters and match both fields.'));return
  }
  busy=start.disabled=true;
  try{
   let k,s,v;
   if(saved)[k,s,v]=await read(pass.value,saved);
   else{s=random(16);k=await derive(pass.value,s);v=[]}
   const fresh=saved||await seal(v,k,s);
   if(!start.isConnected)return;
   if(!saved)write(fresh);
   key=k;salt=s;data=v;resetTimer();render()
  }catch{say(saved?t('وشەی نهێنی یان داتا هەڵەیە.|تحقق من كلمة المرور أو البيانات.|Check the passphrase or stored data.'):failure)}
  finally{busy=start.disabled=false}
 },'primary');
 form.append(start);
 form.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.tagName==='INPUT')start.click()};
 form.append(el('p',t('دوای ٥ خولەک بێ چالاکی دادەخرێت. بۆ پاشەکەوت قوفڵی PIN بەکاربهێنە.|قفل بعد ٥ دقائق من الخمول. للنسخ استخدم قفل PIN والنسخ الاحتياطي.|Locks after 5 idle minutes. Save edits before leaving. Use Privacy PIN & Backup in All tools for backups.')));
}
const labels=['ئەمڕۆ|اليوم|Today','ئامانج|الأهداف|Goals','خوێندن|دراسة|Study','دەروونناسی|علم النفس|Psychology','کار|العمل|Work','ناوەڕۆک|المحتوى|Studio','ڕۆژنامە|يومياتي|Journal','وەرزش|رياضة|Fitness','پارە|المال|Money'].map(t);
const prompts=[
 '',
 'ئامانجی ساڵ → هەنگاوی مانگ → کاری ئەم هەفتەیە|هدف السنة ← خطوة الشهر ← مهمة الأسبوع|Annual goal → monthly milestone → this week’s action',
 'پرسیارێک بنووسە، وەڵام و سەرچاوەکەی لە خوارەوە.|اكتب سؤالاً ثم الإجابة والمصدر أدناه.|Write a recall question, then the answer and source below.',
 'چەمکێک یان دۆخێکی خەیاڵی بنووسە. چ پرسیارێکی کراوە دەکەیت؟|اكتب مفهوماً أو موقفاً خيالياً. ما السؤال المفتوح الذي ستطرحه؟|Save a psychiatry concept or fictional interview. What open question would you ask?',
 'کۆدی سەردان، ئامانج، بەڵگە و هەنگاوی داهاتوو. بێ ناوی کەس.|رمز الزيارة والهدف والدليل والمتابعة، بلا أسماء.|Visit code, objective, evidence and follow-up. Omit names and identifying details.',
 'ڕیل یان پۆدکاست · پرسیار، چیرۆک، سەرچاوە و هەنگاوێک|ريل أو بودكاست · سؤال، قصة، مصدر وخطوة عملية|Reel or podcast · opening question, story, source and one practical step',
 'چ هەستێک؟ بۆچی؟ چیت فێربوویت؟ چی دەگۆڕیت؟ سبەی چی دەکەیت؟|ماذا شعرت؟ ما السبب؟ ماذا تعلمت؟ ماذا ستغيّر؟ ما خطوة الغد؟|What did you feel? What triggered it? What did you learn? What would you change? What will you try tomorrow?',
 'یاری یان ڕاهێنان و ماوەکەی تۆمار بکە.|سجّل المباراة أو التمرين ومدته.|Plan a match or log a training session and duration.',
 'داهات بە ئەرێنی و خەرجی بە نەرێنی بنووسە.|الدخل موجب والمصروف سالب بالدينار.|Income is positive, spending is negative. Use Iraqi dinars.'
];
const challenges=[
 'هاوڕێیەک قسەی دەبڕیت. چۆن دەست پێ دەکەیتەوە؟|قاطعت صديقاً. كيف تعيد له الحديث؟|You interrupted a friend. How do you give them back the floor?',
 'کەسێک دەڵێت کاتی نییە. چۆن ڕێز لە کاتی دەگریت؟|قال شخص إن وقته ضيق. كيف تحترم وقته؟|Someone says they are short on time. How do you respect that?',
 'هاوڕێیەک دڵتەنگە. پێش ئامۆژگاری چی دەپرسیت؟|صديق منزعج. ماذا تسأل قبل تقديم نصيحة؟|A friend is upset. What could you ask before offering advice?'
];
const responses=[
 'ببورە، قسەم پێ بڕیت. تکایە بەردەوام بە.|آسف، قاطعتك. تفضّل أكمل.|Sorry, I interrupted. Please finish your thought.',
 'دەتەوێت لە کاتێکی تر قسە بکەین؟|هل تفضّل أن نتحدث في وقت آخر؟|Would another time suit you better?',
 'گوێت لێ بگرم یان پێکەوە بیر لە چارەسەر بکەینەوە؟|تحب أسمعك أو نفكر معاً بحل؟|Would you like me to listen or help think through a solution?'
];
const card=r=>r.type===2||r.type===3;
const pending=r=>!r.done&&r.type!==6&&r.type!==8;
const due=(rows,d)=>rows.filter(r=>pending(r)&&r.date<=d).sort((a,b)=>a.date-b.date||b.priority-a.priority);
const review=(r,easy)=>({...r,level:easy?Math.min(5,r.level+1):0,date:day()+(easy?[1,1,3,7,14,30][Math.min(5,r.level+1)]:1),last:day()});
const update=(r,changes)=>commit(data.map(x=>x===r?{...x,...changes}:x));
function go(n,r=null){tab=n;edit=r;render();window.scrollTo(0,0)}
function expand(label,text){
 const box=el('details');box.append(el('summary',label),el('p',text,'note'));return box
}
function showRow(r,box){
 const article=el('article'),actions=el('div','','row');
 const stamp=labels[r.type]+' · '+iso(r.date)+(r.done?' ✓':'')+(r.priority?' ★':'');
 article.append(el('small',stamp),el('h3',r.title));
 if(r.type===6)article.append(el('p','●'.repeat(r.value)+'○'.repeat(5-r.value)));
 if(r.type===8)article.append(el('b',r.value.toLocaleString(lang)+' IQD'));
 if(card(r)){
  const answer=expand(t('وەڵام|الإجابة|Reveal answer'),r.note);
  answer.append(button(t('سبەی|غداً|Tomorrow'),()=>update(r,review(r,false))),button(t('لەبیرم بوو|تذكّرت|Recalled ✓'),()=>update(r,review(r,true)),'primary'));
  article.append(answer)
 }else if(r.note)article.append(el('p',r.note,'note'));
 if(!card(r)&&![6,8].includes(r.type))actions.append(button(r.done?t('کردنەوە|إعادة فتح|Reopen'):t('تەواو|تمّ|Done'),()=>update(r,{done:!r.done,last:r.done?null:day()}),'primary'));
 actions.append(button(t('دەستکاری|تعديل|Edit'),()=>go(r.type,r)),button(t('سڕینەوە|حذف|Delete'),()=>{
  if(confirm(t('بسڕێتەوە؟|حذف السجل؟|Delete this entry?')))commit(data.filter(x=>x!==r))
 },'danger'));
 article.append(actions);box.append(article)
}
const templates=[
 '',
 'ساڵ: /مانگ: /ئەم هەفتەیە: /یەکەم هەنگاو: |السنة: /الشهر: /الأسبوع: /أول خطوة: |This year: /This month: /This week: /First step: ',
 'وەڵام: /بۆچی؟ /هەڵەی باو: /سەرچاوە: |الإجابة: /لماذا؟ /خطأ شائع: /المصدر: |Answer: /Why? /Common mistake: /Source: ',
 'دۆخی خەیاڵی: /پرسیاری کراوە: /پوختەی قسەکەی: /فیدباکی مامۆستا: |موقف خيالي: /سؤال مفتوح: /تلخيص الكلام: /ملاحظات المشرف: |Fictional interview: /Opening question: /Reflect back what you heard: /Tutor feedback: ',
 'ئامانج: /پرسیار: /بەڵگە: /بەدواداچوون: |الهدف: /سؤال: /الدليل: /متابعة: |Visit objective: /Question to ask: /Evidence to check: /Follow-up: ',
 'پرسیاری سەرەتا: /چیرۆک: /ڕوونکردنەوە: /سەرچاوە: /هەنگاوی ئەمڕۆ: |سؤال افتتاحي: /قصة: /تفسير: /مصدر: /خطوة اليوم: |Opening question: /Scene: /Explanation: /Source to verify: /One action for today: ',
 'هەست: /هۆکار: /وانە: /گۆڕان: /سبەی: |الشعور: /السبب: /الدرس: /التغيير: /غداً: |Feeling: /Trigger: /Lesson: /Change: /Tomorrow: ',
 'وەرزش: /خولەک: /لێهاتوویی: /جاری داهاتوو: |الرياضة: /الدقائق: /المهارة: /المرة القادمة: |Activity: /Minutes: /Skill to practise: /Next session: ',
 'جۆر: /تێبینی: |الفئة: /تفاصيل: |Category: /Details: '
];
function weekPlan(d){
 const section=el('section'),next=data.filter(r=>pending(r)&&r.date>d&&r.date<=d+7).sort((a,b)=>a.date-b.date);
 section.append(el('h2',t('٧ ڕۆژی داهاتوو|الأيام السبعة القادمة|Next seven days')));
 if(!next.length)section.append(el('p',t('هیچ کارێک دیاری نەکراوە.|لا توجد مواعيد بعد.|Nothing scheduled yet.')));
 for(const r of next)section.append(button(display(r.date)+' · '+r.title,()=>go(r.type,r)));
 const recent=data.filter(r=>r.last>=d-6&&r.last<=d);
 section.append(el('p',t('لە ٧ ڕۆژی ڕابردوودا|آخر ٧ أيام|Last seven days')+' · '+recent.filter(card).length+' '+t('کارت|بطاقات مراجعة|cards reviewed')+' · '+recent.filter(r=>r.done).length+' '+t('کاری تەواو|مهام منجزة|tasks finished')));
 view.append(section)
}
function overview(){
 const d=day(),queue=due(data,d),completed=data.filter(r=>r.last===d).length;
 const hero=el('section','','hero'),bar=el('progress');
 bar.max=completed+queue.length||1;bar.value=completed;
 hero.append(el('small','YARO   /   '+display(d)),el('h1',t('ئەمڕۆت|يومك|Your day')),el('p',t('تەواو|مكتمل|Completed')+' '+completed+'  ·  '+t('ماوە|متبقٍ|Due')+' '+queue.length),bar);
 const next=queue[0]||data.filter(pending).sort((a,b)=>a.date-b.date)[0];
 hero.append(el('p',next?display(next.date)+' · '+next.title:t('هەنگاوێکی بچووک بۆ ئەمڕۆ دیاری بکە.|اختر خطوة صغيرة لليوم.|Choose one small step for today.')));
 hero.append(button(next?labels[next.type]:labels[1],()=>go(next?.type||1,next&&next.date>d?next:null)));
 view.append(hero);
 const trend=el('section'),days=el('div','','days');
 trend.append(el('h2',t('هەستی ٧ ڕۆژ · ١–٥|المزاج خلال ٧ أيام · ١–٥|Mood over 7 days · 1–5')));
 for(let n=d-6;n<=d;n++){
  const r=data.filter(x=>x.type===6&&x.date===n).at(-1);
  const cell=el('span');cell.append(el('small',String(Number(iso(n).slice(-2)))),el('br'),el('b',r?String(r.value):'–'));days.append(cell)
 }
 trend.append(days,el('small',t('دوا تۆماری ڕۆژ · – بێ تۆمار|آخر تسجيل يومي · – لا تسجيل|Latest entry each day · dash means no entry')));
 view.append(trend);weekPlan(d);
 const social=el('section'),n=d%challenges.length;
 social.append(el('h2',t('گفتوگۆی ئەمڕۆ|حوار اليوم|Today’s conversation')),el('p',t(challenges[n])),expand(t('نموونە|مثال|Try an answer, then compare'),t(responses[n])),link(t('ڕاهێنان|تدرّب|Practise a dialogue'),'conversations.html?lang='+lang));view.append(social);
 const find=field(view,t('گەڕان لە تۆمارەکان|ابحث في السجلات|Search all your entries'),'search'),list=el('div');
 function filter(){
  list.replaceChildren();const term=find.value.toLowerCase().trim();
  const rows=term?data.filter(r=>(r.title+' '+r.note).toLowerCase().includes(term)):queue;
  list.append(el('h2',(term?t('ئەنجام|النتائج|Results'):t('کاری ئەمڕۆ|مهام اليوم|Due today'))+' · '+rows.length));
  rows.forEach(r=>showRow(r,list))
 }
 find.oninput=filter;filter();view.append(list)
}
function section(){
 const box=el('section'),isCard=card({type:tab}),d=day();
 const rows=data.filter(r=>r.type===tab).sort((a,b)=>[6,8].includes(tab)?b.date-a.date:Number(a.done)-Number(b.done)||a.date-b.date);
 box.append(el('h2',labels[tab]),el('p',t(prompts[tab])));
 if(tab===8){
  const net=rows.filter(r=>iso(r.date).slice(0,7)===iso(d).slice(0,7)).reduce((a,r)=>a+r.value,0);
  box.append(el('b',t('پوختەی مانگ|صافي الشهر|This month’s net')+' · '+net.toLocaleString(lang)+' IQD'))
 }
 const form=el('form');form.autocomplete='off';
 const title=field(form,isCard?t('پرسیار|سؤال|Question'):t('ناونیشان|العنوان|Title'),'text',edit?.title||'');title.required=true;title.maxLength=160;
 const note=field(form,isCard?t('وەڵام و سەرچاوە|الإجابة والمصدر|Answer and source'):t('تێبینی|ملاحظات|Notes'),'textarea',edit?.note||'');note.required=isCard;
 form.append(button(t('قاڵەب زیاد بکە|أضف قالباً|Insert outline'),()=>{
  const outline=t(templates[tab]).split('/').join('\n');
  if(note.value.length+outline.length+2>note.maxLength)return;
  note.value+=(note.value?'\n\n':'')+outline;note.focus()
 }));
 const row=el('div','','row');form.append(row);
 const date=field(row,t('بەروار|التاريخ|Date'),'date',iso(edit?.date??d));date.required=true;date.min='1900-01-01';date.max='2199-12-31';
 let value,priority;
 if([6,8].includes(tab)){
  value=field(row,tab===6?t('هەست ١–٥|المزاج ١–٥|Mood · 1 low to 5 high'):'IQD ±','number',edit?.value??'');
  value.required=true;value.min=tab===6?1:-1e12;value.max=tab===6?5:1e12
 }else{
  const label=el('label','');priority=el('input');priority.type='checkbox';priority.checked=!!edit?.priority;label.append(priority,t(' گرنگ| أولوية| Priority'));form.append(label)
 }
 const submit=el('button',t('پاشەکەوت|حفظ|Save'),'primary');submit.type='submit';form.append(submit);
 if(edit)form.append(button(t('پاشگەزبوونەوە|إلغاء|Cancel'),()=>go(tab)));
 form.onsubmit=e=>{
  e.preventDefault();if(busy)return;
  if(!title.value.trim()||(isCard&&!note.value.trim())){say(t('خانەکان پڕ بکەرەوە.|أكمل الحقول.|Fill in the required fields.'));return}
  const r={level:0,done:false,...edit,type:tab,title:title.value.trim(),note:note.value.trim(),date:date.valueAsNumber/86400000,value:Number(value?.value||0),priority:Number(!!priority?.checked)};
  commit(edit?data.map(x=>x===edit?r:x):[...data,r])
 };
 box.append(form);view.append(box);
 const paths={1:'program',2:'study',3:'academy',4:'conversations',5:'creator',6:'weekly'};
 if(paths[tab])box.append(link(t('ئامرازی پەیوەندیدار ↗|أداة ذات صلة ↗|Open related tool ↗'),paths[tab]+'.html?lang='+lang));
 if(isCard)box.append(el('p',t('پێداچوونەوە · ١، ٣، ٧، ١٤، ٣٠ ڕۆژ|مراجعة · ١، ٣، ٧، ١٤، ٣٠ يوماً|Review after 1, 3, 7, 14 and 30 days')));
 rows.forEach(r=>showRow(r,view))
}
function render(){
 say('');view.replaceChildren();$('lock').hidden=false;$('langs').hidden=true;
 const nav=el('nav');labels.forEach((l,j)=>{const b=button(l,()=>go(j));b.setAttribute('aria-pressed',String(tab===j));nav.append(b)});view.append(nav);
 if(tab)section();else overview();
 view.append(el('small',t('پێش دەرچوون پاشەکەوت بکە. دوای ٥ خولەک دادەخرێت.|احفظ قبل المغادرة. قفل بعد ٥ دقائق من الخمول.|Save before leaving. Locks after 5 minutes of inactivity.')))
}
gate()
})();
