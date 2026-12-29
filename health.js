// Family health record. Everything stays in this browser; there is no account and no server.
(()=>{
'use strict';
const H=window.agaiiHealth,{el,digits,when,CONDITIONS,PRIVATE,ALLERGIES,ALERTS,BLOOD,TIMES,DAYS}=H,$=id=>document.getElementById(id),root=document.documentElement,langs=['ckb','ar','en'],KEY='agaii.family.v1',KEEP=92;
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
const t=s=>s.split('|')[i],num=n=>digits(n,i),app=$('app');
const iso=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),shift=(s,n)=>{const [y,m,d]=s.split('-').map(Number);return iso(new Date(y,m-1,d+n))},dow=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d).getDay()},nice=s=>num(s.split('-').reverse().join('/')),clock=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')},uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const WHO=[['🧑','خۆم|أنا|Me'],['👩','دایکم|أمي|Mother'],['👨','باوکم|أبي|Father'],['💍','هاوسەرم|زوجي / زوجتي|Husband or wife'],['🧒','منداڵم|طفلي|Child'],['👵','نەنکم|جدتي|Grandmother'],['👴','باپیرم|جدي|Grandfather'],['🙂','کەسێکی تر|شخص آخر|Someone else']];

/* ---------- Data ---------- */
const str=(x,n)=>typeof x==='string'?x.slice(0,n):'',date=x=>/^\d{4}-\d\d-\d\d$/.test(x)?x:'';
function check(x){ // accept only what this page could have written
 if(!x||x.v!==1||!Array.isArray(x.people))return null;
 return {v:1,ok:x.ok===true,saved:date(x.saved),edits:Number.isInteger(x.edits)?x.edits:0,people:x.people.slice(0,30).map(p=>{const c=H.fix({...p,meds:[],day:''});return {id:str(p.id,30)||uid(),who:WHO[p.who]?p.who:7,name:c.name,year:c.year,blood:c.blood,as:c.as,al:c.al,ao:c.ao,co:c.co,cx:c.cx,at:c.at,tel:c.tel,news:str(p.news,1500),ask:str(p.ask,1500),card:date(p.card),dirty:p.dirty===true,
  meds:(Array.isArray(p.meds)?p.meds:[]).slice(0,60).map(m=>({...H.fix({meds:[m]}).meds[0],id:str(m.id,30)||uid(),w:str(m.w,120),start:date(m.start),end:date(m.end),why:str(m.why,200)})).filter(m=>m.n),
  log:Object.fromEntries(Object.entries(p.log&&typeof p.log==='object'?p.log:{}).filter(([k,v])=>date(k)&&v&&typeof v==='object').map(([k,v])=>[k,Object.fromEntries(Object.entries(v).filter(([a,b])=>a.length<40&&(typeof b==='string'?/^\d\d:\d\d$/.test(b):Array.isArray(b)&&b.every(z=>/^\d\d:\d\d$/.test(z)))))]))}})};
}
let db={v:1,ok:false,saved:'',edits:0,people:[]},broken=false;
try{const raw=localStorage.getItem(KEY);if(raw){const x=check(JSON.parse(raw));if(x)db=x;else broken=true}}catch{broken=true}
let view='home',pid='',mid='',day=iso(),docLang=2,hide=null;
const person=()=>db.people.find(p=>p.id===pid),current=p=>p.meds.filter(m=>!m.end),label=p=>p.name||t(WHO[p.who][1]);
function save(changed=true){
 if(changed)db.edits++;const old=shift(iso(),-KEEP);for(const p of db.people)for(const k in p.log)if(k<old)delete p.log[k];
 try{localStorage.setItem(KEY,JSON.stringify(db));return true}catch{say(t('پاشەکەوت نەکرا. شوێنی بەتاڵ نییە یان وێبگەڕەکە ڕێگە نادات.|لم يتم الحفظ. لا توجد مساحة أو المتصفح لا يسمح.|NOT saved. There’s no space, or this browser won’t allow it.'),9000);return false}
}
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){try{const x=check(JSON.parse(e.newValue));if(x){db=x;if(view==='home'||view==='person')draw()}}catch{}}});
let mt=0;function say(s,ms=3500){clearTimeout(mt);$('msg').textContent=s;mt=setTimeout(()=>{$('msg').textContent=''},ms)}
function go(v,p,m){view=v;if(p!==undefined)pid=p;if(m!==undefined)mid=m;draw();const h=app.querySelector('h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}scrollTo(0,Math.max(0,$('title').offsetTop-70))}
const btn=(p,s,fn,c='')=>{const b=el(p,'button',s,c);b.type='button';b.onclick=fn;return b},row=p=>el(p,'div','','rowb'),back=(p,v='person')=>btn(p,t('گەڕانەوە|رجوع|Back'),()=>go(v),'plain');

/* ---------- Form pieces ---------- */
let fid=0;
function field(p,s,val,o={}){const l=el(p,'label',s,'f'),x=document.createElement(o.area?'textarea':'input');x.id='f'+(++fid);l.htmlFor=x.id;x.value=val||'';x.maxLength=o.max||60;if(o.type)x.type=o.type;if(o.mode)x.inputMode=o.mode;x.dir='auto';x.autocomplete='off';if(o.hint){const h=el(p,'p',o.hint,'soft');h.id=x.id+'h';x.setAttribute('aria-describedby',h.id)}p.append(x);return x}
function picks(p,title,list,on,o={}){const f=el(p,'fieldset');el(f,'legend',title);if(o.hint)el(f,'p',o.hint,'soft');const g=el(f,'div','','picks'),n='g'+(++fid),box=list.map((s,k)=>{const l=el(g,'label'),x=el(l,'input');x.type=o.one?'radio':'checkbox';x.name=n;x.checked=o.one?on===k:on.includes(k);el(l,'span',s);if(o.change)x.onchange=()=>o.change(k);return x});return {f,get all(){return box.flatMap((x,k)=>x.checked?[k]:[])},get one(){return box.findIndex(x=>x.checked)}}}
const latin=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));

