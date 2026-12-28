/* Sleep diary. Nights stay in memory unless the visitor chooses to save them in this browser. */
(()=>{
'use strict';
const $=id=>document.getElementById(id),langs=['ckb','ar','en'],KEY='agaii.sleepdiary.v1',stage=$('stage'),root=document.documentElement;
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang'))),nights={},keep=false,cur,msg='',bad=false;
const t=s=>s.split('|')[i],num=n=>i===2?String(n):String(n).replace(/\./g,'٫').replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const faces=['😫','😕','😐','🙂','😊'],words=['زۆر خراپ|سيئ جداً|Very bad','خراپ|سيئ|Bad','مامناوەند|متوسط|So-so','باش|جيد|Good','زۆر باش|جيد جداً|Very good'];
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),today=()=>iso(new Date());
const time=/^([01]\d|2[0-3]):[0-5]\d$/,mins=s=>+s.slice(0,2)*60+ +s.slice(3),gap=(a,b)=>(mins(b)-mins(a)+1440)%1440;
const blank=d=>({date:d,bed:'',wake:'',fall:'',awake:'',rise:'',rate:0});
/* Asleep = lights out to final waking, minus falling asleep and minus waking in the night */
function calc(n){
 const tib=gap(n.bed,n.rise),span=gap(n.bed,n.wake),lost=+n.fall + +n.awake;
 return {tib,sleep:span-lost,ok:tib>=60&&tib<=960&&span>0&&span<=tib&&span-lost>=0}
}
const valid=n=>n&&/^\d{4}-\d\d-\d\d$/.test(n.date)&&[n.bed,n.wake,n.rise].every(x=>time.test(x))&&[n.fall,n.awake].every(x=>Number.isFinite(+x)&&+x>=0&&+x<=720)&&Number.isInteger(n.rate)&&n.rate>=0&&n.rate<=5&&calc(n).ok;
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&Array.isArray(d.nights)){keep=true;nights={};d.nights.filter(valid).forEach(n=>nights[n.date]=n)}else if(keep){keep=false;nights={}}}catch{}}
function store(){try{if(keep)localStorage.setItem(KEY,JSON.stringify({nights:list().slice(-90)}));else localStorage.removeItem(KEY);return true}catch{return false}}
const list=()=>Object.values(nights).sort((a,b)=>a.date<b.date?-1:1);
const hm=m=>{m=Math.round(m);return num(Math.floor(m/60))+':'+num(String(m%60).padStart(2,'0'))};
const day=(d,o={weekday:'long',day:'numeric',month:'numeric'})=>{const x=new Date(d+'T12:00:00');if(i===0){const w=['یەکشەممە','دووشەممە','سێشەممە','چوارشەممە','پێنجشەممە','هەینی','شەممە'][x.getDay()];return o.month?w+' '+num(x.getDate())+'/'+num(x.getMonth()+1):w}return x.toLocaleDateString(i===1?'ar-IQ-u-nu-arab':'en-GB',o)};
function add(p,tag,text='',cls='',fn){const e=document.createElement(tag);if(text!=='')e.textContent=text;if(cls)e.className=cls;if(tag==='button')e.type='button';if(fn)e.onclick=fn;p.append(e);return e}
function field(p,label,hint,type,k){
 const l=add(p,'label');add(l,'span',t(label));if(hint)add(l,'small',t(hint));const n=add(l,'input');n.type=type;n.id='f-'+k;n.value=cur[k];
 if(type==='number'){n.min=0;n.max=720;n.step=5;n.inputMode='numeric'}if(type==='date')n.max=today();
 n.oninput=()=>{cur[k]=n.value};return n
}
function form(p){
 const f=add(p,'form');f.noValidate=true;
 const d=field(f,'بەیانیی کام ڕۆژ؟|صباح أي يوم؟|Which morning?','ئەو ڕۆژەی هەستایت|اليوم الذي استيقظت فيه|The day you woke up','date','date');
 d.onchange=()=>{if(!d.value||d.value>today())d.value=today();const v=d.value;cur=nights[v]?{...nights[v]}:{...cur,date:v};msg='';draw()};
 const a=add(f,'div','','two');field(a,'چوومە جێگا|ذهبت إلى السرير|Went to bed','بۆ خەوتن|لأنام|To sleep','time','bed');field(a,'چەند خولەک تا خەوتم|كم دقيقة حتى نمت|Minutes to fall asleep','نزیکەیی|تقريباً|Roughly','number','fall');
 field(f,'بە شەو چەند خولەک بە خەبەر بووم؟|كم دقيقة بقيت مستيقظاً ليلاً؟|Minutes awake during the night','کۆی هەموو جارەکان، نزیکەیی|مجموع كل المرات تقريباً|All the wakings together, roughly','number','awake');
 const b=add(f,'div','','two');field(b,'دوا جار بە خەبەر هاتم|آخر استيقاظ|Final waking','','time','wake');field(b,'لە جێگا هەستام|نهضت من السرير|Got out of bed','','time','rise');
 const q=add(f,'fieldset');add(q,'legend',t('خەوەکەت چۆن بوو؟|كيف كان نومك؟|How was your sleep?'));const r=add(q,'div','','rate');
 faces.forEach((x,k)=>{const y=add(r,'button',x,'',()=>{cur.rate=k+1;[...r.children].forEach((z,j)=>z.setAttribute('aria-pressed',String(j===k)))});y.setAttribute('aria-label',t(words[k]));y.setAttribute('aria-pressed',String(cur.rate===k+1))});
 const s=add(f,'button',nights[cur.date]?t('ئەم شەوە نوێ بکەرەوە|حدّث هذه الليلة|Update this night'):t('ئەم شەوە زیاد بکە|أضف هذه الليلة|Add this night'),'main1');s.type='submit';
 const m=add(f,'p',msg,'msg'+(bad?' bad':''));m.id='msg';m.setAttribute('role','status');
 f.onsubmit=e=>{e.preventDefault();
  if(![cur.bed,cur.wake,cur.rise].every(x=>time.test(x))){bad=true;msg=t('سێ کاتەکە بنووسە: چوونە جێگا، بە خەبەر هاتن و هەستان.|اكتب الأوقات الثلاثة: الذهاب إلى السرير والاستيقاظ والنهوض.|Fill in the three times: to bed, final waking and getting up.')}
  else{const n={...cur,fall:Math.max(0,+cur.fall||0),awake:Math.max(0,+cur.awake||0)};
   if(!valid(n)){bad=true;msg=t('ئەم کاتانە پێکەوە ناگونجێن. سەیری بەیانی و ئێوارە (AM/PM) بکەرەوە.|هذه الأوقات لا تتوافق. راجع الصباح والمساء (AM/PM).|These times don’t fit together. Check morning and evening (AM/PM).')}
   else{nights[n.date]=n;cur={...n};bad=false;const c=calc(n);msg='✓ '+t('خەوتوویت: |نمت: |Slept: ')+hm(c.sleep)+t(' کاتژمێر، لە | ساعة، من | hours, out of ')+hm(c.tib)+t(' لە جێگادا.| في السرير.| in bed.');if(keep&&!store()){bad=true;msg=t('پاشەکەوت نەکرا.|تعذّر الحفظ.|Could not save.')}}}
  draw();$('msg').scrollIntoView({block:'center'})}
}
function chart(p,a){
 const NS='http://www.w3.org/2000/svg',s=document.createElementNS(NS,'svg'),mk=(n,o,x)=>{const e=document.createElementNS(NS,n);for(const k in o)e.setAttribute(k,o[k]);if(x)e.textContent=x;s.append(e)};
 const top=Math.max(600,...a.map(n=>calc(n).tib)),w=336/14,H=150,rtl=i<2;s.setAttribute('viewBox','0 0 360 190');s.setAttribute('class','bars');s.setAttribute('role','img');
 s.setAttribute('aria-label',a.map(n=>day(n.date)+': '+hm(calc(n).sleep)).join(', '));
 a.forEach((n,k)=>{const c=calc(n),x=rtl?348-(k+1)*w:12+k*w,h=c.tib/top*H,g=c.sleep/top*H;
  mk('rect',{x:x+3,y:12+H-h,width:w-6,height:h,rx:4,fill:'#8fb9c4','fill-opacity':.45});mk('rect',{x:x+3,y:12+H-g,width:w-6,height:g,rx:4,fill:'#08817a'});
  mk('text',{x:x+w/2,y:180,'text-anchor':'middle','font-size':12,fill:'currentColor'},num(+n.date.slice(8)))});
 p.append(s);add(p,'p',t('تۆخ: خەوتن. کاڵ: کاتی ناو جێگا. ژمارەکان ڕۆژی مانگن.|الداكن: النوم. الفاتح: الوقت في السرير. الأرقام أيام الشهر.|Dark: asleep. Light: time in bed. The numbers are days of the month.'),'review')
}
function results(p){
 const all=list(),a=all.slice(-14),w=all.slice(-7);if(!all.length)return;
 const s=add(p,'section');add(s,'h2',t('شەوەکانم|ليالي|My nights'));
 const T=w.reduce((x,n)=>{const c=calc(n);x.s+=c.sleep;x.b+=c.tib;return x},{s:0,b:0}),e=Math.round(T.s/T.b*100),g=add(s,'div','','nums');
 [[hm(T.s/w.length),'تێکڕای خەو|متوسط النوم|Average sleep'],[hm(T.b/w.length),'لە جێگادا|في السرير|In bed'],[num(e)+(i===2?'%':'٪'),'لە جێگادا خەوتووم|نمت من وقت السرير|Of time in bed, asleep']].forEach(([x,y])=>{const d=add(g,'div');add(d,'b',x);add(d,'small',t(y))});
 chart(s,a);
 const left=7-w.length;let note;
 if(left>0)note=num(left)+t(' شەوی تر زیاد بکە بۆ ئەوەی وێنەیەکی ڕوون هەبێت.| ليالٍ أخرى لتتضح الصورة.|'+(left===1?' more night gives a clear picture.':' more nights give a clear picture.'));
 else if(e>=85)note=t('زۆربەی کاتی ناو جێگات خەوتوویت. ئەگەر بە ڕۆژیش باشیت، پێویست ناکات شتێک بگۆڕیت.|تنام معظم وقتك في السرير. إن كنت بخير نهاراً فلا حاجة لتغيير شيء.|You sleep for most of your time in bed. If you’re also well by day, nothing needs to change.');
 else note=t('کاتێکی زۆر لە جێگادا بە خەبەریت. وانەی «جێگا بۆ خەو» باشترین هەنگاوی داهاتووە.|تبقى مستيقظاً كثيراً في السرير. درس «السرير للنوم» هو أفضل خطوة تالية.|You’re awake in bed a lot. The lesson “Bed is for sleep” is your best next step.');
 const o=add(s,'div','','box do');add(o,'b',note);const k=add(o,'a',t(left>0||e>=85?'کۆرسی خەو|دورة النوم|Sleep course':'وانەی جێگا بۆ خەو|درس السرير للنوم|Lesson: bed is for sleep')+(i===2?' →':' ←'));k.href='sleep-course.html?lang='+langs[i]+(left>0||e>=85?'':'#bed');
 if(w.length>=3&&T.s/w.length<300){const c=add(s,'div','','box care');add(c,'b',t('گرنگ|مهم|Important'));c.append(t('تێکڕا کەمتر لە ٥ کاتژمێر دەخەویت. شۆفێری مەکە ئەگەر خەواڵوویت، و پزیشک ببینە. ئەگەر بەم کەمخەوییەش وزەت زۆر زۆرە یان بیرەکانت خێران، هەر ئەمڕۆ پزیشک ببینە.|تنام أقل من ٥ ساعات في المتوسط. لا تقُد وأنت ناعس، وراجع طبيباً. وإن كانت طاقتك عالية جداً أو أفكارك متسارعة رغم ذلك فراجع الطبيب اليوم.|You average under 5 hours. Don’t drive when sleepy, and see a doctor. If you still feel full of energy or your thoughts are racing, see a doctor today.'))}
 if(all.length>=14){const c=add(s,'div','','box');add(c,'b',t('دوو هەفتە بەسە|أسبوعان يكفيان|Two weeks is enough'));c.append(t('دەتوانیت ڕۆژانەکە بوەستێنیت. تەنها ئەگەر خەوت تێک چوو دەست پێ بکەرەوە.|يمكنك التوقف الآن. عُد إليها فقط إن اضطرب نومك.|You can stop now. Come back only if your sleep goes off track.'))}
 const u=add(s,'ul','','nights');u.id='nights';[...a].reverse().forEach(n=>{const c=calc(n),b=add(add(u,'li'),'button','','',()=>{cur={...n};msg='';draw();scrollTo(0,0);$('f-bed').focus({preventScroll:true})});add(b,'span',(n.rate?faces[n.rate-1]+' ':'')+day(n.date));add(b,'b',hm(c.sleep));b.setAttribute('aria-label',t('دەستکاریکردنی |تعديل |Edit ')+day(n.date)+', '+hm(c.sleep))});
 const r=add(s,'div','','go2');
 add(r,'button',t('چاپکردن بۆ پزیشک|طباعة للطبيب|Print for a doctor'),'',()=>print());
 const cp=add(r,'button',t('کۆپیکردن|نسخ|Copy'),'',async()=>{const x=t('ڕۆژانەی خەو|يوميات النوم|Sleep diary')+'\n'+a.map(n=>{const c=calc(n);return day(n.date)+': '+t('خەو|النوم|slept')+' '+hm(c.sleep)+', '+t('لە جێگا|في السرير|in bed')+' '+hm(c.tib)}).join('\n')+'\n'+t('تێکڕا|المتوسط|Average')+': '+hm(T.s/w.length)+', '+num(e)+'%';try{await navigator.clipboard.writeText(x);cp.textContent='✓ '+t('کۆپی کرا|تم النسخ|Copied')}catch{cp.textContent=t('کۆپی نەکرا|تعذّر النسخ|Could not copy')}});
}
function draw(){
 root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
 document.querySelectorAll('header nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{i=j;msg='';history.replaceState(null,'','?lang='+langs[i]);draw()}});
 $('home').href=['./','ar.html','en.html'][i];document.title=t('ڕۆژانەی خەو بە کوردی|يوميات النوم|Sleep diary')+' | '+(i===2?'Agaii':'ئاگایی');
 stage.replaceChildren();stage.className='diary';
 add(stage,'h1','📓 '+t('ڕۆژانەی خەو|يوميات النوم|Sleep diary'));
 add(stage,'p',t('بەیانیان دوو خولەک. خەمڵاندن بەسە، بە شەو سەیری کاتژمێر مەکە.|دقيقتان صباحاً. التقدير يكفي، ولا تراقب الساعة ليلاً.|Two minutes in the morning. A guess is enough. Don’t watch the clock at night.'),'lead');
 form(stage);results(stage);
 const k=add(stage,'div',keep?t('شەوەکانت تەنها لەم وێبگەڕەدا پارێزراون.|لياليك محفوظة في هذا المتصفح فقط.|Your nights are saved in this browser only.'):t('هێشتا هیچ پاشەکەوت نەکراوە. ئەگەر پەڕەکە دابخەیت دەسڕێتەوە. ئەگەر پاشەکەوتی بکەیت، ئەوانەی ئەم وێبگەڕە بەکاردەهێنن دەیبینن.|لم يُحفظ شيء بعد، وسيُمحى عند إغلاق الصفحة. إن حفظته فسيراه من يستخدم هذا المتصفح.|Nothing is saved yet, and closing the page clears it. If you save, anyone using this browser can see it.'),'keep');add(k,'br');
 add(k,'button',keep?t('سڕینەوەی هەموو شەوەکان|حذف كل الليالي|Delete all nights'):t('شەوەکانم بپارێزە|احفظ ليالي|Save my nights'),'',()=>{if(keep){if(!confirm(t('هەموو شەوەکان بسڕیتەوە؟|حذف كل الليالي؟|Delete all nights?')))return;keep=false;store();nights={};cur=blank(today());msg=''}else{keep=true;if(!store()){keep=false;alert(t('پاشەکەوت نەکرا.|تعذّر الحفظ.|Could not save.'))}}draw()});
 $('safe').textContent=t('ئەم ژمارانە خەمڵاندنن، نەک دەستنیشانکردنی نەخۆشی. ئەگەر ڕۆژانەکە نیگەرانترت دەکات، بیوەستێنە.|هذه الأرقام تقديرية وليست تشخيصاً. إن زادتك اليوميات قلقاً فأوقفها.|These numbers are estimates, not a diagnosis. If the diary makes you more anxious, stop.')
}
load();cur=nights[today()]?{...nights[today()]}:blank(today());draw();
addEventListener('pageshow',e=>{if(e.persisted){load();draw()}});
})();
