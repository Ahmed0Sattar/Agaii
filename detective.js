(()=>{
'use strict';
/* Mind Detective. One case has four steps: a first guess, the clues, the answer with how sure you are, and what to check next.
   Nothing is saved: scores last until the page closes. */
const cases=window.DetectiveCases,langs=['ckb','ar','en'],url=new URL(location.href);
const i=Math.max(0,langs.indexOf(url.searchParams.get('lang')));
const t=s=>s.split('|')[i],q=s=>document.querySelector(s),stage=q('section');
const num=x=>i===2?String(x):String(x).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const now=new Date(),today=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/864e5)%cases.length;
let id=Number(url.searchParams.get('case'))-1;if(!cases[id])id=today;
const done=new Map();
document.documentElement.lang=langs[i];document.documentElement.dir=i===2?'ltr':'rtl';
q('#home').href=['./','ar.html','en.html'][i]+'#playroom';
q('h1').textContent=t('لێکۆڵەری مێشک|محقّق العقل|Mind Detective');document.title=q('h1').textContent+' · Agaii';
q('footer').textContent=t('چیرۆکی خەیاڵی · خاڵەکان تەنها بۆ ئەم دانیشتنەن|قصص خيالية · النقاط لهالجلسة بس|Fictional cases · Scores last until you leave the page');
function el(tag,text='',cls='',parent=stage){const e=document.createElement(tag);e.textContent=tag==='a'?text:num(text);e.className=cls;parent.append(e);return e}
function btn(label,action,parent=stage,cls=''){const b=el('button',label,cls,parent);b.type='button';b.onclick=action;return b}
const link=j=>'detective.html?lang='+langs[j]+'&case='+(id+1);
const mixed=n=>{const a=[...Array(n).keys()];for(let k=n-1;k;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const SURE=['دڵنیا نیم|مو متأكد|Not sure','تا ڕادەیەک|نوعاً ما|Fairly sure','زۆر دڵنیام|كلّش متأكد|Very sure'];
const total=()=>[...done.values()].reduce((a,x)=>a+x.points,0);
function rank(){
 const n=done.size,p=total(),share=n?p/(n*3):0;
 return t(['چاودێر|مراقب|Observer','لێکۆڵەر|محقّق|Investigator','وردبین|خبير أدلة|Evidence expert'][n>=6&&share>=.85?2:n>=3&&share>=.6?1:0])+(n?': '+p+'/'+n*3:'');
}
function begin(n,step){
 stage.replaceChildren();const c=cases[id];
 if(n===0){
  const select=el('select');select.setAttribute('aria-label',t('کەیس|القضية|Case'));
  cases.forEach((row,k)=>{const o=el('option',(k+1)+'. '+t(row.title)+' '+stars(row.level)+(k===today?t(' · ئەمڕۆ| · اليوم| · Today'):'')+(done.has(k)?' ('+done.get(k).points+'/3)':''),'',select);o.value=k});
  select.value=id;select.onchange=()=>openCase(Number(select.value));
 }
 const bar=el('ul','','steps');bar.setAttribute('aria-hidden','true');for(let k=0;k<4;k++)el('li','',k<=n?'on':'',bar);
 const h=el('h2',n?step:t(c.title));h.tabIndex=-1;el('p',t(c.open),'scene');
 requestAnimationFrame(()=>{h.focus({preventScroll:true});if(n)stage.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
}
// A list of answers in mixed order; gives back the place in the data
function pick(parent,question,labels,order,chosen){
 el('h2',question,'',parent);const box=el('div','','pick',parent);
 const all=order.map(k=>{const b=btn(labels[k],()=>{all.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));chosen(k)},box,'choice');b.setAttribute('aria-pressed','false');return b});
}
function openCase(n){
 id=n;if(location.protocol==='https:')history.replaceState(null,'',link(i));
 const nav=q('nav');nav.replaceChildren();langs.forEach((l,j)=>{if(i===j)return;const a=el('a',['کوردی','عربي','EN'][j],'',nav);a.href=link(j);a.lang=l});
 guess({first:null,why:null,sure:null,key:null,next:null,order:mixed(3),steps:mixed(3)});
}
function guess(s){
 const c=cases[id];begin(0);
 pick(stage,t('پێش بینینی بەڵگەکان، یەکەم بیرت چییە؟|قبل الأدلة، شنو أول فكرة إلك؟|Before the clues, what is your first guess?'),c.why.map(t),s.order,k=>{s.first=k;go.disabled=false});
 el('p',t('هەڵە نییە. دواتر دەبینیت بیرت گۆڕاوە یان نا.|ماكو غلط هنا. بعدين تشوف إذا تغيّر رأيك.|No wrong answers here. You’ll see later whether you changed your mind.'),'mine');
 const go=btn(t('بەڵگەکان ببینە|شوف الأدلة|See the clues'),()=>clues(s),stage,'primary');go.disabled=true;
}
function clues(s){
 const c=cases[id],n=c.clues.length,word=t('بەڵگە|دليل|Clue');begin(1,t('بەڵگەکان|الأدلة|The clues'));
 el('p',t('هەموو بەڵگەیەک گرنگ نییە. هەندێکیان تەنها ڕای کەسێکن.|مو كل دليل مهم. بعضها مجرد رأي شخص.|Not every clue matters. Some are only an opinion.'),'mine');
 const seen=new Set();
 c.clues.forEach((x,k)=>{const d=el('details');el('summary',word+' '+(k+1)+': '+t(x).split(' · ')[0],'',d);el('p',t(x).split(' · ')[1],'',d);d.ontoggle=()=>{if(d.open){seen.add(k);d.className='seen';go.disabled=seen.size<n;go.textContent=label()}}});
 const label=()=>seen.size<n?num(t('هەموو بەڵگەکان بکەرەوە|افتح كل الأدلة|Open every clue')+': '+seen.size+'/'+n):t('بڕیار بدە|قرّر|Decide');
 const go=btn(label(),()=>decide(s),stage,'primary');go.disabled=true;
}
function decide(s){
 const c=cases[id];begin(2,t('بڕیارەکەت|قرارك|Your decision'));
 const box=el('details');el('summary',t('بەڵگەکان دووبارە ببینە|شوف الأدلة مرة ثانية|See the clues again'),'',box);c.clues.forEach(x=>el('p',t(x).replace(' · ',': '),'',box));
 const ready=()=>{go.disabled=s.why===null||s.key===null||s.sure===null};
 pick(stage,t('ئێستا کام وەڵام بەهێزترە؟|هسة يا جواب أقوى؟|Now, which answer fits best?'),c.why.map(t),s.order,k=>{s.why=k;ready()});
 pick(stage,t('کام بەڵگە زیاترین پشتگیری دەکات؟|يا دليل يدعمه أكثر شي؟|Which clue supports it most?'),c.clues.map(x=>t(x).split(' · ')[0]),[...c.clues.keys()],k=>{s.key=k;ready()});
 el('h2',t('چەند دڵنیایت؟|شكد متأكد؟|How sure are you?'));const row=el('div','','sure'),all=SURE.map((x,k)=>{const b=btn(t(x),()=>{all.forEach(y=>y.setAttribute('aria-pressed',String(y===b)));s.sure=k;ready()},row);b.setAttribute('aria-pressed','false');return b});
 const go=btn(t('هەنگاوی کۆتایی|الخطوة الأخيرة|Last step'),()=>check(s),stage,'primary');go.disabled=true;
}
function check(s){
 const c=cases[id];begin(3,t('دواتر چی بپشکنین؟|شنو نفحص بعد؟|What to check next?'));
 pick(stage,t('کام هەنگاو باشترین وەڵاممان دەداتێ؟|يا خطوة تجاوبنا أحسن؟|Which step would tell us most?'),c.next.map(t),s.steps,k=>{s.next=k;go.disabled=false});
 const go=btn(t('ئەنجام ببینە|شوف النتيجة|See the result'),()=>result(s),stage,'primary');go.disabled=true;
}
function result(s){
 const c=cases[id],ok=[s.why===0,s.key===c.key||s.key===c.also,s.next===0],points=ok.filter(Boolean).length;
 const old=done.get(id);if(!old)done.set(id,{points,sure:s.sure,right:ok[0]});else old.points=Math.max(old.points,points);
 begin(3,t('ئەنجام|النتيجة|Case result')+': '+points+'/3');
 const ul=el('ul','','marks'),line=(good,name,right)=>{const li=el('li','',good?'':'bad',ul);el('b',(good?'✓ ':'✗ ')+name,'',li);el('span',right,'',li)};
 line(ok[0],t('باشترین وەڵام|أقوى جواب|Best answer'),t(c.why[0]));
 line(ok[1],t('بەهێزترین بەڵگە|أقوى دليل|Strongest clue'),t(c.clues[ok[1]?s.key:c.key]).replace(' · ',': '));
 line(ok[2],t('باشترین هەنگاوی دواتر|أحسن خطوة بعدها|Best next step'),t(c.next[0]));
 const moved=s.first!==s.why;
 el('p',ok[0]?(moved?t('بەڵگەکان بیرتیان گۆڕی، و بەرەو وەڵامی باشتر. ئەمە لێهاتوویی لێکۆڵەرە.|الأدلة غيّرت رأيك للأحسن. هاي مهارة المحقّق.|The clues changed your mind, and for the better. That is the detective’s skill.'):t('یەکەم بیرت ڕاست بوو، و بەڵگەکانیش پشتگیرییان کرد.|أول فكرة إلك جانت صحيحة، والأدلة دعمتها.|Your first guess was right, and the clues backed it up.')):(moved?t('بیرت گۆڕی، بەڵام بەڵگەکان بەرەو وەڵامێکی تر دەچن.|غيّرت رأيك، بس الأدلة تأشّر لجواب ثاني.|You changed your mind, but the clues point to another answer.'):t('لەسەر یەکەم بیرت مایتەوە. ئەمە ئاساییە: یەکەم بیر بەهێزە.|بقيت على أول فكرة. هذا طبيعي: أول فكرة قوية.|You stayed with your first guess. That is normal: first ideas are sticky.')),'reply');
 const [name,text]=t(c.end).split(' · '),d=el('div','','think');el('b',name,'',d);el('p',text,'',d);
 el('p',rank(),'mine');
 // How well "very sure" matches being right, once there is enough to say
 const sure=[...done.values()].filter(x=>x.sure===2),right=sure.filter(x=>x.right).length;
 if(sure.length>=3)el('p',t('کاتێک وتت «زۆر دڵنیام»، لە {n} جار {r} جار ڕاست بوویت.|من كلت «كلّش متأكد»، من {n} مرات جنت صح {r}.|When you said “very sure”, you were right {r} of {n} times.').replace('{n}',num(sure.length)).replace('{r}',num(right))+' '+(right===sure.length?t('دڵنیاییت لەگەڵ بەڵگەکان دەگونجێت.|ثقتك تناسب الأدلة.|Your confidence matches the evidence.'):t('هەوڵ بدە پێش «زۆر دڵنیام» بپرسیت: چی دەتوانێت بیرم بگۆڕێت؟|قبل «كلّش متأكد» اسأل: شنو ممكن يغيّر رأيي؟|Before “very sure”, try asking: what could change my mind?')),'mine');
 const next=[...cases.keys()].map(k=>(id+1+k)%cases.length).find(k=>!done.has(k)),row=el('div','','row');
 btn(t('دووبارە|أعد المحاولة|Retry'),()=>openCase(id),row);btn(t('کەیسی دواتر|القضية التالية|Next case'),()=>openCase(next??(id+1)%cases.length),row,'primary');
 const share=el('details');el('summary',t('لینکی کەیس بەبێ وەڵام|رابط القضية بدون أجوبة|Case link without answers'),'',share);const a=el('a',new URL(link(i),location.href).href,'',share);a.href=link(i);a.style.overflowWrap='anywhere';
}
openCase(id);
})();