/* ---------- Medicines for one day ---------- */
function meds(box,p){
 const log=p.log[day]||{},list=current(p).filter(m=>(!m.start||m.start<=day)&&(m.f!=='w'||m.d===dow(day)));
 for(const m of list){
  const e=el(box,'div','','med');el(e,'b',m.n).dir='auto';if(m.s)el(e,'span',m.s).dir='auto';if(m.w)el(e,'small',t('بۆ: |لأجل: |For: ')+m.w);
  if(m.f==='w')el(e,'span','⚠️ '+t('تەنها جارێک لە هەفتەدا|مرة واحدة في الأسبوع فقط|Once a week only'),'week');
  const g=el(e,'div','','slots');
  if(m.f==='n'){
   const a=Array.isArray(log[m.id+'n'])?log[m.id+'n']:[];if(a.length)el(e,'small',t('تۆمارکراو: |المسجّل: |Marked at: ')+a.map(num).join(t('، |، |, ')));
   if(day===iso())btn(g,t('ئێستا بەکارم هێنا|استعملته الآن|Taken now'),()=>{(p.log[day]=p.log[day]||{})[m.id+'n']=[...a,clock()];save(false);draw()});
   if(a.length)btn(g,t('سڕینەوەی دوا نیشانە|حذف آخر علامة|Remove last mark'),()=>{p.log[day][m.id+'n']=a.slice(0,-1);save(false);draw()},'plain')
  }else for(const k of m.t.length?m.t:[4]){
   const key=m.id+k,at=typeof log[key]==='string'?log[key]:'',b=btn(g,'',()=>{
    if(at&&hide!==key){hide=key;draw();return}hide=null;const L=p.log[day]=p.log[day]||{};if(at)delete L[key];else L[key]=clock();save(false);draw()});
   el(b,'span',(at?'✓ ':'')+(k===4?t('ئەمڕۆ|اليوم|Today'):t(TIMES[k])));el(b,'small',at?(hide===key?t('بۆ سڕینەوە دووبارە بیکە|اضغط ثانية للحذف|Tap again to remove'):t('تۆمارکرا |سُجّل |marked ')+num(at)):t('نیشانە نەکراوە|غير مسجّل|not marked'));b.setAttribute('aria-pressed',String(!!at))
  }
 }
 return list.length;
}
function dayBar(p){const d=el(p,'div','','days'),f=iso();const a=btn(d,i===2?'‹':'›',()=>{day=shift(day,-1);hide=null;draw()});a.setAttribute('aria-label',t('ڕۆژی پێشوو|اليوم السابق|Previous day'));a.disabled=day<=shift(f,-7);el(d,'b',(day===f?t('ئەمڕۆ|اليوم|Today'):day===shift(f,-1)?t('دوێنێ|أمس|Yesterday'):'')+' '+t(DAYS[dow(day)])+' '+nice(day));const b=btn(d,i===2?'›':'‹',()=>{day=shift(day,1);hide=null;draw()});b.setAttribute('aria-label',t('ڕۆژی دواتر|اليوم التالي|Next day'));b.disabled=day>=f}
const MISSED='ئەگەر ژەمێکت لەبیر چوو، دوو ژەم پێکەوە بەکار مەهێنە. نامیلکەی دەرمانەکە بخوێنەرەوە یان لە دەرمانساز بپرسە.|إذا نسيت جرعة فلا تأخذ جرعتين معاً. اقرأ نشرة الدواء أو اسأل الصيدلي.|If you miss a dose, don’t take two together. Read the leaflet or ask a pharmacist.';

/* ---------- The card and the doctor page use the same facts ---------- */
function cardOf(p,o){return {name:o.name?p.name:'',year:p.year,blood:p.blood,as:p.as,al:p.al,ao:p.ao,at:p.at,co:p.co.filter(k=>o.priv||!PRIVATE.includes(k)),cx:p.cx,meds:current(p),tel:p.tel,day:iso()}}
const LIMIT=560; // a code this size is still easy for an ordinary phone to scan
function link(c){const base='https://ahmed0sattar.github.io/Agaii/card.html#';let u=base+H.pack(c),short=c;if(u.length>LIMIT){short={...c,meds:c.meds.map(m=>({...m,s:String(m.s||'').slice(0,24)}))};u=base+H.pack(short)}while(u.length>LIMIT&&short.meds.length>1){short={...short,meds:short.meds.slice(0,-1),more:1};u=base+H.pack(short)}return {u,c:short,cut:!!short.more}}

