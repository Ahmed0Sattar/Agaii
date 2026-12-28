/* Worry journal: write a prediction, come back, record what happened. Kept in memory unless the visitor chooses to save it. */
(()=>{
'use strict';
const $=id=>document.getElementById(id),langs=['ckb','ar','en'],KEY='agaii.worryjournal.v1',stage=$('stage'),root=document.documentElement,LIMIT=3;
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang'))),items=[],keep=false,cur,msg='',bad=false,asking=null;
const t=s=>s.split('|')[i],num=n=>i===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),pc=n=>num(n)+(i===2?'%':'٪');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),plus=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return iso(d)},today=()=>plus(0);
const isDate=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&!Number.isNaN(+new Date(s+'T12:00:00')),blank=()=>({text:'',likely:50,due:plus(1)});
const valid=x=>x&&typeof x.text==='string'&&x.text&&x.text.length<=200&&Number.isInteger(x.likely)&&x.likely>=0&&x.likely<=100&&isDate(x.made)&&isDate(x.due)&&[null,'no','yes'].includes(x.out)&&[null,'better','same','worse'].includes(x.cope);
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&Array.isArray(d.items)){keep=true;items=d.items.filter(valid)}else if(keep){keep=false;items=[]}}catch{}}
function store(){try{if(keep)localStorage.setItem(KEY,JSON.stringify({items:items.slice(-120)}));else localStorage.removeItem(KEY);return true}catch{return false}}
const save=()=>{if(keep&&!store()){bad=true;msg=t('پاشەکەوت نەکرا.|تعذّر الحفظ.|Could not save.')}};
const day=s=>{const x=new Date(s+'T12:00:00');if(s===today())return t('ئەمڕۆ|اليوم|today');if(s===plus(1))return t('سبەی|غداً|tomorrow');return num(x.getDate())+'/'+num(x.getMonth()+1)};
function add(p,tag,text='',cls='',fn){const e=document.createElement(tag);if(text!=='')e.textContent=text;if(cls)e.className=cls;if(tag==='button')e.type='button';if(fn)e.onclick=fn;p.append(e);return e}
function form(p){
 const made=items.filter(x=>x.made===today()).length,s=add(p,'section');add(s,'h2',t('پێشبینییەکی نوێ|توقّع جديد|A new prediction'));
 if(made>=LIMIT){add(add(s,'div','','box'),'b',t('ئەمڕۆ سێت نووسی. بەسە. ئەوانی تر بۆ کاتی نیگەرانی یان سبەی.|كتبت ثلاثة اليوم. هذا يكفي. الباقي لوقت القلق أو للغد.|You’ve written three today. That’s enough. Leave the rest for worry time or tomorrow.'));if(msg){const m=add(s,'p',msg,'msg'+(bad?' bad':''));m.id='msg';m.setAttribute('role','status')}return}
 const f=add(s,'form');f.noValidate=true;
 const a=add(f,'label');add(a,'span',t('دەترسم کە …|أخشى أن …|I’m afraid that …'));add(a,'small',t('شتێکی ڕوون بنووسە کە بتوانیت بیپشکنیت، وەک «سبەی درەنگ دەگەم».|اكتب شيئاً واضحاً يمكن التحقق منه، مثل «سأتأخر غداً».|Write something clear you can check, such as “I’ll be late tomorrow”.'));
 const x=add(a,'textarea');x.id='w-text';x.rows=2;x.maxLength=200;x.dir='auto';x.value=cur.text;x.oninput=()=>{cur.text=x.value};
 const b=add(f,'label'),o=add(b,'span',t('چەند باوەڕت پێیەتی ڕوو دەدات؟ |كم تصدّق أنه سيحدث؟ |How likely does it feel? ')),n=add(o,'span',pc(cur.likely)),r=add(b,'input');r.id='w-likely';r.type='range';r.min=0;r.max=100;r.step=5;r.value=cur.likely;r.oninput=()=>{cur.likely=+r.value;n.textContent=pc(cur.likely)};
 const q=add(f,'fieldset');add(q,'legend',t('کەی دەزانیت؟|متى ستعرف؟|When will you know?'));const w=add(q,'div','','when');
 const d=add(q,'input');
 [[0,'ئەمڕۆ|اليوم|Today'],[1,'سبەی|غداً|Tomorrow'],[7,'هەفتەیەکی تر|بعد أسبوع|In a week']].forEach(([k,l])=>{const y=add(w,'button',t(l),'',()=>{cur.due=plus(k);d.value=cur.due;mark()});y.dataset.d=plus(k)});
 const mark=()=>[...w.children].forEach(y=>y.setAttribute('aria-pressed',String(y.dataset.d===cur.due)));mark();
 d.type='date';d.id='w-due';d.min=today();d.max=plus(31);d.value=cur.due;d.style.marginTop='8px';d.setAttribute('aria-label',t('ڕۆژێکی تر|يوم آخر|Another day'));d.onchange=()=>{cur.due=d.value;mark()};
 add(f,'button',t('پێشبینییەکە بنووسە|سجّل التوقّع|Add this prediction'),'main1').type='submit';
 const m=add(f,'p',msg,'msg'+(bad?' bad':''));m.id='msg';m.setAttribute('role','status');
 f.onsubmit=e=>{e.preventDefault();const text=cur.text.trim();
  if(!text){bad=true;msg=t('سەرەتا نیگەرانییەکەت بنووسە.|اكتب قلقك أولاً.|Write your worry first.')}
  else if(!isDate(cur.due)||cur.due<today()||cur.due>plus(31)){bad=true;msg=t('ڕۆژێک لە مانگی داهاتوودا هەڵبژێرە. ئەگەر دوورترە، زۆرجار گریمانەییە.|اختر يوماً خلال الشهر القادم. إن كان أبعد فهو غالباً افتراضي.|Choose a day in the next month. If it’s further away, it’s usually hypothetical.')}
  else{items.push({text,likely:cur.likely,made:today(),due:cur.due,out:null,cope:null});cur=blank();bad=false;msg='✓ '+t('نووسرا. ئێستا دەتوانیت لێی بگەڕێیت تا ئەو ڕۆژە.|سُجّل. يمكنك أن تتركه حتى ذلك اليوم.|Written down. You can leave it alone until that day.')+(keep?'':' '+t('ئەگەر دەتەوێت بگەڕێیتەوە بۆی، لە خوارەوە بیپارێزە.|إن أردت العودة إليه فاحفظه في الأسفل.|To come back to it later, save it below.'));save()}
  draw();$('msg').scrollIntoView({block:'center'})}
}
function check(p){
 const open=items.filter(x=>!x.out),due=open.filter(x=>x.due<=today()),later=open.filter(x=>x.due>today()).sort((a,b)=>a.due<b.due?-1:1);
 const drop=(c,x)=>add(c,'button',t('سڕینەوە|حذف|Delete'),'del',()=>{if(!confirm(t('ئەم پێشبینییە بسڕیتەوە؟|حذف هذا التوقّع؟|Delete this prediction?')))return;items=items.filter(y=>y!==x);save();draw()});
 if(due.length){const s=add(p,'section');add(s,'h2',t('چی ڕوویدا؟|ماذا حدث؟|What happened?'));
  due.forEach(x=>{const c=add(s,'div','','card due');const b=add(c,'b',x.text);b.dir='auto';add(c,'small',t('باوەڕت: |تصديقك: |You believed it: ')+pc(x.likely));const g=add(c,'div','','ans');
   if(asking===x){add(c,'p',t('ناخۆشە کە ڕوویدا. چۆن بەرەنگاری بوویتەوە؟|مؤسف أنه حدث. كيف تعاملت معه؟|I’m sorry it happened. How did you cope?')).tabIndex=-1;c.append(g);
    [['better','باشتر لەوەی پێشبینیم دەکرد|أفضل مما توقعت|Better than I expected'],['same','وەک پێشبینیم دەکرد|كما توقعت|As I expected'],['worse','زۆر قورس بوو|كان صعباً جداً|It was very hard']].forEach(([k,l])=>add(g,'button',t(l),'',()=>{x.out='yes';x.cope=k;asking=null;save();draw()}))}
   else{add(g,'button',t('ڕووی نەدا|لم يحدث|It didn’t happen'),'',()=>{x.out='no';save();draw()});add(g,'button',t('ڕوویدا|حدث|It happened'),'',()=>{asking=x;draw()});
    add(g,'button',t('هێشتا نازانم|لا أعرف بعد|I don’t know yet'),'',()=>{x.due=plus(1);save();draw()});drop(g,x)}})}
 if(later.length){const s=add(p,'section');add(s,'h2',t('چاوەڕێی ڕۆژی خۆیانن|تنتظر يومها|Waiting for their day'));later.forEach(x=>{const c=add(s,'div','','card');const b=add(c,'b',x.text);b.dir='auto';add(c,'small',t('دەیپشکنم: |أتحقق: |Check: ')+day(x.due)+' · '+pc(x.likely));add(c,'br');drop(c,x)})}
}
function results(p){
 const d=items.filter(x=>x.out);if(!d.length)return;
 const s=add(p,'section'),yes=d.filter(x=>x.out==='yes'),avg=Math.round(d.reduce((a,x)=>a+x.likely,0)/d.length),real=Math.round(yes.length/d.length*100);s.id='results';
 add(s,'h2',t('پێشبینی و ڕاستی|التوقّع والحقيقة|Prediction and reality'));const v=add(s,'div','','vs');
 [['تێکڕای باوەڕم|متوسط تصديقي|How likely it felt, on average',avg,pc(avg)],['بەڕاستی ڕوویدا|حدث فعلاً|What really happened',real,num(yes.length)+' / '+num(d.length)+' · '+pc(real)]].forEach(([l,w,n])=>{const e=add(v,'div'),h=add(e,'span');add(h,'span',t(l));add(h,'b',n);add(add(e,'i'),'u').style.width=w+'%'});
 const coped=yes.filter(x=>x.cope==='better').length,hard=yes.filter(x=>x.cope==='worse').length;let note;
 if(d.length<5)note=t('هێشتا زووە بۆ بڕیار. دوای نزیکەی ١٠ پێشبینی وێنەکە ڕوونتر دەبێت.|ما زال الوقت مبكراً. بعد نحو ١٠ توقّعات تتضح الصورة.|It’s early to judge. After about 10 predictions the picture is clearer.');
 else if(real<avg-10)note=t('نیگەرانیت ترسەکە گەورەتر دەکات لەوەی ڕوو دەدات. جاری داهاتوو ئەم ژمارەیەت لەبیر بێت.|قلقك يضخّم الخطر أكثر مما يحدث. تذكّر هذا الرقم في المرة القادمة.|Your worry makes the danger look bigger than it turns out. Remember this number next time.');
 else note=t('زۆرێک لەم شتانە ڕوویاندا. لەوانەیە کاتێکی قورس بێت، یان کێشەکان کرداری بن. لەم دۆخەدا پلان و یارمەتیی کەسێک لە دواخستن باشترە.|حدث كثير من هذه الأمور. ربما تمر بوقت صعب، أو أن المشكلات عملية. هنا الخطة ومساعدة شخص أفضل من التأجيل.|Many of these things did happen. You may be going through a hard time, or the problems may be practical. A plan and someone’s help will do more than postponing.');
 const o=add(s,'div','','box do');add(o,'b',note);if(coped)add(o,'p',t('لەو شتانەی ڕوویاندا، |من الأشياء التي حدثت، عدد ما تعاملت معه أفضل مما خشيت: |Of the things that happened, you handled ')+num(coped)+t('یان باشتر لەوەی دەترسایت بەڕێوەچوون.|.| better than you’d feared.'));
 const k=add(o,'a',(d.length>=5&&real>=avg-10?t('وانەی پلان بۆ کێشە|درس خطة للمشكلة|Lesson: plans for problems'):t('کۆرسی نیگەرانی|دورة القلق|Worry and anxiety course'))+(i===2?' →':' ←'));k.href='anxiety-course.html?lang='+langs[i]+(d.length>=5&&real>=avg-10?'#types':'');
 if(hard>=2){const c=add(s,'div','','box care');add(c,'b',t('بەتەنها مەمێنەوە|لا تبقَ وحدك|Don’t carry it alone'));c.append(t('چەند شتێکی قورس ڕوویانداوە. لەگەڵ کەسێکی جێی متمانە یان پزیشکێک قسە بکە.|حدثت أمور صعبة عدة. تحدّث مع شخص تثق به أو مع طبيب.|Several hard things have happened. Talk to someone you trust or a doctor.'))}
 if(d.length>=20)add(add(s,'div','','box'),'b',t('دەفتەرەکە کاری خۆی کرد. دەتوانیت بیوەستێنیت.|أدّى الدفتر عمله. يمكنك التوقف.|The journal has done its job. You can stop now.'));
 const l=add(s,'details');add(l,'summary',t('هەموو ئەنجامەکان|كل النتائج|All results')).style.cssText='min-height:44px;padding-block:10px;font-weight:bold;cursor:pointer';
 [...d].reverse().forEach(x=>{const c=add(l,'div','','card');const b=add(c,'b',x.text);b.dir='auto';add(c,'small',(x.out==='yes'?t('ڕوویدا|حدث|Happened'):t('ڕووی نەدا|لم يحدث|Didn’t happen'))+' · '+t('باوەڕم |صدّقته |believed ')+pc(x.likely))})
}
function draw(){
 root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
 document.querySelectorAll('header nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{i=j;msg='';history.replaceState(null,'','?lang='+langs[i]);draw()}});
 $('home').href=['./','ar.html','en.html'][i];document.title=t('دەفتەری نیگەرانی بە کوردی|دفتر القلق|Worry journal')+' | '+(i===2?'Agaii':'ئاگایی');
 stage.replaceChildren();stage.className='diary';
 add(stage,'h1','🔎 '+t('دەفتەری نیگەرانی|دفتر القلق|Worry journal'));
 add(stage,'p',t('پێشبینییەکەت بنووسە، لێی بگەڕێ، دواتر ببینە چی ڕوویدا.|اكتب توقّعك، اتركه، ثم انظر ما حدث.|Write your prediction, leave it, then see what happened.'),'lead');
 check(stage);form(stage);results(stage);
 const k=add(stage,'div',keep?t('پێشبینییەکانت تەنها لەم وێبگەڕەدا پارێزراون.|توقّعاتك محفوظة في هذا المتصفح فقط.|Your predictions are saved in this browser only.'):t('هێشتا هیچ پاشەکەوت نەکراوە. ئەگەر پەڕەکە دابخەیت دەسڕێتەوە. ئەگەر پاشەکەوتی بکەیت، ئەوانەی ئەم وێبگەڕە بەکاردەهێنن دەیبینن.|لم يُحفظ شيء بعد، وسيُمحى عند إغلاق الصفحة. إن حفظته فسيراه من يستخدم هذا المتصفح.|Nothing is saved yet, and closing the page clears it. If you save, anyone using this browser can see it.'),'keep');add(k,'br');
 add(k,'button',keep?t('سڕینەوەی هەموو پێشبینییەکان|حذف كل التوقّعات|Delete all predictions'):t('پێشبینییەکانم بپارێزە|احفظ توقّعاتي|Save my predictions'),'',()=>{if(keep){if(!confirm(t('هەموو پێشبینییەکان بسڕیتەوە؟|حذف كل التوقّعات؟|Delete all predictions?')))return;keep=false;store();items=[];msg=''}else{keep=true;if(!store()){keep=false;alert(t('پاشەکەوت نەکرا.|تعذّر الحفظ.|Could not save.'))}}draw()});
 const z=$('safe');z.replaceChildren(t('ئەمە بۆ نیگەرانیی گریمانەییە. نیشانەیەکی جەستەیی نوێ پزیشکی دەوێت. ئەگەر لە مەترسیدایت، یان بیر لە زیانگەیاندن بە خۆت دەکەیتەوە، ئێستا یارمەتی وەربگرە. |هذا للقلق الافتراضي. العَرَض الجسدي الجديد يحتاج طبيباً. إن كنت في خطر أو تفكر في إيذاء نفسك فاطلب المساعدة الآن. |This is for hypothetical worry. A new physical symptom needs a doctor. If you’re in danger or thinking of harming yourself, get help now. '));
 add(z,'a',t('یارمەتیی خێرا|مساعدة عاجلة|Get urgent help')).href=['./#help','ar.html#support','en.html#support'][i]
}
load();cur=blank();draw();
addEventListener('pageshow',e=>{if(e.persisted){load();draw()}});
})();
