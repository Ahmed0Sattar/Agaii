(()=>{
'use strict';
// Text order everywhere: Kurdish (Sorani) | Arabic | English
const words=window.palaceData.words,stories=window.dailyContent.stories,$=id=>document.getElementById(id),root=document.documentElement;
const langs=['ckb','ar','en'],KEY='agaii.gym.v1',t=s=>s.split('|')[i];
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
const digits=n=>i===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const rnd=n=>Math.floor(Math.random()*n),shuffle=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=rnd(k+1);[a[k],a[j]]=[a[j],a[k]]}return a};
const word=w=>t(w.w),pageUrl=p=>p+'.html?lang='+langs[i];

/* Best results are stored only when the visitor asks for it */
let best={},keep=false;
try{const a=JSON.parse(localStorage.getItem(KEY));if(a&&a.best&&typeof a.best==='object'){keep=true;for(const k in a.best)if(Number.isFinite(a.best[k]))best[k]=a.best[k]}}catch{}
const write=()=>{if(!keep)return true;try{localStorage.setItem(KEY,JSON.stringify({best}));return true}catch{return false}};
// Returns true for a new best. "low" means smaller is better
function record(k,v,low){const was=best[k],win=was===undefined||(low?v<was:v>was);if(win){best[k]=v;write()}return win&&was!==undefined}

/* Timers belong to the current screen and stop when it changes */
let timers=[],onKey=null,busy=false;
const later=(f,ms)=>{const id=setTimeout(f,ms);timers.push(()=>clearTimeout(id));return id},every=(f,ms)=>{const id=setInterval(f,ms);timers.push(()=>clearInterval(id))};
const clean=()=>{timers.forEach(f=>f());timers=[];onKey=null;busy=false};

function add(p,tag,text='',cls='',fn){const e=document.createElement(tag);if(text!=='')e.textContent=text;if(cls)e.className=cls;if(tag==='button')e.type='button';if(fn)e.onclick=fn;p.append(e);return e}
const stage=$('stage');
function screen(){clean();stage.replaceChildren();const p=add(stage,'div','','panel');return p}
function head(p,text){const h=add(p,'h2',text);h.id='heading';h.tabIndex=-1;return h}
function show(){const b=stage.getBoundingClientRect();if(b.top<0||b.top>innerHeight*.45)window.scrollTo({top:window.scrollY+b.top-76});$('heading')?.focus({preventScroll:true})}
function bar(p,v,max){const b=add(p,'progress');b.max=max;b.value=v;b.setAttribute('aria-label',digits(v)+' / '+digits(max));return b}
const row=p=>add(p,'div','','row');
function pick(p,name,list,value,fn){const f=add(p,'fieldset','','choice');add(f,'legend',name);list.forEach(([v,s])=>{const b=add(f,'button',s,'',()=>{fn(v);[...f.querySelectorAll('button')].forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});b.setAttribute('aria-pressed',String(v===value))})}
function options(p,list,right,done){
 // list: [{label,icon}], done(ok) runs after an answer
 const g=add(p,'div','','answers');list.forEach(o=>{const b=add(g,'button','','',()=>{[...g.children].forEach((x,k)=>{x.disabled=true;if(list[k]===right)x.className='right'});if(o!==right)b.className='wrong';done(o===right)});if(o.icon)add(b,'span',o.icon).setAttribute('aria-hidden','true');add(b,'b',o.label)})
}
function verdict(p,ok,answer){const e=add(p,'p',ok?t('ڕاستە!|صحيح!|Correct!'):t('وەڵامی ڕاست: |الإجابة الصحيحة: |The answer: ')+answer,ok?'yes':'no');e.setAttribute('role','status')}
const NEXT='دواتر|التالي|Next',START='دەست پێ بکە|ابدأ|Start';

