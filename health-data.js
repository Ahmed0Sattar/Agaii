// Words shared by the family record, the emergency card and the doctor page.
// Numbers are stored on printed cards: only ADD to the end of these lists. Never reorder or remove.
window.agaiiHealth=(()=>{
'use strict';
const CONDITIONS=['بەرزیی پەستانی خوێن|ارتفاع ضغط الدم|High blood pressure','شەکرەی جۆری ١|السكري من النوع الأول|Type 1 diabetes','شەکرەی جۆری ٢|السكري من النوع الثاني|Type 2 diabetes','نەخۆشیی دڵ|مرض في القلب|Heart disease','لاوازیی دڵ|قصور القلب|Heart failure','جەڵتەی مێشک لە پێشوودا|جلطة دماغية سابقة|Previous stroke','ڕەبۆ|الربو|Asthma','نەخۆشیی درێژخایەنی سییەکان|الانسداد الرئوي المزمن|COPD','فێ (پەرکەم)|الصرع|Epilepsy','نەخۆشیی گورچیلە|مرض في الكلى|Kidney disease','نەخۆشیی جگەر|مرض في الكبد|Liver disease','نەخۆشیی ڕژێنی دەرەقی|مرض الغدة الدرقية|Thyroid disease','تالاسیمیا|الثلاسيميا|Thalassaemia','کەمخوێنیی داسی|فقر الدم المنجلي|Sickle cell disease','کەمیی G6PD (فەڤیزم)|نقص G6PD (التفوّل)|G6PD deficiency (favism)','نەخۆشیی خوێنبەربوون (هیمۆفیلیا)|اضطراب نزفي (الهيموفيليا)|Bleeding disorder (haemophilia)','شێرپەنجە|السرطان|Cancer','خەمۆکی|الاكتئاب|Depression','دڵەڕاوکێ|القلق|Anxiety disorder','دووجەمسەری|ثنائي القطب|Bipolar disorder','شیزۆفرینیا|الفصام|Schizophrenia','دیمێنشیا (لەبیرچوونەوە)|الخرف|Dementia','پارکینسۆن|باركنسون|Parkinson’s disease','ئۆتیزم|التوحد|Autism'];
// Left off the card unless the person adds them: a card may be read by anyone who finds it
const PRIVATE=[17,18,19,20];
const ALLERGIES=['پەنسلین|البنسلين|Penicillin','ئەسپرین|الأسبرين|Aspirin','ئیبوپرۆفین و هاوشێوەکانی|الإيبوبروفين وما يشبهه|Ibuprofen and similar (NSAIDs)','دەرمانی سەلفا|أدوية السلفا|Sulfa medicines','بەنجی ناوچەیی|التخدير الموضعي|Local anaesthetic','ماددەی ڕەنگی تیشک|صبغة الأشعة|X-ray contrast','لاتێکس|اللاتكس|Latex','گوێز و چەرەسات|المكسرات|Nuts','هێلکە|البيض|Eggs','شیر|الحليب|Milk','ماسی و گیاندارانی دەریایی|السمك والمأكولات البحرية|Fish or shellfish','پێوەدانی هەنگ یان زەردەواڵە|لسعة النحل أو الدبور|Bee or wasp stings'];
const ALERTS=['دەرمانی ڕوونکەرەوەی خوێن بەکاردەهێنێت|يستعمل دواءً مميّعاً للدم|Takes a blood thinner','ئینسولین بەکاردەهێنێت|يستعمل الأنسولين|Uses insulin','ئامێری ڕێکخستنی لێدانی دڵی هەیە|لديه منظم ضربات القلب|Has a pacemaker or ICD','دووگیانە|حامل|Pregnant','شووشتنی گورچیلە دەکات (دیالیز)|يخضع لغسيل الكلى|On dialysis','بۆ ماوەی درێژ ستیرۆید بەکاردەهێنێت|يستعمل الستيرويد لفترة طويلة|Takes long-term steroids','بەرگریی لەشی لاوازە|مناعته ضعيفة|Weakened immune system','ئەندامی بۆ چێنراوە|لديه عضو مزروع|Has an organ transplant','باش نابیستێت|ضعيف السمع|Hard of hearing','تەنها کوردی دەزانێت|يتكلم الكردية فقط|Speaks only Kurdish'];
const BLOOD=['A+','A−','B+','B−','AB+','AB−','O+','O−'];
const TIMES=['بەیانی|صباحاً|Morning','نیوەڕۆ|ظهراً|Noon','ئێوارە|مساءً|Evening','پێش خەوتن|قبل النوم|Bedtime'];
const DAYS=['یەکشەممە|الأحد|Sunday','دووشەممە|الاثنين|Monday','سێشەممە|الثلاثاء|Tuesday','چوارشەممە|الأربعاء|Wednesday','پێنجشەممە|الخميس|Thursday','هەینی|الجمعة|Friday','شەممە|السبت|Saturday'];
const digits=(n,i)=>i===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const when=(m,i)=>{const t=s=>s.split('|')[i];return m.f==='n'?t('لە کاتی پێویستدا|عند الحاجة|Only when needed'):(m.f==='w'?t('تەنها هەفتانە، ڕۆژی |مرة في الأسبوع فقط، يوم |ONCE A WEEK only, on ')+t(DAYS[m.d]||DAYS[0])+(m.t.length?' · ':''):'')+m.t.map(k=>t(TIMES[k])).join(t('، |، |, '))};

/* ---------- The card: short text inside a link. The part after # is never sent to a website. ---------- */
const clean=(s,n)=>String(s??'').replace(/[\u0000-\u001f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,' ').trim().slice(0,n),ints=(a,max)=>Array.isArray(a)?[...new Set(a.filter(x=>Number.isInteger(x)&&x>=0&&x<max))]:[];
// allergy state: 0 not recorded, 1 none known, 2 listed
function fix(c){
 return {name:clean(c.name,60),year:Number.isInteger(c.year)&&c.year>1900&&c.year<2101?c.year:0,blood:Number.isInteger(c.blood)&&BLOOD[c.blood]?c.blood:-1,as:[0,1,2].includes(c.as)?c.as:0,al:ints(c.al,ALLERGIES.length),ao:clean(c.ao,120),co:ints(c.co,CONDITIONS.length),cx:clean(c.cx,160),at:ints(c.at,ALERTS.length),
  meds:(Array.isArray(c.meds)?c.meds:[]).slice(0,25).map(m=>({n:clean(m.n,60),s:clean(m.s,60),f:['d','w','n'].includes(m.f)?m.f:'d',d:Number.isInteger(m.d)&&m.d>=0&&m.d<7?m.d:0,t:ints(m.t,4).sort()})).filter(m=>m.n),
  tel:(Array.isArray(c.tel)?c.tel:[]).slice(0,3).map(x=>({n:clean(x.n,40),p:clean(x.p,20).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[^\d+]/g,'')})).filter(x=>x.p),day:/^\d{4}-\d\d-\d\d$/.test(c.day)?c.day:'',more:c.more?1:0};
}
// Kurdish and Arabic letters take one byte each, so the printed code has fewer, bigger dots. Only add to the end of LETTERS.
const LETTERS='ءآأؤإئابةتثجحخدذرزسشصضطظعغفقكلمنهوىيپچژڕڵڤگکێۆەیھ،؛؟٠١٢٣٤٥٦٧٨٩ًٌٍَُِّْـ\u200c–—’“”°·×±µ';
const bytes=s=>{const o=[];for(const ch of s){const c=ch.codePointAt(0),k=LETTERS.indexOf(ch);if(c<128)o.push(c);else if(k>=0)o.push(128+k);else o.push(255,c>>16,c>>8&255,c&255)}return o};
const letters=a=>{let s='';for(let k=0;k<a.length;k++){if(a[k]<128)s+=String.fromCharCode(a[k]);else if(a[k]===255){s+=String.fromCodePoint(a[k+1]<<16|a[k+2]<<8|a[k+3]);k+=3}else{if(!LETTERS[a[k]-128])throw 0;s+=LETTERS[a[k]-128]}}return s};
const F='\u001f',R='\u001e',G='\u001d',nums=a=>a.map(x=>String.fromCharCode(48+x)).join(''),unnums=s=>[...(s||'')].map(x=>x.charCodeAt(0)-48);
function pack(c){
 c=fix(c);const a=['1',c.day.replace(/-/g,''),c.name,c.year||'',c.blood<0?'':c.blood,c.as,nums(c.al),c.ao,nums(c.at),nums(c.co),c.cx,c.meds.map(m=>[m.n,m.s,m.f==='d'?m.t.join(''):m.f==='w'?'w'+m.d+m.t.join(''):'n'].join(G)).join(R),c.tel.map(x=>x.n+G+x.p).join(R),c.more||''];
 return btoa(String.fromCharCode(...bytes(a.join(F)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
}
function unpack(s){
 try{const a=letters([...atob(s.replace(/-/g,'+').replace(/_/g,'/'))].map(x=>x.charCodeAt(0))).split(F);if(a[0]!=='1'||a.length!==14)return null;const d=a[1],rows=x=>x?x.split(R).map(y=>y.split(G)):[];
  return fix({day:d.slice(0,4)+'-'+d.slice(4,6)+'-'+d.slice(6,8),name:a[2],year:+a[3],blood:a[4]===''?-1:+a[4],as:+a[5],al:unnums(a[6]),ao:a[7],at:unnums(a[8]),co:unnums(a[9]),cx:a[10],meds:rows(a[11]).map(m=>{const x=m[2]||'';return {n:m[0],s:m[1],f:x[0]==='w'?'w':x[0]==='n'?'n':'d',d:x[0]==='w'?+x[1]:0,t:[...(x[0]==='w'?x.slice(2):x[0]==='n'?'':x)].map(Number)}}),tel:rows(a[12]).map(x=>({n:x[0],p:x[1]})),more:a[13]==='1'})
 }catch{return null}
}
const el=(p,tag,text='',cls='')=>{const e=document.createElement(tag);if(text!=='')e.textContent=text;if(cls)e.className=cls;p?.append(e);return e};
// Coded facts in all three languages at once, the reader's own first
const three=(p,s,i,tag='li')=>{const a=s.split('|'),e=el(p,tag),o=[i,...[2,1,0].filter(k=>k!==i)];o.forEach((k,n)=>{const x=el(e,n?'small':'b',a[k]);x.lang=['ckb','ar','en'][k];x.dir=k===2?'ltr':'rtl'});return e};
const L={title:'کارتی فریاکەوتن|بطاقة طوارئ|Emergency medical card',at:'ئاگاداریی گرنگ|تنبيهات مهمة|Critical alerts',al:'هەستیاری|الحساسية|Allergies',co:'نەخۆشییەکان|الأمراض|Conditions',me:'دەرمانەکانی ئێستا|الأدوية الحالية|Current medicines',no:'تۆمار نەکراوە. لە خێزانەکەی بپرسە.|غير مسجّل. اسأل العائلة.|NOT RECORDED. Ask the family.',none:'هیچ هەستیارییەکی زانراوی نییە|لا توجد حساسية معروفة|No known allergies',blood:'جۆری خوێن|فصيلة الدم|Blood group',bn:'لەلایەن خێزانەوە نووسراوە. پێش گواستنەوەی خوێن پشکنین پێویستە.|بحسب العائلة. يجب الفحص قبل نقل الدم.|As reported by family. Test before any transfusion.',tel:'پەیوەندی بە خێزانەوە بکە|اتصل بالعائلة|Call the family',by:'لەلایەن کەسەکە یان خێزانەکەیەوە نووسراوە، نەک پزیشک. دڵنیا ببەرەوە.|كتبها الشخص أو عائلته، وليس طبيباً. يرجى التحقق.|Written by the person or family, not a clinician. Please verify.',date:'نوێکراوەتەوە لە|آخر تحديث|Updated',more:'لیستەکە تەواو نییە: شوێن نەبوو بۆ هەموو دەرمانەکان. لە خێزانەکەی بپرسە.|القائمة غير كاملة: لم تتسع البطاقة لكل الأدوية. اسأل العائلة.|LIST NOT COMPLETE: not every medicine fitted. Ask the family.'};
function show(box,c,i){
 c=fix(c);box.replaceChildren();box.classList.add('mc');const t=s=>s.split('|')[i],num=n=>digits(n,i);
 const head=el(box,'div','','mc-head');el(head,'span','✚').setAttribute('aria-hidden','true');const ht=el(head,'div');el(ht,'small',L.title.split('|')[2]+' · '+L.title.split('|')[1]).lang='en';const nm=el(ht,'h2',c.name||t('ناوی نەنووسراوە|الاسم غير مكتوب|Name not given'));nm.dir='auto';
 const meta=[];if(c.year)meta.push(t('لەدایکبووی |مواليد |Born ')+num(c.year));if(meta.length)el(ht,'p',meta.join(' · '));
 const block=(k,cls='')=>{const s=el(box,'section','',cls),h=three(s,L[k],i,'h3');return s};
 let s=block('al','red');if(c.as===0)three(s,L.no,i,'p').className='unknown';else if(c.as===1)three(s,L.none,i,'p');else{const u=el(s,'ul');c.al.forEach(k=>three(u,ALLERGIES[k],i));if(c.ao){const e=el(u,'li');el(e,'b',c.ao).dir='auto'}}
 if(c.at.length){s=block('at','amber');const u=el(s,'ul');c.at.forEach(k=>three(u,ALERTS[k],i))}
 if(c.co.length||c.cx){s=block('co');const u=el(s,'ul');c.co.forEach(k=>three(u,CONDITIONS[k],i));if(c.cx)el(el(u,'li'),'b',c.cx).dir='auto'}
 s=block('me');if(!c.meds.length)three(s,L.no,i,'p').className='unknown';else{const u=el(s,'ul');for(const m of c.meds){const e=el(u,'li');el(e,'b',m.n).dir='auto';if(m.s)el(e,'span',m.s).dir='auto';el(e,'small',when(m,i));if(i!==2){const x=el(e,'small',when(m,2));x.lang='en';x.dir='ltr'}else{const x=el(e,'small',when(m,1));x.lang='ar';x.dir='rtl'}}}
 if(c.more)three(s,L.more,i,'p').className='unknown';
 if(c.blood>=0){s=block('blood');const b=el(s,'p',BLOOD[c.blood],'bg');b.dir='ltr';three(s,L.bn,i,'p').className='soft'}
 if(c.tel.length){s=block('tel','tel');for(const x of c.tel){const a=el(s,'a','📞 '+(x.n?x.n+' · ':''),'call');a.href='tel:'+x.p;const n=el(a,'bdi',x.p);n.dir='ltr'}}
 const f=el(box,'footer');three(f,L.by,i,'p');if(c.day){const p=el(f,'p',t(L.date)+': ');el(p,'bdi',num(c.day.split('-').reverse().join('/')))}
}
return {CONDITIONS,PRIVATE,ALLERGIES,ALERTS,BLOOD,TIMES,DAYS,digits,when,fix,pack,unpack,show,three,el,L};
})();