const views={
 intro(b){
  el(b,'h2',t('بە کوردی بینووسە. پزیشک بە عەرەبی یان ئینگلیزی دەیخوێنێتەوە.|اكتبها بلغتك، ويقرؤها الطبيب بالعربية أو الإنجليزية.|Write it in Kurdish. The doctor reads it in Arabic or English.'));
  for(const [e,s] of [['🚨','کارتی فریاکەوتن بە QR: هەستیاری، نەخۆشی، دەرمان و ژمارەی خێزان.|بطاقة طوارئ برمز QR: الحساسية والأمراض والأدوية ورقم العائلة.|An emergency card with a QR code: allergies, conditions, medicines and who to call.'],['💊','دەرمانەکانی ئەمڕۆ بۆ هەر ئەندامێکی خێزان.|أدوية اليوم لكل فرد في العائلة.|Today’s medicines for each person in the family.'],['🩺','یەک پەڕە بۆ پزیشک پێش سەردان.|ورقة واحدة للطبيب قبل الزيارة.|One page for the doctor before a visit.']])el(b,'p',e+' '+t(s));
  const n=el(b,'div','','note');el(n,'b',t('پێش دەستپێکردن ئەمە بزانە|اعرف هذا قبل البدء|Know this before you start'));
  for(const s of ['زانیارییەکان تەنها لەم مۆبایل و وێبگەڕەدا دەمێننەوە. نانێردرێن بۆ ئاگایی.|تبقى المعلومات في هذا الهاتف وهذا المتصفح فقط، ولا تُرسل إلى Agaii.|What you write stays in this phone and this browser. It isn’t sent to Agaii.','قفڵیان لەسەر نییە: ئەو کەسەی مۆبایلەکەت بەکاردەهێنێت دەتوانێت بیانبینێت.|ليست مقفلة: من يستعمل هاتفك يمكنه رؤيتها.|They aren’t locked: anyone using your phone can see them.','ئەگەر مۆبایلەکەت ون بوو یان داتای وێبگەڕ سڕایەوە، ون دەبن. کۆپییەکی قفڵدار هەڵبگرە.|إذا ضاع الهاتف أو مُسحت بيانات المتصفح ستضيع. احتفظ بنسخة مقفلة.|If the phone is lost or browser data is cleared, they’re gone. Keep a locked backup.'])el(n,'p','• '+t(s));
  const ios=/iPhone|iPad/.test(navigator.userAgent)&&!navigator.standalone;
  if(ios)el(b,'p','📱 '+t('لە ئایفۆن: سەرەتا ئاگایی زیاد بکە بۆ شاشەی سەرەکی و لەوێوە بیکەرەوە، چونکە سەفاری لەوانەیە دوای حەوت ڕۆژ بەکارنەهێنان داتاکان بسڕێتەوە.|على آيفون: أضف Agaii إلى الشاشة الرئيسية أولاً وافتحه من هناك، لأن سفاري قد يحذف البيانات بعد سبعة أيام دون استعمال.|On iPhone: add Agaii to your Home Screen first and open it from there, because Safari may delete the data after seven days without use.'),'note warn');
  btn(row(b),t('تێگەیشتم، دەست پێ بکە|فهمت، ابدأ|I understand, start'),()=>{db.ok=true;if(!save(false)){db.ok=false;return}navigator.storage?.persist?.().catch(()=>{});go('edit','')},'go');
  btn(b,t('کۆپییەکم هەیە، بیگەڕێنەرەوە|لدي نسخة، استعدها|I have a backup to restore'),()=>go('backup'),'plain')
 },
 home(b){
  if(!db.ok)return views.intro(b);
  const h=el(b,'h2',t('خێزانەکەم|عائلتي|My family')),g=el(b,'div','','people');
  for(const p of db.people){const x=btn(g,'',()=>go('person',p.id));el(x,'span',WHO[p.who][0]).setAttribute('aria-hidden','true');el(x,'b',label(p)).dir='auto';el(x,'small',p.name?t(WHO[p.who][1]):num(current(p).length)+t(' دەرمان| أدوية| medicines'))}
  const x=btn(g,'',()=>go('edit',''));el(x,'span','＋').setAttribute('aria-hidden','true');el(x,'b',t('زیادکردنی کەسێک|إضافة شخص|Add a person'));
  if(db.people.some(p=>current(p).length)){
   el(b,'h3','💊 '+t('دەرمانەکان|الأدوية|Medicines'));dayBar(b);let n=0;
   for(const p of db.people){const box=document.createElement('div');if(db.people.length>1){const q=el(box,'h3',WHO[p.who][0]+' '+label(p));q.dir='auto'}const c=meds(box,p);if(c){n+=c;b.append(box)}}
   if(!n)el(b,'p',t('بۆ ئەم ڕۆژە هیچ دەرمانێک نییە.|لا أدوية لهذا اليوم.|No medicines for this day.'),'soft');el(b,'p',t(MISSED),'soft')
  }
  const age=db.saved?Math.round((Date.parse(iso())-Date.parse(db.saved))/864e5):999;
  if(db.people.length&&db.edits>2&&age>30){const w=el(b,'div','','note warn');el(w,'span','💾 '+t('هێشتا کۆپییەکی نوێی ئەم زانیارییانەت نییە.|ليس لديك نسخة حديثة من هذه المعلومات.|You don’t have a recent backup of this information.')+' ');btn(w,t('ئێستا کۆپی بکە|انسخ الآن|Back up now'),()=>go('backup'),'plain')}
  btn(row(b),'💾 '+t('کۆپی و گەڕاندنەوە|النسخ والاستعادة|Backup and restore'),()=>go('backup'))
 },
 person(b){
  const p=person();if(!p)return go('home');el(b,'h2',WHO[p.who][0]+' '+label(p)).dir='auto';
  const r=row(b);btn(r,'🚨 '+t('کارتی فریاکەوتن|بطاقة الطوارئ|Emergency card'),()=>go('card'),'go');btn(r,'🩺 '+t('پەڕەی پزیشک|ورقة الطبيب|Doctor page'),()=>go('doctor'),'go');
  if(p.as===0)el(b,'p','⚠️ '+t('هێشتا نەتنووسیوە هەستیاری هەیە یان نا. ئەمە گرنگترین زانیاریی کارتەکەیە.|لم تكتب بعد هل لديه حساسية أم لا. هذه أهم معلومة في البطاقة.|You haven’t said whether there are any allergies. It’s the most important fact on the card.'),'note warn');
  if(p.card&&p.dirty)el(b,'p','⚠️ '+t('دوای دوا کارت زانیارییەکان گۆڕاون. کارتێکی نوێ چاپ بکە و کۆنەکە فڕێ بدە.|تغيّرت المعلومات بعد آخر بطاقة. اطبع بطاقة جديدة وتخلّص من القديمة.|Details have changed since the last card. Print a new one and throw the old one away.'),'note warn');
  el(b,'h3','💊 '+t('دەرمانەکانی ئێستا|الأدوية الحالية|Current medicines'));const list=current(p);
  if(!list.length)el(b,'p',t('هێشتا هیچ دەرمانێک زیاد نەکراوە.|لم تُضف أدوية بعد.|No medicines added yet.'),'soft');
  for(const m of list){const e=el(b,'div','','med');el(e,'b',m.n).dir='auto';if(m.s)el(e,'span',m.s).dir='auto';el(e,'span',when(m,i),m.f==='w'?'week':'');if(m.w)el(e,'small',t('بۆ: |لأجل: |For: ')+m.w);const g=el(e,'div','','slots');btn(g,t('گۆڕین|تعديل|Change'),()=>go('med',pid,m.id)).setAttribute('aria-label',t('گۆڕین|تعديل|Change')+' '+m.n)}
  btn(row(b),'＋ '+t('زیادکردنی دەرمان|إضافة دواء|Add a medicine'),()=>go('med',pid,''));
  const sec=(title,arr)=>{if(!arr.length)return;el(b,'h3',title);const u=el(b,'ul');arr.forEach(s=>el(u,'li',s).dir='auto')};
  sec('🚫 '+t('هەستیاری|الحساسية|Allergies'),p.as===1?[t(H.L.none)]:[...p.al.map(k=>t(ALLERGIES[k])),...(p.ao?[p.ao]:[])]);sec('⚠️ '+t('ئاگاداریی گرنگ|تنبيهات مهمة|Critical alerts'),p.at.map(k=>t(ALERTS[k])));sec('🩺 '+t('نەخۆشییەکان|الأمراض|Conditions'),[...p.co.map(k=>t(CONDITIONS[k])),...(p.cx?[p.cx]:[])]);
  const e=row(b);btn(e,'✏️ '+t('گۆڕینی زانیارییەکان|تعديل المعلومات|Change details'),()=>go('edit'));back(e,'home')
 },
 edit(b){
  const old=pid&&person(),p=old||{who:db.people.length?7:0,name:'',year:0,blood:-1,as:0,al:[],ao:'',co:[],cx:'',at:[],tel:[]};
  el(b,'h2',old?t('گۆڕینی زانیارییەکان|تعديل المعلومات|Change details'):t('کێ زیاد دەکەیت؟|من تريد أن تضيف؟|Who are you adding?'));
  const f=el(b,'form'),who=picks(f,t('ئەمە کێیە؟|من هو؟|Who is this?'),WHO.map(x=>x[0]+' '+t(x[1])),p.who,{one:true}),name=field(f,t('ناو|الاسم|Name'),p.name,{hint:t('باشترە بە پیتی ئینگلیزی یان عەرەبی بێت، وەک ناسنامە.|يفضّل كما هو في البطاقة الشخصية.|Best written as it is on the ID card.')}),year=field(f,t('ساڵی لەدایکبوون|سنة الميلاد|Year of birth'),p.year?String(p.year):'',{mode:'numeric',max:4});
  const st=picks(f,'🚫 '+t('هەستیاری بە دەرمان، خواردن یان شتی تر هەیە؟|هل لديه حساسية من دواء أو طعام أو غيره؟|Any allergy to a medicine, food or anything else?'),[t('نازانم|لا أعرف|I don’t know'),t('نا، هیچی زانراو نییە|لا، لا شيء معروف|No, none known'),t('بەڵێ|نعم|Yes')],p.as,{one:true,change:k=>{ab.hidden=k!==2}}),ab=el(f,'div');ab.hidden=p.as!==2;
  const al=picks(ab,t('هەڵیان بژێرە|اخترها|Choose them'),ALLERGIES.map(t),p.al),ao=field(ab,t('هەستیاریی تر، و چی ڕوودەدات|حساسية أخرى، وماذا يحدث|Any other allergy, and what happens'),p.ao,{max:120,hint:t('ناوی دەرمانەکە بە ئینگلیزی لەسەر قوتووەکە بنووسە.|اكتب اسم الدواء بالإنجليزية كما على العلبة.|Copy the medicine’s name in English from the box.')});
  const at=picks(f,'⚠️ '+t('کامیان ڕاستە؟|أيها ينطبق؟|Which of these are true?'),ALERTS.map(t),p.at),co=picks(f,'🩺 '+t('نەخۆشییەکان|الأمراض|Conditions'),CONDITIONS.map(t),p.co,{hint:t('تەنها ئەوانەی پزیشک دەستنیشانی کردوون. خەمۆکی، دڵەڕاوکێ، دووجەمسەری و شیزۆفرینیا بە ئۆتۆماتیکی ناچنە سەر کارتەکە.|فقط ما شخّصه الطبيب. الاكتئاب والقلق وثنائي القطب والفصام لا تظهر على البطاقة تلقائياً.|Only what a doctor has diagnosed. Depression, anxiety, bipolar disorder and schizophrenia stay off the card unless you add them.')}),cx=field(f,t('نەخۆشی یان نەشتەرگەریی تر|مرض أو عملية أخرى|Other illness or operation'),p.cx,{max:160});
  const bl=picks(f,'🩸 '+t('جۆری خوێن|فصيلة الدم|Blood group'),[...BLOOD,t('نازانم|لا أعرف|Not known')],p.blood<0?8:p.blood,{one:true,hint:t('تەنها ئەگەر لە پشکنینێکدا نووسرابێت.|فقط إذا كانت مكتوبة في تحليل.|Only if it’s written on a test result.')});bl.f.querySelectorAll('span').forEach((s,k)=>{if(k<8)s.dir='ltr'});
  const tf=el(f,'fieldset');el(tf,'legend','📞 '+t('لە فریاکەوتندا پەیوەندی بە کێوە بکرێت؟|بمن نتصل عند الطوارئ؟|Who should be called in an emergency?'));const tel=[0,1].map(k=>[field(tf,t('ناو یان پەیوەندی|الاسم أو القرابة|Name or relation')+' '+num(k+1),p.tel[k]?.n,{max:40}),field(tf,t('ژمارەی مۆبایل|رقم الهاتف|Phone number')+' '+num(k+1),p.tel[k]?.p,{max:20,type:'tel'})]);
  const err=el(f,'p','','note red');err.hidden=true;err.setAttribute('role','alert');
  const r=row(f),ok=btn(r,t('پاشەکەوت بکە|احفظ|Save'),null,'go');ok.type='submit';ok.onclick=null;btn(r,t('پاشگەزبوونەوە|إلغاء|Cancel'),()=>go(old?'person':'home'));
  f.onsubmit=e=>{
   e.preventDefault();const y=latin(year.value.trim()),yy=+y,bad=s=>{err.textContent=s;err.hidden=false;err.scrollIntoView({block:'center'})};
   if(y&&!(Number.isInteger(yy)&&yy>1900&&yy<=new Date().getFullYear()))return bad(t('ساڵی لەدایکبوون ڕاست نییە.|سنة الميلاد غير صحيحة.|Check the year of birth.'));
   if(st.one===2&&!al.all.length&&!ao.value.trim())return bad(t('هەستیارییەکە هەڵبژێرە یان بینووسە.|اختر الحساسية أو اكتبها.|Choose or write the allergy.'));
   const c=H.fix({name:name.value,year:yy||0,blood:bl.one>7?-1:bl.one,as:st.one<0?0:st.one,al:st.one===2?al.all:[],ao:st.one===2?ao.value:'',co:co.all,cx:cx.value,at:at.all,tel:tel.map(([n,q])=>({n:n.value,p:q.value}))}),x={who:who.one<0?7:who.one,name:c.name,year:c.year,blood:c.blood,as:c.as,al:c.al,ao:c.ao,co:c.co,cx:c.cx,at:c.at,tel:c.tel};
   if(old)Object.assign(old,x,{dirty:true});else{const n={id:uid(),...x,news:'',ask:'',card:'',dirty:false,meds:[],log:{}};db.people.push(n);pid=n.id}
   if(save()){say(t('پاشەکەوت کرا|تم الحفظ|Saved'));go('person')}
  };
  if(old){const d=el(b,'details');el(d,'summary',t('سڕینەوەی ئەم کەسە|حذف هذا الشخص|Delete this person'));el(d,'p',t('هەموو زانیاری و دەرمانەکانی دەسڕێنەوە. ناگەڕێتەوە.|ستُحذف كل معلوماته وأدويته نهائياً.|All details and medicines will be deleted. This can’t be undone.'));btn(d,t('بەڵێ، بیسڕەوە|نعم، احذف|Yes, delete'),()=>{db.people=db.people.filter(z=>z!==old);save();go('home','')},'danger')}
 },
 med(b){
  const p=person();if(!p)return go('home');const old=p.meds.find(m=>m.id===mid),m=old||{n:'',s:'',w:'',f:'d',d:5,t:[]};
  el(b,'h2',old?t('گۆڕینی دەرمان|تعديل دواء|Change medicine'):t('زیادکردنی دەرمان|إضافة دواء|Add a medicine'));el(b,'p',t('تەنها ئەوە بنووسە کە لەسەر قوتوو یان ڕەچەتەکە نووسراوە. ئاگایی ژەم دیاری ناکات و پشکنین ناکات کە دەرمانەکان پێکەوە دەگونجێن یان نا.|انسخ فقط ما هو مكتوب على العلبة أو الوصفة. لا يحدد Agaii الجرعة، ولا يفحص تعارض الأدوية.|Copy only what’s on the box or prescription. Agaii doesn’t set doses, and it doesn’t check whether medicines are safe together.'),'note');
  const f=el(b,'form'),n=field(f,t('ناوی دەرمان، وەک سەر قوتووەکە|اسم الدواء كما على العلبة|Medicine name, as on the box'),m.n,{hint:t('بە ئینگلیزی، لەگەڵ هێزەکەی، وەک mg.|بالإنجليزية مع التركيز، مثل mg.|Include the strength, such as mg.')}),s=field(f,t('پزیشک چۆنی نووسیوە؟|كيف كتبه الطبيب؟|How did the doctor write it?'),m.s,{hint:t('بۆ نموونە: ١ حەب دوای نانخواردن|مثلاً: حبة واحدة بعد الأكل|For example: 1 tablet after food')}),w=field(f,t('بۆ چییە؟ (ئارەزوومەندانە)|لأي شيء؟ (اختياري)|What is it for? (optional)'),m.w,{max:120});
  const kinds=['d','w','n'],fr=picks(f,t('کەی؟|متى؟|When?'),[t('هەموو ڕۆژێک|كل يوم|Every day'),t('هەفتەی یەک ڕۆژ|يوم واحد في الأسبوع|One day a week'),t('تەنها لە کاتی پێویستدا|عند الحاجة فقط|Only when needed')],kinds.indexOf(m.f),{one:true,change:k=>set(k)}),wk=picks(f,'⚠️ '+t('کام ڕۆژ؟ تەنها ئەم ڕۆژە پیشان دەدرێت.|أي يوم؟ سيظهر في هذا اليوم فقط.|Which day? It will only show on this day.'),DAYS.map(t),m.d,{one:true}),tm=picks(f,t('چ کاتێک؟|في أي وقت؟|What time?'),TIMES.map(t),m.t),set=k=>{wk.f.hidden=k!==1;tm.f.hidden=k===2};set(kinds.indexOf(m.f));
  const err=el(f,'p','','note red');err.hidden=true;err.setAttribute('role','alert');const r=row(f),ok=btn(r,t('پاشەکەوت بکە|احفظ|Save'),null,'go');ok.type='submit';btn(r,t('پاشگەزبوونەوە|إلغاء|Cancel'),()=>go('person'));
  f.onsubmit=e=>{e.preventDefault();const k=kinds[fr.one]||'d',bad=q=>{err.textContent=q;err.hidden=false;err.scrollIntoView({block:'center'})};if(!n.value.trim())return bad(t('ناوی دەرمانەکە بنووسە.|اكتب اسم الدواء.|Write the medicine’s name.'));if(k==='d'&&!tm.all.length)return bad(t('لانیکەم یەک کات هەڵبژێرە.|اختر وقتاً واحداً على الأقل.|Choose at least one time.'));
   const x={...H.fix({meds:[{n:n.value,s:s.value,f:k,d:wk.one<0?5:wk.one,t:k==='n'?[]:tm.all}]}).meds[0],w:w.value.trim().slice(0,120)};
   if(!old&&current(p).some(z=>z.n.toLowerCase()===x.n.toLowerCase())&&!err.dataset.dup){err.dataset.dup=1;return bad(t('دەرمانێک بەم ناوە پێشتر هەیە. ئەگەر دڵنیایت، دووبارە «پاشەکەوت بکە» دابگرە.|يوجد دواء بهذا الاسم. إذا كنت متأكداً فاضغط «احفظ» مرة أخرى.|A medicine with this name is already on the list. If you’re sure, press Save again.'))}
   if(old)Object.assign(old,x);else p.meds.push({id:uid(),...x,start:iso(),end:'',why:''});p.dirty=true;if(save()){say(t('پاشەکەوت کرا|تم الحفظ|Saved'));go('person')}};
  if(old){const d=el(b,'details');el(d,'summary',t('ئەم دەرمانە وەستاوە|تم إيقاف هذا الدواء|This medicine has been stopped'));el(d,'p',t('هەندێک دەرمان نابێت لەناکاو بوەستێنرێن. تەنها ئەگەر پزیشک وەستاندوویەتی نیشانەی بکە.|بعض الأدوية يجب ألا تتوقف فجأة. علّم هنا فقط إذا أوقفه الطبيب.|Some medicines shouldn’t be stopped suddenly. Mark this only if the doctor stopped it.'),'note warn');const y=field(d,t('بۆچی وەستا؟ (ئارەزوومەندانە)|لماذا توقف؟ (اختياري)|Why was it stopped? (optional)'),'',{max:200});btn(row(d),t('پزیشک وەستاندی|أوقفه الطبيب|The doctor stopped it'),()=>{old.end=iso();old.why=y.value.trim();p.dirty=true;save();go('person')});btn(d,t('بە هەڵە زیادم کردبوو، بیسڕەوە|أضفته بالخطأ، احذفه|I added it by mistake, delete it'),()=>{p.meds=p.meds.filter(z=>z!==old);p.dirty=true;save();go('person')},'plain')}
 },
 card(b){
  const p=person();if(!p)return go('home');const o=(views.card.o||={})[pid]||=({name:true,priv:false});el(b,'h2','🚨 '+t('کارتی فریاکەوتن|بطاقة الطوارئ|Emergency card'));
  el(b,'p',t('هەر کەسێک کۆدەکە سکان بکات دەتوانێت ئەمە بخوێنێتەوە. تەنها ئەوەی لێ دابنێ کە لە فریاکەوتندا پێویستە.|كل من يمسح الرمز يستطيع قراءة هذا. ضع فيه ما تحتاجه الطوارئ فقط.|Anyone who scans the code can read this. Include only what an emergency needs.'),'note warn');
  const ck=(s,k)=>{const l=el(b,'label','','ck'),x=el(l,'input');x.type='checkbox';x.checked=o[k];x.onchange=()=>{o[k]=x.checked;draw()};el(l,'span',s)};ck(t('ناو لەسەر کارتەکە بێت|إظهار الاسم على البطاقة|Show the name on the card'),'name');if(p.co.some(k=>PRIVATE.includes(k)))ck(t('نەخۆشییە دەروونییەکانیش پیشان بدە|إظهار الأمراض النفسية أيضاً|Show mental-health conditions too'),'priv');
  if(p.co.some(k=>PRIVATE.includes(k))&&!o.priv&&current(p).length)el(b,'p',t('ئاگاداربە: ناوی دەرمانەکان لەوانەیە جۆری نەخۆشییەکە پیشان بدەن، بەڵام پزیشکی فریاکەوتن پێویستی پێیانە.|انتبه: قد تدل أسماء الأدوية على نوع المرض، لكن طبيب الطوارئ يحتاجها.|Note: medicine names may hint at the condition, but emergency doctors need them.'),'soft');
  const k=link(cardOf(p,o));if(k.cut)el(b,'p','⚠️ '+t('هەموو دەرمانەکان لە کۆدەکەدا جێیان نەبووەوە. کارتەکە بە ڕوونی ئەوە دەڵێت. پەڕەی پزیشکیش چاپ بکە.|لم تتسع البطاقة لكل الأدوية، وهي توضح ذلك. اطبع ورقة الطبيب أيضاً.|Not every medicine fitted in the code. The card says so clearly. Print the doctor page as well.'),'note red');
  const q=el(b,'div','','qr');q.append(window.agaiiQR.svg(k.u));q.firstChild.setAttribute('role','img');q.firstChild.setAttribute('aria-label',t('کۆدی QR ی کارتەکە|رمز QR للبطاقة|The card’s QR code'));
  const r=row(b);btn(r,'🖨 '+t('چاپی کارتی گیرفان|طباعة بطاقة المحفظة|Print wallet card'),()=>{p.card=iso();p.dirty=false;save(false);root.classList.add('wallet');print();setTimeout(()=>root.classList.remove('wallet'),800)},'go');
  btn(r,'🖼 '+t('کۆدەکە وەک وێنە|الرمز كصورة|Code as a picture'),()=>picture(k.u,p));const a=el(r,'a',t('تاقیکردنەوەی کارتەکە|تجربة البطاقة|Open the card'),'btn');a.href='card.html#'+k.u.split('#')[1];a.target='_blank';a.rel='noopener';
  el(b,'p',t('لە جزدان یان پشتی مۆبایل دایبنێ. خوێندنەوەی کۆدەکە پێویستی بە ئینتەرنێت هەیە، بۆیە زانیارییە گرنگەکان لەسەر کارتە چاپکراوەکەش نووسراون.|ضعها في المحفظة أو خلف الهاتف. مسح الرمز يحتاج إنترنت، لذلك المعلومات الأهم مكتوبة أيضاً على البطاقة المطبوعة.|Keep it in a wallet or behind your phone. Scanning needs internet, so the most important facts are printed on the card as well.'),'soft');
  H.show(el(b,'div'),k.c,i);wallet(b,k);back(row(b))
 },
 doctor(b){
  const p=person();if(!p)return go('home');el(b,'h2','🩺 '+t('پەڕەی پزیشک|ورقة الطبيب|Doctor page')).classList.add('noprint');
  const f=el(b,'div','','noprint'),a=field(f,t('لە دوا سەردانەوە چی گۆڕاوە؟|ماذا تغيّر منذ آخر زيارة؟|What has changed since the last visit?'),p.news,{area:1,max:1500}),c=field(f,t('گرنگترین پرسیارەکانم|أهم أسئلتي|My most important questions'),p.ask,{area:1,max:1500});
  el(f,'p',t('وشەکانی خۆت وەک خۆیان دەمێننەوە و وەرناگێڕدرێن. ئەوانی تر دەبنە زمانی هەڵبژێردراو.|كلماتك تبقى كما كتبتها ولا تُترجم. بقية المعلومات تظهر باللغة المختارة.|Your own words stay as you wrote them and aren’t translated. Everything else appears in the language you choose.'),'soft');
  a.oninput=()=>{p.news=a.value;save(false);sheet()};c.oninput=()=>{p.ask=c.value;save(false);sheet()};
  picks(f,t('زمانی پزیشک|لغة الطبيب|The doctor’s language'),['کوردی','العربية','English'],docLang,{one:true,change:k=>{docLang=k;sheet()}});
  const box=el(b,'div','','print doc'),sheet=()=>doctor(box,p,docLang);sheet();const r=row(b);btn(r,'🖨 '+t('چاپ یان PDF|طباعة أو PDF|Print or PDF'),()=>print(),'go');
  const cp=btn(r,'📋 '+t('کۆپیی دەق|نسخ النص|Copy as text'),async()=>{try{await navigator.clipboard.writeText(box.innerText);cp.textContent='✓ '+t('کۆپی کرا|تم النسخ|Copied')}catch{say(t('کۆپی نەکرا|تعذّر النسخ|Couldn’t copy'))}});back(row(b))
 },
 backup(b){
  el(b,'h2','💾 '+t('کۆپی و گەڕاندنەوە|النسخ والاستعادة|Backup and restore'));if(!crypto.subtle){el(b,'p',t('ئەم وێبگەڕە ناتوانێت فایلی قفڵدار دروست بکات.|هذا المتصفح لا يستطيع إنشاء ملف مقفل.|This browser can’t make a locked file.'),'note red');return back(row(b),'home')}
  if(db.people.length){el(b,'h3',t('١. کۆپییەکی قفڵدار|١. نسخة مقفلة|1. A locked backup'));el(b,'p',t('وشەیەکی نهێنی دابنێ، لانیکەم ٨ پیت. ئەگەر لەبیرت چوو، هیچ کەس، تەنانەت ئێمەش، ناتوانێت فایلەکە بکاتەوە.|اختر عبارة سر من ٨ أحرف على الأقل. إذا نسيتها فلن يستطيع أحد، ولا نحن، فتح الملف.|Choose a passphrase of at least 8 characters. If you forget it, nobody can open the file, including us.'),'soft');
   const a=field(b,t('وشەی نهێنی|عبارة السر|Passphrase'),'',{type:'password',max:200}),c=field(b,t('دووبارەی بکەرەوە|أعدها|Repeat it'),'',{type:'password',max:200});a.dir=c.dir='ltr';a.autocomplete=c.autocomplete='new-password';
   btn(row(b),t('فایلەکە دروست بکە|أنشئ الملف|Make the file'),async()=>{if(a.value.length<8)return say(t('لانیکەم ٨ پیت|٨ أحرف على الأقل|At least 8 characters'));if(a.value!==c.value)return say(t('هەردوو وشەکە وەک یەک نین|العبارتان غير متطابقتين|The two don’t match'));
    try{const file=await lock(a.value),nm='agaii-family-'+iso()+'.txt',f=new File([file],nm,{type:'text/plain'});if(navigator.canShare?.({files:[f]})&&/iPhone|iPad|Android/.test(navigator.userAgent))await navigator.share({files:[f]});else download(f,nm);db.saved=iso();db.edits=0;save(false);say(t('فایلەکە دروست کرا. لە شوێنێکی دەرەوەی ئەم مۆبایلە هەڵیبگرە.|تم إنشاء الملف. احفظه خارج هذا الهاتف.|File made. Keep it somewhere outside this phone.'),7000);a.value=c.value=''}catch(e){if(e?.name!=='AbortError')say(t('فایلەکە دروست نەکرا|تعذّر إنشاء الملف|Couldn’t make the file'))}},'go')}
  el(b,'h3',t('گەڕاندنەوە لە فایل|الاستعادة من ملف|Restore from a file'));const l=el(b,'label',t('فایلەکە هەڵبژێرە|اختر الملف|Choose the file'),'f'),x=el(b,'input');x.type='file';x.accept='.txt,.agaii,text/plain,application/json';x.id='f'+(++fid);l.htmlFor=x.id;const w=field(b,t('وشە نهێنییەکەی|عبارة السر|Its passphrase'),'',{type:'password',max:200});w.dir='ltr';const out=el(b,'div');
  btn(row(b),t('فایلەکە بکەرەوە|افتح الملف|Open the file'),async()=>{out.replaceChildren();if(!x.files[0])return say(t('فایلێک هەڵبژێرە|اختر ملفاً|Choose a file'));try{if(x.files[0].size>5e6)throw 0;const n=await unlock(await x.files[0].text(),w.value);const c=el(out,'div','','note warn');el(c,'p',t('ئەم فایلە: |هذا الملف: |This file has: ')+n.people.map(label).join(t('، |، |, '))+(n.at?' · '+nice(n.at):''));if(db.people.length)el(c,'p',t('هەموو زانیارییەکانی ئێستای ئەم مۆبایلە دەگۆڕێتەوە: |سيستبدل كل المعلومات الموجودة على هذا الهاتف: |It will replace everything on this phone now: ')+db.people.map(label).join(t('، |، |, ')));btn(c,t('بەڵێ، بیگەڕێنەرەوە|نعم، استعدها|Yes, restore'),()=>{const old=db;db={...n.db,ok:true,saved:iso(),edits:0};if(!save(false)){db=old;return}say(t('گەڕێندرایەوە|تمت الاستعادة|Restored'));go('home')})}catch{const c=el(out,'p',t('نەکرایەوە. وشە نهێنییەکە یان فایلەکە هەڵەیە.|تعذّر الفتح. العبارة أو الملف غير صحيح.|Couldn’t open it. The passphrase or the file is wrong.'),'note red');c.setAttribute('role','alert')}});
  if(db.people.length){const d=el(b,'details');el(d,'summary',t('سڕینەوەی هەموو شتێک لەم مۆبایلەدا|حذف كل شيء من هذا الهاتف|Delete everything from this phone'));el(d,'p',t('ناگەڕێتەوە، مەگەر کۆپییەکت هەبێت.|لا يمكن التراجع إلا إذا كانت لديك نسخة.|This can’t be undone unless you have a backup.'));btn(d,t('بەڵێ، هەمووی بسڕەوە|نعم، احذف الكل|Yes, delete everything'),()=>{try{localStorage.removeItem(KEY)}catch{}db={v:1,ok:false,saved:'',edits:0,people:[]};go('home','')},'danger')}
  back(row(b),'home')
 }
};

