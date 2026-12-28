(()=>{
'use strict';
const P=window.programmes,$=id=>document.getElementById(id),root=document.documentElement,langs=['ckb','ar','en'],KEY='agaii.steps.v1';
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
const t=s=>s.split('|')[i],digits=n=>i===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const today=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5};

/* Progress is stored only when the visitor asks for it */
let all={},keep=false,early=false;
const score=v=>Number.isInteger(v)&&v>=0&&v<=10?v:null;
function read(){
 try{const raw=localStorage.getItem(KEY);if(raw===null){if(keep){keep=false;all={}}return}
  const d=JSON.parse(raw);keep=true;all={};
  for(const id in P){const r=d?.[id];if(!r||!Number.isInteger(r.done))continue;all[id]={done:Math.min(P[id].days.length,Math.max(0,r.done)),last:Number.isInteger(r.last)?r.last:0,before:score(r.before),after:score(r.after),help:[0,1,2].includes(r.help)?r.help:null}}
 }catch{}
}
function write(){if(!keep)return true;try{localStorage.setItem(KEY,JSON.stringify(all));return true}catch{return false}}

const stage=$('stage');
function add(p,tag,text='',cls='',fn){const e=document.createElement(tag);if(text!=='')e.textContent=text;if(cls)e.className=cls;if(tag==='button')e.type='button';if(fn)e.onclick=fn;p.append(e);return e}
const row=p=>add(p,'div','','row');
let move=false;
function panel(icon,title){stage.replaceChildren();const p=add(stage,'div','','panel');if(icon)add(p,'span',icon,'badge').setAttribute('aria-hidden','true');const h=add(p,'h2',title);h.id='heading';h.tabIndex=-1;return p}
function open(id){early=false;move=true;const url=location.pathname+'?lang='+langs[i]+(id?'#'+id:'');history.pushState(null,'',url);draw()}
const back=r=>add(r,'button',t('هەموو بەرنامەکان|كل البرامج|All programmes'),'',()=>open(''));

function scale(p,id,value,done){
 const f=add(p,'fieldset','','scale33');add(f,'legend',t(P[id].rate));const g=add(f,'div');
 for(let v=0;v<=10;v++){const b=add(g,'button',digits(v),'',()=>{[...g.children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)));done(v)});b.setAttribute('aria-pressed',String(value===v))}
 const e=add(f,'p','','ends33');add(e,'span',t('٠ هیچ|٠ أبداً|0 not at all'));add(e,'span',t('١٠ زۆر|١٠ جداً|10 very'))
}
function hub(){
 stage.replaceChildren();
 add(stage,'p',t('ڕۆژانە یەک هەنگاوی کورت. ئەگەر ڕۆژێکت لەدەست چوو، لە هەمان شوێنەوە بەردەوام بە.|خطوة قصيرة كل يوم. إن فاتك يوم فأكمل من حيث توقّفت.|One short step a day. If you miss a day, carry on from where you stopped.'),'lead33');
 const g=add(stage,'div','','progs33');
 for(const id in P){const a=add(g,'a','','prog33'),r=all[id],n=P[id].days.length;a.href='#'+id;a.onclick=e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();open(id)};
  add(a,'span',P[id].icon).setAttribute('aria-hidden','true');add(a,'b',t(P[id].name));
  add(a,'small',r&&r.done>=n?t('✓ تەواوت کرد|✓ أكملته|✓ Completed'):r?t('ڕۆژی |اليوم |Day ')+digits(r.done+1)+' / '+digits(n):t(P[id].short));
  if(r){const b=add(a,'progress');b.max=n;b.value=r.done;b.setAttribute('aria-hidden','true')}}
 const box=add(stage,'div');window.agaiiRemind?.(box,{lang:langs[i],days:30});
 if(keep){const w=add(stage,'p','','forget33');add(w,'button',t('سڕینەوەی پێشکەوتنی هەموو بەرنامەکان|حذف التقدّم في كل البرامج|Delete my progress in all programmes'),'quiet',()=>{if(!confirm(t('هەموو پێشکەوتنەکەت بسڕیتەوە؟|حذف كل تقدّمك؟|Delete all your progress?')))return;try{localStorage.removeItem(KEY)}catch{}keep=false;all={};draw()})}
}
let first=null;
function intro(id){
 const g=P[id],p=panel(g.icon,t(g.name));
 add(p,'p',t('ڕۆژانە یەک هەنگاو، نزیکەی ٥ خولەک. ماوەکەی: |خطوة واحدة يومياً، نحو ٥ دقائق للشرح. المدة: |One step a day, about 5 minutes to read and start. Length: ')+digits(g.days.length)+t(' ڕۆژ.| أيام.| days.').replace(' أيام',g.days.length>10?' يوماً':' أيام'));
 add(p,'p',t(g.care),'care33');first=null;scale(p,id,null,v=>{first=v});
 add(p,'p',t('لە کۆتاییدا هەمان پرسیارت لێ دەکەینەوە، تا گۆڕانکارییەکە ببینیت. دەتوانیت بەبێ وەڵامیش دەست پێ بکەیت.|سنسألك السؤال نفسه في النهاية لترى الفرق. يمكنك البدء دون إجابة.|We ask the same question at the end so you can see the change. You can also start without answering.'),'soft');
 const start=save=>{if(save)keep=true;all[id]={done:0,last:0,before:first,after:null,help:null};if(save&&!write()){keep=false;alert(t('پاشەکەوت نەکرا. بەبێ پاشەکەوت بەردەوام دەبیت.|تعذّر الحفظ. ستتابع دون حفظ.|Could not save. You will continue without saving.'))}move=true;draw()};
 const r=row(p);
 if(keep)add(r,'button',t('دەست پێ بکە|ابدأ|Start'),'go',()=>start(true));
 else{add(r,'button',t('دەست پێ بکە و پێشکەوتنم بپارێزە|ابدأ واحفظ تقدّمي|Start and save my progress'),'go',()=>start(true));add(r,'button',t('بەبێ پاشەکەوت|دون حفظ|Without saving'),'',()=>start(false))}
 add(p,'p',t('پێشکەوتنت تەنها لەم وێبگەڕەدا دەمێنێتەوە. کەسانی تر کە بەکاری دەهێنن دەتوانن بیبینن.|يبقى تقدّمك في هذا المتصفح فقط. ويمكن لمن يستخدمه رؤيته.|Your progress stays only in this browser. Other people who use it can see it.'),'soft');
 back(row(p))
}
function bars(p,id,at){const g=P[id].days.length,b=add(p,'progress');b.max=g;b.value=at;b.setAttribute('aria-label',digits(at)+' / '+digits(g))}
function step(id){
 const g=P[id],r=all[id],n=r.done,[title,task,why]=g.days[n],p=panel('',t(title));
 bars(p,id,n);p.prepend(add(p,'small',t(g.name)+' · '+t('ڕۆژی |اليوم |Day ')+digits(n+1)+' / '+digits(g.days.length)));
 if(n&&today()-r.last>2)add(p,'p',t('بەخێربێیتەوە. هیچت لەدەست نەچووە، لێرەوە بەردەوام بە.|أهلاً بعودتك. لم يفتك شيء، أكمل من هنا.|Welcome back. You haven’t lost anything. Carry on from here.'),'yes');
 add(p,'p',t(task),'task33');const w=add(p,'p','','why33');add(w,'b',t('بۆچی؟ |لماذا؟ |Why? '));w.append(t(why));
 const b=row(p);add(b,'button',t('ئەم هەنگاوە دەنێم|سأفعل هذه الخطوة|I’ll do this step'),'go',()=>{r.done++;r.last=today();early=false;write();move=true;draw()});
 if(n)add(b,'button',t('هەنگاوی پێشوو ببینە|الخطوة السابقة|See the last step'),'',()=>look(id,n-1));
 const q=row(p);back(q);const a=add(q,'a',t('زیاتر بخوێنەوە|اقرأ المزيد|Read more'),'link33');a.href=langs[i]+'-'+g.read+'.html'
}
function look(id,k){
 const [title,task,why]=P[id].days[k],p=panel('',t(title));p.prepend(add(p,'small',t('ڕۆژی |اليوم |Day ')+digits(k+1)));add(p,'p',t(task),'task33');const w=add(p,'p','','why33');add(w,'b',t('بۆچی؟ |لماذا؟ |Why? '));w.append(t(why));
 const r=row(p);add(r,'button',t('گەڕانەوە|رجوع|Back'),'go',()=>{move=true;draw()});if(k)add(r,'button',t('ڕۆژی پێشتر|اليوم الأسبق|The day before'),'',()=>look(id,k-1));show()
}
function rest(id){
 const g=P[id],r=all[id],p=panel('🌱',t('باشە. ئەمڕۆ هەر ئەوەندە بەسە.|جيد. هذا يكفي لليوم.|Good. That is enough for today.'));bars(p,id,r.done);
 const d=g.days[r.done-1];add(p,'p',t('هەنگاوی ئەمڕۆ: |خطوة اليوم: |Today’s step: ')+t(d[1]));
 const next=add(p,'p','','why33');add(next,'b',t('سبەی: |غداً: |Tomorrow: '));next.append(t(g.days[r.done][0]));
 const box=add(p,'div');window.agaiiRemind?.(box,{lang:langs[i],days:g.days.length-r.done,program:true});
 if(!keep)add(p,'p',t('پێشکەوتنت پاشەکەوت نەکراوە. ئەگەر پەڕەکە دابخەیت، لە سەرەتاوە دەست پێ دەکاتەوە.|تقدّمك غير محفوظ. إن أغلقت الصفحة فسيبدأ من جديد.|Your progress isn’t saved. If you close this page, it starts again.'),'no');
 const b=row(p);if(!keep)add(b,'button',t('پێشکەوتنم بپارێزە|احفظ تقدّمي|Save my progress'),'go',()=>{keep=true;if(!write())keep=false;draw()});
 add(b,'button',t('هەنگاوی ئەمڕۆ دووبارە ببینە|راجع خطوة اليوم|See today’s step again'),'',()=>look(id,r.done-1));
 back(b);add(row(p),'button',t('نامەوێت چاوەڕێ بکەم، هەنگاوی دواتر|لا أريد الانتظار، الخطوة التالية|I don’t want to wait, next step'),'quiet',()=>{early=true;move=true;draw()})
}
function finish(id){
 const g=P[id],r=all[id],n=g.days.length,p=panel('🌿',t('تەواوت کرد!|لقد أكملت!|You finished!'));add(p,'p',t(g.name));bars(p,id,n);
 scale(p,id,r.after,v=>{r.after=v;write();draw()});
 if(r.after!==null&&r.before!==null){const c=add(p,'div','','compare33');for(const [s,v] of [['سەرەتا|البداية|At the start',r.before],['ئێستا|الآن|Now',r.after]]){const x=add(c,'div');add(x,'b',digits(v));add(x,'span',t(s))}
  add(p,'p',r.after>r.before?t('ژمارەکە بەرزتر بووەوە. ئەو دوو هەنگاوەی زیاتر یارمەتییان دایت، بیانهێڵەرەوە.|ارتفع الرقم. احتفظ بالخطوتين اللتين أفادتاك أكثر.|Your number went up. Keep the two steps that helped most.'):r.after===r.before?t('ژمارەکە نەگۆڕاوە. ئەمە ئاساییە، هەندێک گۆڕانکاری کاتی زیاتری دەوێت.|لم يتغيّر الرقم. هذا طبيعي، فبعض التغيير يحتاج إلى وقت أطول.|Your number stayed the same. That is normal, as some changes need more time.'):t('ژمارەکە نزمتر بووەوە. هەڵەی تۆ نییە. لەوانەیە هەفتەیەکی قورس بووبێت، یان پێویستت بە یارمەتیی زیاتر بێت.|انخفض الرقم. ليس هذا ذنبك. ربما كان أسبوعاً صعباً أو تحتاج إلى دعم أكبر.|Your number went down. That isn’t your fault. It may have been a hard week, or you may need more support.'));
  add(p,'p',t('ئەمە تەنها هەستی خۆتە، تاقیکردنەوەی پزیشکی نییە.|هذا شعورك فقط وليس فحصاً طبياً.|This is only how you feel. It isn’t a medical test.'),'soft')}
 const f=add(p,'fieldset','','choice');add(f,'legend',t('ئایا ئەم بەرنامەیە یارمەتیی دایت؟|هل ساعدك هذا البرنامج؟|Did this programme help you?'));
 ['بەڵێ|نعم|Yes','کەمێک|قليلاً|A little','نەخێر|لا|No'].forEach((s,v)=>add(f,'button',t(s),'',()=>{r.help=v;write();draw()}).setAttribute('aria-pressed',String(r.help===v)));
 if(r.help===2||(r.after!==null&&r.before!==null&&r.after<r.before)){const a=add(p,'a',t('یارمەتی و پسپۆڕان ببینە|اطلع على الدعم والمختصين|See support and specialists'),'link33');a.href=['./#help','ar.html#support','en.html#support'][i]}
 const b=row(p);if(navigator.share)add(b,'button',t('بۆ هاوڕێیەک بینێرە|أرسله لصديق|Send to a friend'),'',()=>navigator.share({title:t(g.name),url:location.origin+location.pathname+'?lang='+langs[i]+'#'+id}).catch(()=>{}));
 add(b,'button',t('هەنگاوەکان ببینەوە|راجع الخطوات|Look back at the steps'),'',()=>look(id,n-1));back(b);
 add(row(p),'button',t('لە سەرەتاوە دەست پێ بکەرەوە|ابدأ من جديد|Start again'),'quiet',()=>{delete all[id];write();move=true;draw()})
}
function show(){const b=stage.getBoundingClientRect();if(b.top<0||b.top>innerHeight*.45)scrollTo({top:scrollY+b.top-76});$('heading')?.focus({preventScroll:true})}
function draw(){
 root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
 document.querySelectorAll('nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]+location.hash);draw()}});
 $('home').href=['./','ar.html','en.html'][i];$('title').textContent=t('بەرنامەی کورت|برامج قصيرة|Short programmes');
 const id=location.hash.slice(1),g=Object.hasOwn(P,id)?P[id]:null,r=g&&all[id];
 document.title=(g?t(g.name):$('title').textContent)+' | '+(i===2?'Agaii':'ئاگایی');
 if(!g)hub();else if(!r)intro(id);else if(r.done>=g.days.length)finish(id);else if(r.done&&r.last===today()&&!early)rest(id);else step(id);
 const s=$('safe');s.replaceChildren(t('ئەم بەرنامانە بۆ فێربوونن و جێگەی چارەسەر ناگرنەوە. ئەگەر ناتوانیت خۆت بپارێزیت، بە تەنها مەمێنەوە. |هذه البرامج للتعلّم ولا تغني عن العلاج. إن كنت لا تستطيع الحفاظ على سلامتك فلا تبقَ وحدك. |These programmes are for learning and don’t replace treatment. If you can’t keep yourself safe, don’t stay alone. '));
 add(s,'a',t('یارمەتیی خێرا|مساعدة عاجلة|Get urgent help')).href=['./#help','ar.html#support','en.html#support'][i];
 if(move){move=false;show()}
}
read();draw();
addEventListener('popstate',()=>{early=false;move=true;draw()});
addEventListener('pageshow',e=>{if(e.persisted){read();draw()}});
let seen=today();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&today()!==seen){seen=today();early=false;read();draw()}})
})();