const level={},Box=window.RecallBox;let last=null,rev=0;
const games={
/* ---------------- Memory ---------------- */
story:{icon:'🔗',kind:0,name:'زنجیرەی چیرۆک|سلسلة القصة|Story chain',short:'شتەکان بە چیرۆک ببەستەرەوە|اربط الأشياء بقصة|Link things into a story',
 how:'هەر شتێک بە شتی دواتر ببەستەرەوە، لە وێنەیەکی سەیر یان پێکەنیناویدا. پاشان بە ڕیز بەبیریان بهێنەوە.|اربط كل شيء بالذي يليه في صورة غريبة أو مضحكة. ثم استعدها بالترتيب.|Link each item to the next in a strange or funny picture. Then recall them in order.',
 life:'بۆ لیستی کڕین یان خاڵەکانی وتارێک.|لقائمة المشتريات أو نقاط كلمة ستلقيها.|For a shopping list or the points of a speech.',
 set:['ژمارەی شتەکان|عدد الأشياء|How many items',[6,9,12,16,20],6],
 play(n,old){
  const list=old?old.map(x=>words[x]):shuffle(words).slice(0,n);let k=0;last={kind:'story',data:list.map(w=>words.indexOf(w))};
  const learn=()=>{const p=screen();bar(p,k+1,n);const h=head(p,'');if(k){add(h,'span',word(list[k-1]));add(h,'i',i===2?'→':'←')}add(h,'span',word(list[k]),'hot');
   const v=add(p,'div','','pictures');if(k){add(v,'span',list[k-1].e);add(v,'i','+')}add(v,'span',list[k].e);v.setAttribute('aria-hidden','true');
   add(p,'p',k?t('ئەم دووانە چۆن بەیەک دەگەن؟ وێنەکە لە مێشکتدا ببینە.|كيف يلتقي هذان؟ تخيّل المشهد.|How do these two meet? See the scene in your mind.'):t('چیرۆکەکەت لێرەوە دەست پێ دەکات.|تبدأ قصتك من هنا.|Your story starts here.'),'soft');
   const r=row(p);if(k)add(r,'button',t('پێشوو|السابق|Previous'),'',()=>{k--;learn()});add(r,'button',k<n-1?t(NEXT):t('ئێستا بەبیرم بهێنەرەوە|الآن أستذكر|Now recall'),'go',()=>{if(k<n-1){k++;learn()}else test()});show()};
  const test=()=>{const p=screen();head(p,t('بە ڕیز دەستیان لێ بدە|المسها بالترتيب|Tap them in order'));const b=bar(p,0,n),s=add(p,'p','','soft');s.setAttribute('role','status');s.textContent=t('یەکەم شت چی بوو؟|ما أول شيء؟|What came first?');let at=0,slips=0,miss=false;
   const g=add(p,'div','','answers three');shuffle(list).forEach(w=>{const x=add(g,'button','','',()=>{
    if(w===list[at]){x.disabled=true;x.className='right';at++;b.value=at;miss=false;if(at===n){finish('story',games.story,n,digits(n-slips)+' / '+digits(n),slips?t('ئەو شوێنەی لەبیرت چوو، پەیوەندییەکی سەیرتری بۆ دروست بکە.|كوّن رابطاً أغرب في الموضع الذي نسيته.|Make a stranger link where you got stuck.'):t('هەموو زنجیرەکەت لەبیر بوو!|تذكّرت السلسلة كلها!|You remembered the whole chain!'),n-slips);return}s.textContent=t('دوای «{}» چی بوو؟|ماذا بعد «{}»؟|What came after “{}”?').replace('{}',word(w))}
    else{if(!miss)slips++;miss=true;x.classList.remove('shake');void x.offsetWidth;x.classList.add('shake');s.textContent=t('ئەوە نییە. بیر لە وێنەکە بکەرەوە.|ليس هذا. فكّر في الصورة.|Not that one. Think of the picture.')}});add(x,'span',w.e).setAttribute('aria-hidden','true');add(x,'b',word(w))});show()};
  old?test():learn()}},

pegs:{icon:'📌',kind:0,name:'بزماری ژمارە|مشاجب الأرقام|Number pegs',short:'هەر ژمارەیەک وێنەیەکی هەیە|لكل رقم صورة|Every number has a picture',
 how:'سەرەتا بۆ هەر ژمارەیەک وێنەیەکی جێگیر فێر دەبیت. پاشان شتێکی نوێ بەو وێنەیەوە هەڵدەواسیت. بەم شێوەیە دەتوانیت ڕاستەوخۆ بزانیت ژمارە حەوت چی بوو.|تتعلم أولاً صورة ثابتة لكل رقم، ثم تعلّق شيئاً جديداً على تلك الصورة. هكذا تعرف مباشرة ما كان الرقم سبعة.|First you learn a fixed picture for each number. Then you hang a new item on that picture. That way you can say straight away what number seven was.',
 life:'بۆ لیستێکی ژمارەدار، وەک هەنگاوەکانی کارێک.|لقائمة مرقّمة، مثل خطوات عمل ما.|For a numbered list, such as the steps of a task.',
 set:['ژمارەی بزمارەکان|عدد المشاجب|How many pegs',[5,10],5],
 play(n,old){
  const P=[['☀️','خۆر: تەنها یەکە|الشمس: واحدة فقط|Sun: there is only one'],['👀','چاو: دووانن|العينان: اثنتان|Eyes: there are two'],['🚦','ترافیک لایت: سێ ڕەنگ|إشارة المرور: ثلاثة ألوان|Traffic light: three colors'],['🚗','ئۆتۆمبێل: چوار تایە|السيارة: أربع عجلات|Car: four wheels'],['✋','دەست: پێنج پەنجە|اليد: خمس أصابع|Hand: five fingers'],['🎲','زار: شەش ڕوو|النرد: ستة أوجه|Dice: six sides'],['🌈','پەلکەزێڕینە: حەوت ڕەنگ|قوس قزح: سبعة ألوان|Rainbow: seven colors'],['🐙','هەشتپێ: هەشت باڵ|الأخطبوط: ثماني أذرع|Octopus: eight arms'],['👶','منداڵ: نۆ مانگ|الطفل: تسعة أشهر|Baby: nine months'],['👣','پێ: دە پەنجە|القدمان: عشر أصابع|Feet: ten toes']].slice(0,n);
  const used=new Set(['☀️','👁️','🚗','✋','🎲','🌈','🐙']),list=old?old.map(x=>words[x]):shuffle(words.filter(w=>!used.has(w.e))).slice(0,n);let k=0;last={kind:'pegs',data:list.map(w=>words.indexOf(w))};
  const table=()=>{const p=screen();head(p,t('ئەم وێنانە فێر ببە|تعلّم هذه الصور|Learn these pictures'));const u=add(p,'ul','','pegs');P.forEach(([e,s],j)=>{const l=add(u,'li');add(l,'b',digits(j+1));add(l,'span',e).setAttribute('aria-hidden','true');add(l,'em',t(s))});add(row(p),'button',t('فێربووم، شتەکان هەڵبواسە|حفظتها، لنعلّق الأشياء|Learned them, hang the items'),'go',learn);show()};
  const learn=()=>{const p=screen();bar(p,k+1,n);const h=head(p,'');add(h,'span',digits(k+1));add(h,'i','=');add(h,'span',word(list[k]),'hot');const v=add(p,'div','','pictures');add(v,'span',P[k][0]);add(v,'i','+');add(v,'span',list[k].e);v.setAttribute('aria-hidden','true');add(p,'p',t(P[k][1]).split(/[:]/)[0]+' + '+word(list[k])+' — '+t('با لە یەک وێنەدا بن.|اجمعهما في صورة واحدة.|put them in one picture.'),'soft');
   add(row(p),'button',k<n-1?t(NEXT):t('تاقیم بکەرەوە|اختبرني|Test me'),'go',()=>{if(k<n-1){k++;learn()}else{k=0;test()}});show()};
  const order=shuffle([...Array(n).keys()]);let right=0;
  const test=()=>{const p=screen(),q=order[k],a={label:word(list[q]),icon:list[q].e};bar(p,k,n);head(p,t('ژمارە {} چی بوو؟|ماذا كان الرقم {}؟|What was number {}?').replace('{}',digits(q+1)));const hint=add(p,'button',t('وێنەی ژمارەکەم بیر بخەرەوە|ذكّرني بصورة الرقم|Remind me of the peg'),'quiet',()=>{hint.textContent=P[q][0]+' '+t(P[q][1]);hint.disabled=true});
   options(p,shuffle([a,...shuffle(list.filter((_,j)=>j!==q)).slice(0,3).map(w=>({label:word(w),icon:w.e}))]),a,ok=>{if(ok)right++;verdict(p,ok,a.label);const b=add(row(p),'button',t(NEXT),'go',()=>{if(++k<n)test();else finish('pegs',games.pegs,n,digits(right)+' / '+digits(n),t('وێنەی ژمارەکان هەمیشە هەمانن. جاری داهاتوو تەنها شتەکان دەگۆڕێن.|صور الأرقام ثابتة دائماً. في المرة القادمة تتغير الأشياء فقط.|The number pictures never change. Next time only the items will.'),right)});b.focus({preventScroll:true})});show()};
  old?test():table()}},

chunk:{icon:'🔢',kind:0,name:'بەش بەشکردن|التجزئة|Chunking',short:'ژمارە درێژەکان بچووک بکەرەوە|قسّم الأرقام الطويلة|Break up long numbers',
 how:'ژمارەیەک بۆ چەند چرکەیەک دەبینیت، بەسەر گرووپی سێیی یان چواریدا دابەشکراوە. بەش بەش بیخوێنەرەوە، نەک یەک یەک.|ترى رقماً لبضع ثوانٍ مقسّماً إلى مجموعات من ثلاثة أو أربعة. اقرأه مجموعة مجموعة لا رقماً رقماً.|You see a number for a few seconds, split into groups of three or four. Read it group by group, not digit by digit.',
 life:'بۆ ژمارەی مۆبایل، کۆد و بەروار.|لأرقام الهاتف والرموز والتواريخ.|For phone numbers, codes and dates.',
 play(){
  let len=4,miss=0,top=0;const groups=s=>s.length<6?s.replace(/(..)(?=.)/g,'$1 '):s.length%3===1?s.slice(0,-4).replace(/(...)(?=.)/g,'$1 ')+' '+s.slice(-4):s.replace(/(...)(?=.)/g,'$1 ');
  const go=()=>{let s='';while(s.length<len){const d=rnd(10);if(String(d)!==s.slice(-1))s+=d}const p=screen();busy=true;head(p,digits(len)+' '+t('ژمارە|أرقام|digits'));const n=add(p,'div',digits(groups(s).trim()),'number');n.dir='ltr';const b=bar(p,100,100),ms=1400+len*620,t0=performance.now();every(()=>{b.value=Math.max(0,100-(performance.now()-t0)/ms*100)},60);later(()=>type(s),ms);show()};
  const type=s=>{const p=screen();head(p,t('ژمارەکە چی بوو؟|ما الرقم؟|What was the number?'));let v='';const n=add(p,'div','','number');n.dir='ltr';n.setAttribute('role','status');const draw=()=>{n.textContent=digits((v+'·'.repeat(len-v.length)).replace(/(...)(?=.)/g,'$1 '))};draw();
   const press=d=>{if(v.length>=len)return;v+=d;draw();if(v.length===len)check()},back=()=>{v=v.slice(0,-1);draw()},pad=add(p,'div','','pad');pad.dir='ltr';[1,2,3,4,5,6,7,8,9,'⌫',0].forEach(d=>{const b=add(pad,'button',d==='⌫'?d:digits(d),'',()=>d==='⌫'?back():press(d));if(d==='⌫')b.setAttribute('aria-label',t('سڕینەوە|حذف|Delete'))});
   onKey=e=>{if(/^\d$/.test(e.key))press(e.key);else if(e.key==='Backspace')back()};
   const check=()=>{onKey=null;const ok=v===s;pad.remove();if(ok){top=Math.max(top,len);len++;miss=0}else miss++;verdict(p,ok,'');const r=p.querySelector('.no');if(r){const x=add(r,'bdi',digits(groups(s).trim()));x.dir='ltr'}
    if(miss===2||len>14)add(row(p),'button',t('ئەنجامەکەم|نتيجتي|My result'),'go',()=>finish('chunk',games.chunk,0,digits(top)+' '+t('ژمارە|أرقام|digits'),t('هەوڵ بدە مانا بە هەر گرووپێک بدەیت، وەک ساڵێک یان تەمەنێک.|حاول أن تعطي كل مجموعة معنى، مثل سنة أو عمر.|Try giving each group a meaning, such as a year or an age.'),top)).focus({preventScroll:true});
    else add(row(p),'button',t(NEXT),'go',go).focus({preventScroll:true})};show()};
  go()}},

faces:{icon:'🙂',kind:0,name:'ناو و ڕوخسار|الأسماء والوجوه|Names and faces',short:'ناوەکان بە مانا ببەستەرەوە|اربط الاسم بمعناه|Tie a name to its meaning',
 how:'سەیری شتێکی دیاری ڕوخسارەکە بکە و مانای ناوەکەی پێوە ببەستە. پاشان ناوەکە بە دەنگ دووبارە بکەرەوە.|انظر إلى شيء مميز في الوجه واربط به معنى الاسم. ثم كرّر الاسم بصوت مسموع.|Notice something distinctive in the face and tie the meaning of the name to it. Then say the name aloud.',
 life:'کاتێک کەسێکی نوێ دەناسیت، ناوەکەی لە قسەکەتدا بەکاربهێنە.|حين تتعرف على شخص جديد، استخدم اسمه في حديثك.|When you meet someone new, use their name as you talk.',
 set:['ژمارەی کەسەکان|عدد الأشخاص|How many people',[4,6,8],4],
 play(n,old){
  const N=[['شیلان|شيلان|Shilan','گوڵی کێوی|وردة برية|wild rose',0],['ڕووناک|روناك|Runak','ڕۆشن|مضيئة|bright',0],['بەهار|بهار|Bahar','وەرزی بەهار|الربيع|spring',0],['نازدار|نازدار|Nazdar','بە ناز|ذات دلال|graceful',0],['چنار|جنار|Chnar','داری چنار|شجرة الدلب|plane tree',0],['ژیان|جيان|Zhyan','بوون و زیندوویی|الحياة|life',0],['سنوور|سنور|Snur','هێڵی نێوان دوو شوێن|الحدود|border',0],['بێریڤان|بيريفان|Berivan','شیردۆش|حالبة الغنم|milkmaid',0],['ئازاد|آزاد|Azad','سەربەست|حر|free',1],['هێمن|هيمن|Hemin','ئارام|هادئ|calm',1],['ڕێبوار|ريبوار|Rebwar','گەشتیار|مسافر|traveller',1],['شوان|شوان|Shwan','شوانی مەڕ|راعي الغنم|shepherd',1],['کاروان|كاروان|Karwan','کۆمەڵێک گەشتیار پێکەوە|القافلة|caravan',1],['ئاسۆ|آسو|Aso','شوێنی یەکگرتنی ئاسمان و زەوی|الأفق|horizon',1],['سەردار|سردار|Sardar','سەرکردە|القائد|leader',1],['باران|باران|Baran','ئاوی ئاسمان|المطر|rain',1]];
  const women=shuffle(N.filter(x=>!x[2])),men=shuffle(N.filter(x=>x[2])),looks=shuffle([...Array(8).keys()]),src=old||shuffle([...women.slice(0,n/2),...men.slice(0,n/2)]).map((x,k)=>[N.indexOf(x),looks[k],k]),list=src.map(([a,v,k])=>({name:N[a][0],mean:N[a][1],man:N[a][2],face:face(N[a][2],v,k)}));last={kind:'faces',data:src};let k=0,right=0;
  const learn=()=>{const p=screen(),x=list[k];bar(p,k+1,n);const f=add(p,'div','','face');f.innerHTML=x.face;head(p,t(x.name));add(p,'p',t('مانای ناوەکە: |معنى الاسم: |The name means: ')+t(x.mean),'mean');add(p,'p',t('چی لەم ڕوخسارەدا دیارە؟ بە ماناکەوە ببەستەوە.|ما المميز في هذا الوجه؟ اربطه بالمعنى.|What stands out in this face? Tie it to the meaning.'),'soft');add(row(p),'button',k<n-1?t(NEXT):t('تاقیم بکەرەوە|اختبرني|Test me'),'go',()=>{if(k<n-1){k++;learn()}else{k=0;order=shuffle(list);test()}});show()};
  let order;const test=()=>{const p=screen(),x=order[k];bar(p,k,n);const f=add(p,'div','','face');f.innerHTML=x.face;head(p,t('ناوی چییە؟|ما الاسم؟|What is the name?'));const a={label:t(x.name)},same=shuffle((x.man?men:women).filter(y=>y[0]!==x.name)).sort((q,r)=>list.some(l=>l.name===r[0])-list.some(l=>l.name===q[0])).slice(0,3);
   options(p,shuffle([a,...same.map(y=>({label:t(y[0])}))]),a,ok=>{if(ok)right++;verdict(p,ok,a.label+' ('+t(x.mean)+')');add(row(p),'button',t(NEXT),'go',()=>{if(++k<n)test();else finish('faces',games.faces,n,digits(right)+' / '+digits(n),t('ئەمڕۆ ناوی یەک کەسی نوێ بە هەمان شێوە لەبیر بکە.|جرّب اليوم الطريقة نفسها مع اسم شخص جديد.|Try the same with one new person’s name today.'),right)}).focus({preventScroll:true})});show()};
  if(old){order=shuffle(list);test()}else learn()}},

vanish:{icon:'🫥',kind:0,name:'دەقی ونبوو|النص المتلاشي|Vanishing text',short:'دەقێک هەنگاو بە هەنگاو لەبەر بکە|احفظ نصاً خطوة بخطوة|Learn a text step by step',
 how:'دەقی خۆت دابنێ: پێناسە، هۆنراوە، سوورەت یان وتەیەک. هەر جارێک وشەی زیاتر دەشاردرێنەوە و تۆ بە دەنگ تەواوی دەکەیت.|ضع نصك: تعريفاً أو قصيدة أو سورة أو كلمة ستلقيها. في كل مرة تختفي كلمات أكثر وأنت تكمل النص بصوت مسموع.|Paste your own text: a definition, a poem, a surah or a speech. Each round hides more words, and you say the full text aloud.',
 life:'سبەی و دوای هەفتەیەک دووبارەی بکەرەوە. دووری نێوان دووبارەکردنەوەکان یارمەتیت دەدات.|أعده غداً وبعد أسبوع. التباعد بين المراجعات يساعدك.|Repeat it tomorrow and again in a week. Spacing your reviews helps.',
 play(){
  const p=screen();head(p,t('دەقەکەت لێرە دابنێ|ضع نصك هنا|Put your text here'));const l=add(p,'label',t('تا ٦٠٠ پیت. پاشەکەوت ناکرێت.|حتى ٦٠٠ حرف. لا يُحفظ.|Up to 600 characters. It is not saved.'));l.htmlFor='text';const a=add(p,'textarea');a.id='text';a.rows=5;a.maxLength=600;a.dir='auto';a.autocomplete='off';const e=add(p,'p','','no');e.setAttribute('role','alert');const r=row(p);
  add(r,'button',t(START),'go',()=>{const s=a.value.trim();if(s.split(/\s+/).filter(Boolean).length<4){e.textContent=t('لانیکەم چوار وشە بنووسە.|اكتب أربع كلمات على الأقل.|Write at least four words.');a.focus();return}rounds(s)});
  add(r,'button',t('نموونەیەک بەکاربهێنە|استخدم مثالاً|Use an example'),'',()=>{a.value=t('بیرەوەری وەک ماسولکە نییە کە بە یەک جار بەهێز بێت. هەر جارێک شتێک بەبیر خۆت دەهێنیتەوە، ڕێگاکەی ئاسانتر دەبێت.|لا تقوى الذاكرة من مرة واحدة. كلما استعدت شيئاً بنفسك صار الوصول إليه أسهل.|Memory does not grow strong in one go. Each time you bring something back yourself, the path to it gets easier.');e.textContent=''});show();
  const rounds=s=>{const parts=s.split(/(\s+)/),ids=parts.map((x,k)=>/\S/.test(x)?k:-1).filter(k=>k>=0),order=shuffle(ids);let lv=0,peeks=0;
   const names=['بخوێنەرەوە|اقرأ|Read it','چارەکێک شاردراوە|ربع الكلمات مخفي|A quarter hidden','نیوەی شاردراوە|نصف الكلمات مخفي|Half hidden','تەنها پیتی یەکەم|الحرف الأول فقط|First letters only','هەمووی شاردراوە|الكل مخفي|All hidden'];
   const draw=()=>{const p=screen();bar(p,lv+1,5);head(p,digits(lv+1)+' / '+digits(5)+' · '+t(names[lv]));const d=add(p,'div','','text');d.dir='auto';const hide=new Set(lv>2?ids:order.slice(0,Math.ceil(ids.length*lv/4)));
     parts.forEach((x,k)=>{if(!hide.has(k)){d.append(x);return}const clear=[...x].find(c=>/[\p{L}\p{N}]/u.test(c))||[...x][0],b=add(d,'button',lv===3?clear+'…':'•••','gap',()=>{b.replaceWith(Object.assign(document.createElement('mark'),{textContent:x}));if(lv===4)peeks++});b.setAttribute('aria-label',t('وشەی شاردراوە پیشان بدە|أظهر الكلمة المخفية|Show hidden word'))});
     add(p,'p',lv?t('بە دەنگ بیڵێ. ئەگەر وشەیەکت لەبیر نەبوو، دەستی لێ بدە.|قله بصوت مسموع. إن نسيت كلمة فالمسها.|Say it aloud. If you forget a word, tap it.'):t('دوو جار بە هێواشی و بە دەنگ بیخوێنەرەوە.|اقرأه مرتين ببطء وبصوت مسموع.|Read it aloud twice, slowly.'),'soft');
     const r=row(p);if(lv)add(r,'button',t('پێشوو|السابق|Previous'),'',()=>{lv--;peeks=0;draw()});add(r,'button',lv<4?t('ئامادەم، زیاتر بشارەوە|جاهز، أخفِ المزيد|Ready, hide more'):t('تەواوم کرد|انتهيت|Finished'),'go',()=>{if(lv<4){lv++;draw()}else finish('vanish',games.vanish,0,digits(ids.length-peeks)+' / '+digits(ids.length),t('سبەی بەبێ خوێندنەوە، ڕاستەوخۆ لە هەنگاوی پێنجەوە دەست پێ بکە.|ابدأ غداً من الخطوة الخامسة مباشرة دون قراءة.|Tomorrow, start straight from step five without reading first.'))});show()};draw()}}},

recall:{icon:'📖',kind:0,name:'بیخوێنەرەوە و دایبخە|اقرأ ثم أغلق|Read, close, recall',short:'خۆت تاقی بکەرەوە لە جیاتی دووبارە خوێندنەوە|اختبر نفسك بدل إعادة القراءة|Test yourself instead of rereading',
 how:'چیرۆکێکی کورت بخوێنەرەوە، دایبخە و هەرچی لەبیرتە بینووسە. پاشان بەراوردی بکە. ئەمە یەکێکە لە بەهێزترین ڕێگاکانی فێربوون.|اقرأ قصة قصيرة، أغلقها واكتب كل ما تتذكره، ثم قارن. هذه من أقوى طرق التعلّم.|Read a short story, close it and write everything you remember. Then compare. This is one of the strongest ways to learn.',
 life:'دوای هەر لاپەڕەیەکی وانە، کتێبەکە دابخە و سێ خاڵ بڵێ.|بعد كل صفحة تدرسها، أغلق الكتاب واذكر ثلاث نقاط.|After each page you study, close the book and say three points.',
 play(){
  const s=stories[rnd(stories.length)],text=s[2][i],lines=text.match(/[^.!?؟]+[.!?؟]+[”»"]?|[^.!?؟]+$/g).map(x=>x.trim()).filter(x=>x.length>1);
  const p=screen();head(p,t(s[1]));add(p,'div',text,'text');add(row(p),'button',t('داخستن و نووسین|أغلق واكتب|Close it and write'),'go',()=>{
   const p=screen();head(p,t('چیت لەبیرە؟|ماذا تتذكر؟|What do you remember?'));const l=add(p,'label',t('بە وشەی خۆت بینووسە، یان بە دەنگ بیڵێ.|اكتبه بكلماتك أو قله بصوت مسموع.|Write it in your own words, or say it aloud.'));l.htmlFor='mine';const a=add(p,'textarea');a.id='mine';a.rows=6;a.dir='auto';a.autocomplete='off';
   add(row(p),'button',t('بەراوردی بکە|قارن|Compare'),'go',()=>{const mine=a.value.trim(),p=screen();head(p,t('کام خاڵت لەبیر بوو؟|أي النقاط تذكّرتها؟|Which points did you remember?'));if(mine){add(p,'small',t('نووسینی تۆ|ما كتبته|What you wrote'));add(p,'div',mine,'text mine').dir='auto'}const boxes=lines.map(x=>{const l=add(p,'label','','check'),c=add(l,'input');c.type='checkbox';add(l,'span',x);return c});add(row(p),'button',t('ئەنجامەکەم|نتيجتي|My result'),'go',()=>{const n=boxes.filter(c=>c.checked).length;finish('recall',games.recall,0,digits(n)+' / '+digits(lines.length),t('هەوڵدانی بەبیرهێنانەوە خۆی فێربوونە، تەنانەت ئەگەر هەمووت لەبیر نەبێت.|محاولة التذكّر هي نفسها تعلّم، حتى إن لم تتذكر كل شيء.|Trying to remember is itself learning, even when you don’t get everything.'))});show()});show()});show()}},

/* ---------------- Focus ---------------- */
stop:{icon:'✋',kind:1,name:'بیکە یان بوەستە|انطلق أو توقف|Go or stop',short:'پەلە مەکە، کاتێک پێویستە بوەستە|لا تتسرع وتوقف عند اللزوم|Hold back when you need to',
 how:'کاتێک بازنەی سەوز ● دەردەکەوێت، خێرا دەست لە شاشەکە بدە. کاتێک سێگۆشەی پرتەقاڵی ▲ دەردەکەوێت، هیچ مەکە.|حين تظهر الدائرة الخضراء ● المس الشاشة بسرعة. وحين يظهر المثلث البرتقالي ▲ لا تفعل شيئاً.|When the green circle ● appears, tap quickly. When the orange triangle ▲ appears, do nothing.',
 life:'پێش ناردنی وەڵامێکی تووڕە، هەمان وەستانی کورت بکە.|خذ وقفة قصيرة مماثلة قبل إرسال رد غاضب.|Use the same short pause before you send an angry reply.',
 play(){const total=36,p=screen();busy=true;head(p,t('ئامادە بە|استعد|Get ready'));const b=bar(p,0,total),pad=add(p,'button','','signal');pad.setAttribute('aria-label',t('ناوچەی دەستلێدان|منطقة اللمس|Tap area'));const seq=shuffle([...Array(9).fill(0),...Array(total-9).fill(1)]);let k=-1,on=false,t0=0,hits=0,slips=0,times=[];
  const tap=()=>{if(!on)return;on=false;if(seq[k]){hits++;times.push(performance.now()-t0);pad.className='signal ok'}else{slips++;pad.className='signal bad'}pad.textContent=''};pad.onpointerdown=e=>{e.preventDefault();tap()};pad.onclick=e=>{if(e.detail===0)tap()};onKey=e=>{if(e.key===' '&&e.target!==pad){e.preventDefault();tap()}};
  const next=()=>{k++;b.value=k;if(k===total){const ms=times.length?Math.round(times.reduce((a,b)=>a+b)/times.length):0,score=hits+9-slips;finish('stop',games.stop,0,digits(score)+' / '+digits(total),t('بە هەڵە دەستت لێ دا: |لمسات خاطئة: |Tapped by mistake: ')+digits(slips)+(ms?' · '+t('خێرایی: |السرعة: |Speed: ')+digits(ms)+' '+t('میلیچرکە|ملّي ثانية|ms'):''),score);return}on=true;t0=performance.now();pad.className='signal '+(seq[k]?'go1':'no1');pad.textContent=seq[k]?'●':'▲';later(()=>{on=false;pad.className='signal';pad.textContent='';later(next,350+rnd(450))},850)};later(next,1300);show()}},

back:{icon:'🧠',kind:1,name:'ئەوەی پێشتر|ما قبله|N-back',short:'نوێ وەربگرە و کۆنەکە بهێڵەرەوە|استقبل الجديد واحتفظ بالقديم|Take in the new, keep the old',
 how:'وێنەکان یەک بە یەک دێن. ئەگەر وێنەی ئێستا هەمان ئەو وێنەیەیە کە چەند هەنگاو پێشتر هات، دوگمەکە دابگرە.|تأتي الصور واحدة تلو الأخرى. إن كانت الصورة الحالية مطابقة لما ظهر قبل عدد الخطوات المحدد فاضغط الزر.|Pictures come one at a time. If this picture is the same as the one a set number of steps earlier, press the button.',
 life:'ئەگەر قورس بوو، پشوو بدە. ماندوویی سەرنج کەم دەکاتەوە.|إن كان صعباً فاسترح. التعب يضعف التركيز.|If it feels hard, take a break. Tiredness weakens focus.',
 set:['چەند هەنگاو پێشتر|كم خطوة إلى الوراء|How many steps back',[1,2,3],1],
 play(n){const total=20+n,pool=shuffle(words).slice(0,7),seq=[];const targets=new Set(shuffle([...Array(total-n).keys()].map(x=>x+n)).slice(0,6));for(let k=0;k<total;k++){if(targets.has(k))seq.push(seq[k-n]);else{let c;do c=pool[rnd(7)];while(k>=n&&c===seq[k-n]);seq.push(c)}}
  const p=screen();busy=true;head(p,t('هەمان وێنەی {} هەنگاو پێشترە؟|هل هي نفسها قبل {}؟|Same as {} back?').replace('{}',digits(n)));const b=bar(p,0,total),v=add(p,'div','','flash');v.setAttribute('aria-live','off');let k=-1,said=false,hits=0,wrong=0;const btn=add(row(p),'button',t('هەمان وێنەیە|نفس الصورة|Same picture'),'go wide',()=>say()),say=()=>{if(k<n||said)return;said=true;if(targets.has(k)){hits++;v.className='flash ok'}else{wrong++;v.className='flash bad'}};onKey=e=>{if(e.key===' '&&e.target!==btn){e.preventDefault();say()}};
  const next=()=>{k++;b.value=k;if(k===total){const s=Math.max(0,hits-wrong);finish('back'+n,games.back,n,digits(hits)+' / '+digits(6),t('بە هەڵە داتگرت: |ضغطات خاطئة: |Pressed by mistake: ')+digits(wrong)+(s>=5&&n<3?' · '+t('ئامادەیت بۆ هەنگاوێکی قورستر.|أنت جاهز لمستوى أصعب.|You are ready for a harder level.'):''),s);return}said=false;v.className='flash';v.textContent=seq[k].e;later(()=>{v.textContent=''},1700);later(next,2300)};later(next,900);show()}}
};

// Original faces, drawn from simple shapes
function face(man,v,k){
 const skin=['#f2c9a5','#e3ae83','#c98f63','#f6d7ba'][v%4],hair=['#2c1d17','#5b3a24','#8a5a2b','#1c1c22','#a7a19b'][(v*3+man)%5],cloth=['#1c8a88','#c9423b','#3d74b8','#7a4f9c','#d98a34','#4c9a4a'][(v+k)%6],bg=['#d9efe9','#fde7c9','#dfe6fb','#f8dde3'][(v+1)%4];
 let back='',front='';
 if(man){front+=v%4===0?'<path d="M62 78q-4-42 38-42t38 42q-8-20-38-20t-38 20z" fill="'+hair+'"/>':v%4===1?'<path d="M64 74q0-36 36-36t36 36l-9-14-9 6-9-8-9 7-9-8-9 7-9-5z" fill="'+hair+'"/>':v%4===2?'<path d="M61 82q-2-30 14-40 28-14 52 0 14 10 12 40-4-14-10-22-26 6-58 0-6 8-10 22z" fill="'+hair+'"/>':'<path d="M62 84q-3-14 2-24M138 84q3-14-2-24" stroke="'+hair+'" stroke-width="7" fill="none" stroke-linecap="round"/>';
  if(v%3===0)front+='<path d="M64 100q4 44 36 44t36-44q-8 16-20 16-16-7-32 0-12 0-20-16z" fill="'+hair+'"/>';if(v%3===1)front+='<path d="M82 117q9-9 18-3 9-6 18 3-9 5-18 1-9 4-18-1z" fill="'+hair+'"/>'}
 else{if(v%4===0){back='<path d="M52 170q-8-134 48-138t48 138z" fill="'+cloth+'"/>';front='<path d="M60 92q-2-50 40-50t40 50q-6-34-40-34t-40 34z" fill="'+cloth+'"/>'}
  else{back=v%4===1?'<path d="M54 160q-12-124 46-126t46 126z" fill="'+hair+'"/>':v%4===2?'<circle cx="100" cy="30" r="17" fill="'+hair+'"/><path d="M60 98q-4-62 40-62t40 62z" fill="'+hair+'"/>':'<path d="M54 124q-10-90 46-90t46 90q-10 10-18 0V80H72v44q-8 10-18 0z" fill="'+hair+'"/>';front='<path d="M62 80q0-36 38-36t38 36q-14-4-24-20-18 20-52 20z" fill="'+hair+'"/>'}
  if(v%2)front+='<circle cx="60" cy="106" r="4" fill="#e8b33c"/><circle cx="140" cy="106" r="4" fill="#e8b33c"/>'}
 if(v===2||v===5||v===7)front+='<g fill="none" stroke="#25323f" stroke-width="3.4"><circle cx="84" cy="90" r="12"/><circle cx="116" cy="90" r="12"/><path d="M96 90h8"/></g>';
 if(v===3||v===6)front+='<circle cx="120" cy="108" r="2.4" fill="#5b3a24"/>';
 return '<svg viewBox="0 0 200 200" role="img" aria-label="'+t('ڕوخسارێک|وجه|A face')+'"><rect width="200" height="200" rx="36" fill="'+bg+'"/>'+back+'<path d="M40 200q4-46 60-46t60 46z" fill="'+cloth+'"/><path d="M88 128h24v28q-12 12-24 0z" fill="'+skin+'"/><ellipse cx="100" cy="92" rx="38" ry="44" fill="'+skin+'"/><circle cx="84" cy="90" r="4" fill="#25323f"/><circle cx="116" cy="90" r="4" fill="#25323f"/><path d="M76 78q8-6 16 0M108 78q8-6 16 0" stroke="'+hair+'" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M100 92q-5 12 1 13" stroke="#00000040" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M88 122q12 9 24 0" stroke="#9b4a3a" stroke-width="3.6" fill="none" stroke-linecap="round"/>'+front+'</svg>'
}

function after(p,id){
 const r=row(p);add(r,'button',t('دووبارە|مرة أخرى|Again'),'go',()=>games[id].play(level[id]));
 last=null;const plan=workout(),at=plan.indexOf(id);if(session&&at>=0&&at<plan.length-1)add(r,'button',t('یاریی دواتری ئەمڕۆ|لعبة اليوم التالية|Today’s next game'),'',()=>open(plan[at+1]));
 add(r,'button',t('هەموو یارییەکان|كل الألعاب|All games'),'',()=>open(''));show()
}
function finish(k,g,n,score,text,value,low){
 const id=Object.keys(games).find(x=>games[x]===g);if(rev)return reviewed(id,value/n,score);
 const p=screen(),top=value!==undefined&&record(k,value,low);
 head(p,t('ئەنجامەکەت|نتيجتك|Your result'));add(p,'div',score,'score');if(top)add(p,'p',t('باشترین ئەنجامت تا ئێستا!|أفضل نتيجة لك حتى الآن!|Your best so far!'),'yes');add(p,'p',text);
 const d=add(p,'p','','life');add(d,'b',t('لە ژیانی ڕۆژانەدا: |في الحياة اليومية: |In daily life: '));d.append(t(g.life));
 // A full score: offer the next size
 const up=g.set&&value===n&&g.set[1][g.set[1].indexOf(n)+1];if(up)add(row(p),'button','⬆ '+t('ئێستا بە {} تاقی بکەرەوە|جرّب الآن {}|Now try {}').replace('{}',digits(up)),'go',()=>{level[id]=up;g.play(up)});
 if(last&&last.kind===id){const data=last.data,b=add(p,'div','','keepset');add(b,'b',t('سبەی چەندت لەبیر دەمێنێت؟|كم ستتذكر غداً؟|How much will you still know tomorrow?'));add(b,'small',t('پاشەکەوتی بکە. سبەی، پاشان دوای ٣، ٧، ٢١ و ٦٠ ڕۆژ خۆت تاقی دەکەیتەوە.|احفظها. تختبر نفسك غداً، ثم بعد ٣ و٧ و٢١ و٦٠ يوماً.|Save it. Test yourself tomorrow, then after 3, 7, 21 and 60 days.'));
  const c=add(b,'button',t('پاشەکەوتی بکە و بیرم بخەرەوە|احفظها وذكّرني|Save it and remind me'),'',()=>{const ok=Box.add(id,data);c.disabled=!!ok;c.textContent=ok?t('✓ پاشەکەوت کرا|✓ تم الحفظ|✓ Saved'):t('پاشەکەوت نەکرا|تعذّر الحفظ|Could not save')})}
 after(p,id)
}
/* ---------- Reviews: every saved list, from every memory game ---------- */
const KIND={palace:['🏰','کۆشکی بیرەوەری|قصر الذاكرة|Memory palace'],bazaar:['🧺','ڕۆژەکەی قەیسەری|يوم القيصرية|Your day in the Qaysari'],cards:['🗂️','کارتەکانی خوێندن|بطاقات الدراسة|Study cards']};
const when=d=>d<=0?t('ئەمڕۆ|اليوم|Today'):d===1?t('سبەی|غداً|Tomorrow'):t('دوای {} ڕۆژ|بعد {} يوم|In {} days').replace('{}',digits(d));
function allReviews(){
 const now=Box.today(),out=Box.all().map(x=>({id:x.id,kind:x.kind,n:x.data.length,in:x.due-now,step:x.step,last:x.last,go:x.kind==='palace'?()=>{location.href=pageUrl('palace')+'#review-'+x.id}:()=>open('review-'+x.id)}));
 const b=Box.bazaar();if(b)out.push({kind:'bazaar',in:b.due-now,go:()=>{location.href=pageUrl('bazaar')+'#review'}});
 const c=Box.cards();if(c)out.push({kind:'cards',n:c,in:0,go:()=>{location.href=pageUrl('study')}});
 return out.sort((a,b)=>a.in-b.in)
}
function reviews(){
 const p=screen(),list=allReviews(),now=list.filter(x=>x.in<=0);head(p,'🔁 '+t('پێداچوونەوەکانم|مراجعاتي|My reviews'));
 add(p,'p',!list.length?t('هێشتا هیچت پاشەکەوت نەکردووە. یارییەک بکە و لە کۆتاییدا «پاشەکەوتی بکە» هەڵبژێرە.|لم تحفظ شيئاً بعد. العب لعبة ثم اختر «احفظها» في النهاية.|You haven’t saved anything yet. Play a game, then choose “Save it” at the end.'):now.length?t('ئەمڕۆ {} پێداچوونەوەت هەیە.|لديك اليوم {} للمراجعة.|{} to review today.').replace('{}',digits(now.length)):t('ئەمڕۆ هیچت نییە. مێشکت با پشوو بدات.|لا شيء اليوم. دع ذهنك يستريح.|Nothing today. Let your mind rest.'));
 const u=add(p,'ul','','reviews');for(const x of list){const li=add(u,'li'),k=KIND[x.kind]||[games[x.kind].icon,games[x.kind].name];add(li,'span',k[0]).setAttribute('aria-hidden','true');const d=add(li,'div');add(d,'b',t(k[1])+(x.n?'\u00a0·\u00a0'+digits(x.n):''));add(d,'small',when(x.in)+(Number.isInteger(x.last)?' · '+t('جاری پێشوو |آخر مرة |last time ')+digits(x.last)+'%':''));
  if(x.id!==undefined){const dots=add(d,'i','','dots');dots.setAttribute('aria-hidden','true');for(let j=0;j<Box.WAIT.length;j++)add(dots,'span','',j<=x.step?'on':'')}
  add(li,'button',t('تاقیم بکەرەوە|اختبرني|Test me'),x.in<=0?'go':'',x.go);
  if(x.id!==undefined){const b=add(d,'button',t('سڕینەوە|حذف|Delete'),'quiet',()=>{if(b.dataset.sure){Box.remove(x.id);reviews();show()}else{b.dataset.sure=1;b.textContent=t('دڵنیایت؟|متأكد؟|Sure?')}})}}
 add(p,'p',t('بۆچی ئەم ماوانە؟ بیرهێنانەوە پێش ئەوەی بە تەواوی لەبیرت بچێت، لە خوێندنەوەی دووبارە بەهێزترە. ئەگەر ٨٠٪ت لەبیر بوو، ماوەکە درێژتر دەبێت. ژمارەی ڕۆژەکان ڕێنماییەکی سادەیە، نەک یاسایەکی زانستی.|لماذا هذه المدد؟ الاستذكار قبل أن تنسى تماماً أقوى من إعادة القراءة. إن تذكّرت ٨٠٪ تطول المدة. عدد الأيام دليل بسيط لا قاعدة علمية.|Why these gaps? Recalling something before it has quite gone beats rereading it. Remember 80% and the gap grows. The exact days are a simple guide, not a scientific rule.'),'soft');
}
function startReview(id){const x=Box.get(id);if(!x||!games[x.kind]){open('review');return}rev=id;const lim=x.kind==='faces'?null:words.length;if(lim&&x.data.some(v=>!Number.isInteger(v)||!words[v])){Box.remove(id);rev=0;open('review');return}games[x.kind].play(x.data.length,x.data)}
function reviewed(id,share,score){
 const g=Box.grade(rev,share);rev=0;last=null;const p=screen();head(p,t('پێداچوونەوە تەواو بوو|انتهت المراجعة|Review done'));add(p,'div',score,'score');
 add(p,'p','🔁 '+t('جاری داهاتوو دوای {} ڕۆژ.|المرة القادمة بعد {} يوم.|Next time in {} days.').replace('{}',digits(g?.days||1)).replace(' 1 days',' 1 day'));
 add(p,'p',share>=.8?t('زۆربەیت لەبیر بوو، بۆیە ماوەکە درێژتر دەبێت.|تذكّرت أغلبها، لذلك تطول المدة.|You remembered most of it, so the gap grows.'):t('ئەمجارە زووتر دەگەڕێتەوە. هەوڵدان بۆ بیرهێنانەوە خۆی یادەوەرییەکە بەهێز دەکات.|ستعود أقرب هذه المرة. محاولة التذكّر نفسها تقوّي الذاكرة.|It comes back sooner this time. Trying to recall strengthens the memory by itself.'),'soft');
 const next=allReviews().find(x=>x.in<=0),r=row(p);if(next)add(r,'button',t('پێداچوونەوەی دواتر|المراجعة التالية|Next review'),'go',next.go);add(r,'button',t('هەموو پێداچوونەوەکان|كل المراجعات|All reviews'),next?'':'go',()=>open('review'));show()
}
// The same short plan for everyone each day: one memory game, one focus game
let session=false;
function workout(){const d=new Date(),n=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5,m=['story','pegs','faces','chunk','recall'],f=['stop','back'];return [m[n%m.length],f[n%f.length]]}
function intro(id){
 const g=games[id],p=screen();if(level[id]===undefined&&g.set)level[id]=g.set[2];
 add(p,'span',g.icon,'badge').setAttribute('aria-hidden','true');head(p,t(g.name));add(p,'p',t(g.how));if(g.set)pick(p,t(g.set[0]),g.set[1].map(v=>[v,id==='find'?digits(v)+'×'+digits(v):digits(v)]),level[id],v=>{level[id]=v});
 const r=row(p);add(r,'button',t(START),'go',()=>g.play(level[id]));add(r,'button',t('هەموو یارییەکان|كل الألعاب|All games'),'',()=>open(''))
}
function tile(p,icon,name,short,go,href){const e=add(p,href?'a':'button','','tile',go);if(href)e.href=href;add(e,'span',icon).setAttribute('aria-hidden','true');add(e,'b',t(name));add(e,'small',t(short))}
function hub(){
 clean();stage.replaceChildren();session=false;const due=allReviews().filter(x=>x.in<=0).length,saved=allReviews().length;
 if(saved){const d=add(stage,'div','','today due');add(d,'b','🔁 '+t('پێداچوونەوەکانم|مراجعاتي|My reviews'));add(d,'p',due?t('ئەمڕۆ {} لیست چاوەڕێتە.|لديك {} بانتظارك اليوم.|{} waiting for you today.').replace('{}',digits(due)):t('ئەمڕۆ هیچت نییە.|لا شيء اليوم.|Nothing due today.'));add(d,'button',due?t('دەست پێ بکە|ابدأ|Start'):t('ببینە|اعرضها|See them'),'',()=>open('review'))}
 const plan=workout(),top=add(stage,'div','','today');
 add(top,'b',t('٥ خولەکی ئەمڕۆ|خمس دقائق اليوم|Today’s five minutes'));add(top,'p',plan.map(x=>games[x].icon+' '+t(games[x].name)).join('  +  '));add(top,'button',t(START),'',()=>{session=true;open(plan[0])});
 const list=(name,kind,extra)=>{add(stage,'h2',t(name));const g=add(stage,'div','','tiles');for(const id in games)if(games[id].kind===kind)tile(g,games[id].icon,games[id].name,games[id].short,()=>open(id));for(const x of extra)tile(g,...x)};
 list('تەکنیکەکانی بیرەوەری|تقنيات الذاكرة|Memory techniques',0,[['🔁','پێداچوونەوەکانم|مراجعاتي|My reviews','هەرچی پاشەکەوتت کردووە، لە کاتی خۆیدا|كل ما حفظته في وقته|Everything you saved, at the right time',()=>open('review')],['🗂️','کارتی دووبارەکردنەوە|بطاقات المراجعة المتباعدة|Spaced review cards','کارتەکانی خۆت لە کاتی گونجاودا|بطاقاتك في الوقت المناسب|Your own cards at the right time',null,pageUrl('study')]]);
 list('تەکنیکەکانی سەرنج|تقنيات التركيز|Focus techniques',1,[]);
 const d=add(stage,'details','','science');add(d,'summary',t('زانست چی دەڵێت؟|ماذا يقول العلم؟|What does the science say?'));
 for(const x of ['بەهێزترین دوو ڕێگا بۆ فێربوون، خۆتاقیکردنەوە و دووبارەکردنەوەی بە ماوەن. لەوانەوە دەست پێ بکە.|أقوى طريقتين للتعلّم هما اختبار النفس والمراجعة المتباعدة. ابدأ بهما.|The two strongest ways to learn are testing yourself and spacing your reviews. Start with those.','زنجیرە، بزمار و کۆشک بۆ لیست و ژمارە باشن، بەڵام جێگەی تێگەیشتن لە وانە ناگرنەوە.|السلسلة والمشاجب والقصر مفيدة للقوائم والأرقام، لكنها لا تغني عن فهم الدرس.|Chains, pegs and the palace suit lists and numbers, but they don’t replace understanding a lesson.','یارییەکانی سەرنج زۆرتر لە خودی یارییەکەدا باشترت دەکەن. نەسەلمێنراوە زیرەکی زیاد بکەن.|ألعاب التركيز تحسّن أداءك في اللعبة نفسها غالباً. لم يثبت أنها تزيد الذكاء.|Focus games mostly make you better at the game itself. They have not been shown to raise intelligence.','خەوی باش، جووڵە و کەمکردنەوەی ئاگادارکردنەوەکان بۆ سەرنج گرنگن. ئەگەر گۆڕانی بیرەوەریت نیگەرانت دەکات، سەردانی پزیشک بکە.|النوم الجيد والحركة وتقليل الإشعارات مهمة للتركيز. إن أقلقك تغيّر في ذاكرتك فراجع الطبيب.|Good sleep, movement and fewer notifications matter for focus. If a change in your memory worries you, see a doctor.'])add(d,'p',t(x));
 const s=add(d,'p');for(const [n,u] of [['Dunlosky et al., 2013','https://www.psychologicalscience.org/journals/pspi/1529100612453266/'],['Gobet & Sala, 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC9903001/']]){const a=add(s,'a',n+' ↗');a.href=u;a.target='_blank';a.rel='noreferrer';s.append(' ')}
 const l=add(stage,'label','','keep'),c=add(l,'input');c.type='checkbox';c.checked=keep;add(l,'span',t('باشترین ئەنجامەکانم لەم وێبگەڕەدا بپارێزە|احفظ أفضل نتائجي في هذا المتصفح|Keep my best results in this browser'));c.onchange=()=>{if(c.checked){keep=true;if(!write()){keep=false;c.checked=false}}else{try{localStorage.removeItem(KEY)}catch{}keep=false;best={}}}
}
const current=()=>{const h=location.hash.slice(1);return Object.hasOwn(games,h)||h==='review'||/^review-\d+$/.test(h)?h:''};
function open(id){if(id===current())render();else location.hash=id}
function render(){
 root.lang=langs[i];root.dir=i===2?'ltr':'rtl';document.querySelectorAll('nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]+location.hash);render()}});
 $('home').href=['./','ar.html','en.html'][i];$('title').textContent=t('تەکنیکی بیرەوەری و سەرنج|تقنيات الذاكرة والتركيز|Memory and focus techniques');const id=current();$('title').hidden=!!id;document.title=(games[id]?t(games[id].name):$('title').textContent)+' · Agaii';
 rev=0;last=null;if(id==='review'){reviews();show()}else if(id.startsWith('review-'))startReview(+id.slice(7));else if(id){intro(id);show()}else hub()
}
window.addEventListener('hashchange',()=>{render();if(!current())window.scrollTo({top:0})});
document.addEventListener('keydown',e=>{if(onKey&&!e.ctrlKey&&!e.metaKey&&!e.altKey)onKey(e)});
// A timed game cannot be judged fairly after leaving the page
document.addEventListener('visibilitychange',()=>{if(document.hidden&&busy){const id=current();if(games[id])intro(id)}});
render()
})();