/* ---------- Doctor page ---------- */
function doctor(b,p,k){
 b.replaceChildren();b.lang=langs[k];b.dir=k===2?'ltr':'rtl';const T=s=>s.split('|')[k],N=n=>digits(n,k),day=iso(),D=s=>N(s.split('-').reverse().join('/')),h=s=>el(b,'h3',T(s));
 el(b,'h2',(p.name||T(WHO[p.who][1]))).dir='auto';const age=p.year?new Date().getFullYear()-p.year:0;el(b,'p',[p.year?T('تەمەن نزیکەی |العمر حوالي |Age about ')+N(age)+' ('+N(p.year)+')':'',p.blood>=0?T('جۆری خوێن بەپێی خێزان: |فصيلة الدم بحسب العائلة: |Blood group (family report): ')+'\u2066'+BLOOD[p.blood]+'\u2069':'',T('ڕێکەوت: |التاريخ: |Date: ')+D(day)].filter(Boolean).join(' · '));
 h('هەستیاری|الحساسية|Allergies');el(b,'p',p.as===0?T(H.L.no):p.as===1?T(H.L.none):[...p.al.map(x=>T(ALLERGIES[x])),p.ao].filter(Boolean).join(T('، |، |, ')),p.as===1?'':'big');
 if(p.at.length){h('ئاگاداریی گرنگ|تنبيهات مهمة|Critical alerts');const u=el(b,'ul');p.at.forEach(x=>el(u,'li',T(ALERTS[x])))}
 h('نەخۆشییەکان (بەپێی نەخۆش/خێزان)|الأمراض (بحسب المريض/العائلة)|Conditions (patient/family report)');if(p.co.length||p.cx){const u=el(b,'ul');p.co.forEach(x=>el(u,'li',T(CONDITIONS[x])));if(p.cx)el(u,'li',p.cx).dir='auto'}else el(b,'p',T('هیچی تۆمار نەکراوە|لا شيء مسجّل|None recorded'));
 h('دەرمانەکانی ئێستا|الأدوية الحالية|Current medicines');const list=current(p);
 if(list.length){const HEADS=['دەرمان|الدواء|Medicine','وەک نووسراوە|كما كُتب|As written','کات|الوقت|When','٧ ڕۆژی ڕابردوو|آخر ٧ أيام|Last 7 days'],tb=el(b,'table'),r=el(el(tb,'thead'),'tr');HEADS.forEach(s=>el(r,'th',T(s)).scope='col');const body=el(tb,'tbody');
  for(const m of list){const e=el(body,'tr'),c=el(e,'td');el(c,'b',m.n).dir='auto';if(m.w){el(c,'br');el(c,'span',T('بۆ: |لأجل: |For: ')+m.w).dir='auto'}if(m.start){el(c,'br');el(c,'span',T('تۆمارکراوە لە |مسجّل منذ |Recorded since ')+D(m.start),'soft')}el(e,'td',m.s||'—').dir='auto';el(e,'td',when(m,k));
   let due=0,done=0,times=0;for(let j=1;j<=7;j++){const d=shift(day,-j),L=p.log[d]||{};if(m.start&&d<m.start)continue;if(m.f==='n')times+=(L[m.id+'n']||[]).length;else if(m.f!=='w'||m.d===dow(d))for(const s of m.t.length?m.t:[4]){due++;if(L[m.id+s])done++}}
   el(e,'td',m.f==='n'?T('جار: |مرات: |Times used: ')+N(times):due?N(done)+T(' لە | من | of ')+N(due)+T(' نیشانە کراوە| مسجّلة| marked'):'—');[...e.children].forEach((x,j)=>{if(j)x.dataset.h=T(HEADS[j])})}
  el(b,'p',T('«نیشانە نەکراوە» مانای ئەوە نییە دەرمانەکە بەکار نەهاتووە.|عدم التسجيل لا يعني أن الجرعة لم تؤخذ.|A dose that isn’t marked was not necessarily missed.'),'soft')}
 else el(b,'p',T('هیچی تۆمار نەکراوە|لا شيء مسجّل|None recorded'));
 const old=p.meds.filter(m=>m.end&&m.end>=shift(day,-183));if(old.length){h('دەرمانە وەستاوەکان (٦ مانگ)|أدوية توقفت (٦ أشهر)|Stopped medicines (last 6 months)');const u=el(b,'ul');old.forEach(m=>el(u,'li',m.n+(m.s?' ('+m.s+')':'')+' · '+D(m.end)+(m.why?' · '+m.why:'')).dir='auto')}
 for(const [s,x] of [['لە دوا سەردانەوە چی گۆڕاوە (بە وشەی خۆیان)|ما تغيّر منذ آخر زيارة (بكلماتهم)|What has changed (in their own words)',p.news],['پرسیارەکانیان|أسئلتهم|Their questions',p.ask]])if(x.trim()){h(s);const e=el(b,'p',x);e.dir='auto';e.style.whiteSpace='pre-wrap'}
 el(b,'p',T('لەلایەن نەخۆش یان خێزانەکەیەوە بە Agaii نووسراوە. تۆماری پزیشکی نییە؛ تکایە دڵنیا ببەرەوە.|كتبها المريض أو عائلته باستخدام Agaii. ليست سجلاً طبياً؛ يرجى التحقق.|Written by the patient or family using Agaii. Not a clinical record; please verify.'),'soft')
}

/* ---------- Wallet card and picture ---------- */
function wallet(b,{u,c}){
 const w=el(b,'div');w.id='wallet';const a=el(w,'div'),q=el(w,'div');el(a,'b','✚ EMERGENCY · طوارئ','t');el(a,'p',(c.name||'')+(c.year?'  ('+c.year+')':''),'n').dir='auto';
 const en=s=>s.split('|')[2],ar=s=>s.split('|')[1],line=(k,x)=>{const p=el(a,'p');el(p,'b',k+': ');el(p,'span',x).dir='auto'};
 line('ALLERGY · حساسية',c.as===0?'NOT RECORDED · غير مسجّل':c.as===1?'None known · لا توجد':[...c.al.map(k=>en(ALLERGIES[k])+' · '+ar(ALLERGIES[k])),c.ao].filter(Boolean).join(', '));if(c.at.length)line('ALERT · تنبيه',c.at.map(k=>en(ALERTS[k])).join(', '));if(c.co.length||c.cx)line('CONDITIONS',[...c.co.map(k=>en(CONDITIONS[k])),c.cx].filter(Boolean).join(', '));for(const x of c.tel)line('CALL · اتصل',(x.n?x.n+' ':'')+'\u2066'+x.p+'\u2069');
 const d=el(q,'div','','q');d.append(window.agaiiQR.svg(u));const e=el(q,'div');el(e,'p','Scan for medicines and full details').lang='en';const f=el(e,'p','امسح الرمز للأدوية والتفاصيل');f.dir='rtl';const g=el(e,'p','بۆ دەرمان و وردەکاری سکانی بکە');g.dir='rtl';el(e,'p',c.day);
}
function download(file,name){const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function picture(u,p){
 const m=window.agaiiQR(u),n=m.length,s=Math.max(8,Math.floor(1000/(n+8))),S=(n+8)*s,c=document.createElement('canvas'),head=120;c.width=S;c.height=S+head;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,S,S+head);x.fillStyle='#b3261e';x.fillRect(0,0,S,head);x.fillStyle='#fff';x.font='bold 46px Agaii,Arial';x.textAlign='center';x.fillText('✚ EMERGENCY · طوارئ · فریاکەوتن',S/2,76,S-40);x.fillStyle='#000';m.forEach((r,y)=>r.forEach((v,k)=>{if(v)x.fillRect((k+4)*s,(y+4)*s+head,s,s)}));
 c.toBlob(async b=>{if(!b)return;const f=new File([b],'emergency-code.png',{type:'image/png'});p.card=iso();p.dirty=false;save(false);try{if(navigator.canShare?.({files:[f]})&&/iPhone|iPad|Android/.test(navigator.userAgent))await navigator.share({files:[f]});else download(f,f.name)}catch{}},'image/png')
}

/* ---------- Locked backup: AES-256-GCM with a key made from the passphrase ---------- */
const b64=a=>{let s='';new Uint8Array(a).forEach(x=>s+=String.fromCharCode(x));return btoa(s)},un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),ROUNDS=400000;
const keyOf=async(pass,salt,n,use)=>crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:n,hash:'SHA-256'},await crypto.subtle.importKey('raw',new TextEncoder().encode(pass.normalize('NFKC')),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,[use]);
async function lock(pass){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),d=await crypto.subtle.encrypt({name:'AES-GCM',iv},await keyOf(pass,salt,ROUNDS,'encrypt'),new TextEncoder().encode(JSON.stringify({at:iso(),db})));return JSON.stringify({agaii:'family-backup',v:1,n:ROUNDS,salt:b64(salt),iv:b64(iv),data:b64(d)})}
async function unlock(text,pass){const f=JSON.parse(text);if(f.agaii!=='family-backup'||f.v!==1||!(f.n>=1e5&&f.n<=5e6))throw 0;const d=await crypto.subtle.decrypt({name:'AES-GCM',iv:un64(f.iv)},await keyOf(pass,un64(f.salt),f.n,'decrypt'),un64(f.data)),o=JSON.parse(new TextDecoder().decode(d)),x=check(o.db);if(!x)throw 0;return {db:x,people:x.people,at:date(o.at)}}

/* ---------- Page ---------- */
function draw(){
 root.lang=langs[i];root.dir=i===2?'ltr':'rtl';document.querySelectorAll('nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{if((view==='edit'||view==='med')&&app.querySelector('form')&&dirtyForm&&!confirm(t('ئەوەی نووسیوتە ون دەبێت. زمان بگۆڕم؟|ستفقد ما كتبته. هل أغيّر اللغة؟|You’ll lose what you’ve typed. Change language?')))return;i=j;const u=new URL(location.href);u.searchParams.set('lang',langs[i]);history.replaceState(null,'',u);draw()}});
 $('home').href=['./','ar.html','en.html'][i];$('title').textContent=t('تەندروستیی خێزان|صحة العائلة|Family Health');document.title=$('title').textContent+' · Agaii';$('lead').textContent=view==='home'?t('دەرمان، هەستیاری و کارتی فریاکەوتن بۆ هەموو خێزانەکەت.|الأدوية والحساسية وبطاقة الطوارئ لكل العائلة.|Medicines, allergies and an emergency card for your whole family.'):'';
 $('foot').textContent=t('ئەم ئامرازە یارمەتیدەرە، نەک تۆماری پزیشکی یان زەنگی دەرمان. لە فریاکەوتندا پەیوەندی بکە: ١٢٢ لە کوردستان، ٩١١ لە باقیی عێراق.|هذه أداة مساعدة، وليست سجلاً طبياً ولا منبّهاً للدواء. في الطوارئ اتصل: ١٢٢ في كوردستان، ٩١١ في باقي العراق.|This is an aid, not a medical record or a medicine alarm. In an emergency, call 122 in Kurdistan or 911 in the rest of Iraq.');
 dirtyForm=false;app.replaceChildren();if(broken){el(app,'h2',t('زانیارییەکان ناخوێنرێنەوە|تعذّرت قراءة المعلومات|The saved information can’t be read'));el(app,'p',t('هیچ شتێکمان نەسڕیوەتەوە. ئەگەر کۆپییەکت هەیە، بیگەڕێنەرەوە.|لم نحذف شيئاً. إذا كانت لديك نسخة فاستعدها.|Nothing has been deleted. If you have a backup, restore it.'),'note red');btn(row(app),t('کۆپی و گەڕاندنەوە|النسخ والاستعادة|Backup and restore'),()=>{broken=false;go('backup')},'go');return}
 views[view](app)
}
let dirtyForm=false;app.addEventListener('input',e=>{if(e.target.closest('form'))dirtyForm=true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(view==='home')&&day!==iso()&&seenDay!==iso()){day=iso();seenDay=day;draw()}});let seenDay=iso();
window.agaiiFamily={lock,unlock,get db(){return db},link,cardOf};
draw()
})();
