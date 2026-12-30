// "Ask Agaii": you write in your own words, it answers with a small plan (do now, understand, step by step, get help).
// Everything happens on the phone. Nothing typed is sent, saved or counted. Danger words always come first (safety-words.js).
// Words and plans: scripts/build-find.mjs -> data/find.js     Test: node tests/find.mjs
(()=>{
'use strict';
const fold=s=>String(s).normalize('NFKC').toLowerCase().replace(/['’‘`´]/g,'').replace(/[\u064b-\u065fـ\u200b-\u200f]/g,'').replace(/[أإآٱ]/g,'ا').replace(/[يىێې]/g,'ی').replace(/ك/g,'ک').replace(/[ەةہھ]/g,'ه').replace(/ۆ/g,'و').replace(/ڕ/g,'ر').replace(/ڵ/g,'ل').replace(/گ/g,'ک').replace(/[^\p{L}\p{N}]+/gu,' ').replace(/([^\d])\1{2,}/gu,'$1').trim();
const near=(a,b)=>{ // one wrong, missing, extra or swapped letter
 if(a===b)return true;const d=a.length-b.length;if(Math.abs(d)>1)return false;let k=0;while(k<a.length&&a[k]===b[k])k++;
 return d===0?a.slice(k+1)===b.slice(k+1)||(a[k]===b[k+1]&&a[k+1]===b[k]&&a.slice(k+2)===b.slice(k+2)):d>0?a.slice(k+1)===b.slice(k):a.slice(k)===b.slice(k+1)};
let needs;
function index(){needs??=window.FIND.need.map(x=>({id:x[0],name:x[1],plan:x[3],u:x[4],words:[...x[2].split(','),...x[1].split('|')].map(fold).filter(Boolean).sort((a,b)=>b.length-a.length)}));return needs}
function find(value){
 const q=fold(value),all=index();if(q.length<2)return {needs:[],rows:[]};
 const tok=q.split(' '),bare=tok.map(w=>w.replace(/^(وال|بال|لل|ال)(?=..)/,'')),text=[' '+q,' '+bare.join(' ')];
 const hit=w=>w.length<=3?[...tok,...bare].some(x=>x===w||(x.length===w.length+1&&x.startsWith(w)&&/[میته]/.test(x.at(-1)))):text.some(x=>x.includes(' '+w));
 let out=all.map(n=>{const got=[];for(const w of n.words)if(!got.some(g=>g.includes(w))&&hit(w))got.push(w);return {n,s:got.reduce((a,w)=>a+w.length*(w.includes(' ')?1.6:1),0)}}).filter(x=>x.s);
 if(!out.length)out=all.map(n=>({n,s:Math.max(0,...n.words.filter(w=>w.length>4&&!w.includes(' ')).map(w=>bare.some(x=>near(x,w)||(x.length>w.length&&near(x.slice(0,w.length),w)))?w.length*.6:0))})).filter(x=>x.s);
 out.sort((a,b)=>b.s-a.s);
 const long=bare.filter(w=>w.length>2),rows=long.length?window.FIND.rows.map(r=>{const a=fold(r[2]).split(' '),b=fold(r[3]).split(' ');let s=0;for(const w of long)s+=a.some(x=>x===w)?3:a.some(x=>x.startsWith(w)||(x.length>3&&w.startsWith(x)))?2:b.some(x=>x.startsWith(w)||(x.length>3&&w.startsWith(x)))?1:0;return {r,s:s/long.length}}).filter(x=>x.s>=1).sort((a,b)=>b.s-a.s).map(x=>x.r):[];
 return {needs:out.map(x=>x.n),rows,score:out[0]?.s||0}}
window.agaiiFind=find;
if(typeof document==='undefined')return;
const L=['ckb','ar','en'],I=()=>Math.max(0,L.indexOf(document.documentElement.lang)),t=s=>s.split('|')[I()]??s;
const el=(p,g,x,c)=>{const e=document.createElement(g);if(x!=null)e.textContent=x;if(c)e.className=c;p.append(e);return e};
const url=(kind,to)=>{const l=L[I()];if(kind==='a')return l+'-'+to+'.html';const [id,forr]=to.split('@'),[pg,h]=id.split('#');if(pg==='media')return ['media','ar-media','en-media'][I()]+'.html';return pg+'.html?lang='+l+(forr?'&for='+forr:'')+(h?'#'+h:'')};
const STEP={n:'ئێستا بیکە|سوّيها هسه|Do this now',r:'تێیبگە|افهمها|Understand it',c:'هەنگاو بە هەنگاو|خطوة خطوة|Step by step',h:'یارمەتی وەربگرە|اطلب مساعدة|Get help'};
const TRY=['خەوم نایەت|ما يجيني نوم|I can’t sleep','مێشکم ناوەستێت|تفكيري ما يوگف|My mind won’t stop','دڵم تەنگە|ضايج|I feel low','زوو تووڕە دەبم|اعصب بسرعة|I get angry quickly','چۆن بە خێزانەکەم بڵێم؟|شلون احچي لأهلي؟|How do I tell my family?','ئایا دەرمان ئالوودەم دەکات؟|الدوا يسوي إدمان؟|Is medicine addictive?'];
const CALL=[['122','کوردستان|كوردستان|Kurdistan'],['911','باقی عێراق|باقي العراق|Rest of Iraq']],SAFE=[['119','پاراستنی خێزان|حماية الأسرة|Family protection'],['104','پۆلیس|الشرطة|Police']];
const digits=x=>I()===2?x:x.replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
let d,input,out;
function calls(p,list){const r=el(p,'div',null,'calls55');for(const [n,s] of list){const a=el(r,'a');a.href='tel:'+n;el(a,'b',digits(n));el(a,'span',t(s))}}
function chips(p,list){const r=el(p,'div',null,'chips55');for(const [label,go] of list){const b=el(r,'button',label);b.type='button';b.onclick=go}}
function plan(n){
 out.replaceChildren();
 if(n.u===2){const s=el(out,'section',null,'red55');el(s,'h2',t(n.name));el(s,'p',t('یەکەم پەیوەندی بکە، پاشان هەنگاوەکان.|أول شي اتصل، وبعدين الخطوات.|Call first, then follow the steps.'));calls(s,CALL);const a=el(s,'a',t('فریاگوزاریی سەرەتایی|الإسعافات الأولية|First aid steps'),'go55');a.href=url('p','firstaid');return}
 const h=el(out,'h2',t(n.name));h.tabIndex=-1;
 el(out,'p',t('ئەمە پێشنیارە، نەک دەستنیشانکردن.|هذا اقتراح، مو تشخيص.|A suggestion, not a diagnosis.'),'mute55');
 if(n.u===1){const s=el(out,'section',null,'red55');el(s,'p',t('ئەمە پێویستی بە پزیشکە، دوای مەخە. ئەگەر کەسێک لە مەترسیدایە، ئێستا پەیوەندی بکە.|هذا يحتاج طبيب، لا تأجله. إذا أحد بخطر، اتصل هسه.|This needs a doctor, so don’t delay. If anyone is in danger, call now.'));calls(s,CALL)}
 const o=el(out,'ol',null,'plan55');for(const [k,kind,to,title] of n.plan){const a=el(el(o,'li'),'a',null,'k-'+k);a.href=url(kind,to);el(a,'small',t(STEP[k]));el(a,'b',t(title))}
}
function draw(){
 const v=input.value.trim(),bad=v&&window.agaiiDanger?.(v);out.replaceChildren();
 if(!v){el(out,'p',t('نموونە:|أمثلة:|For example:'),'mute55');chips(out,TRY.map(x=>[t(x),()=>{input.value=t(x);draw()}]));return}
 const f=find(v),aid=f.needs[0]?.u===2;
 if(bad&&!aid){const s=el(out,'section',null,'red55');el(s,'h2',bad==='danger'?t('سوپاس کە نووسیت. تکایە بەتەنها مەمێنەوە.|زين إنك كتبت. رجاءً لا تبقى وحدك.|I’m glad you wrote this. Please don’t stay alone.'):t('ئەوەی ڕوودەدات هەڵەی تۆ نییە.|اللي ديصير مو ذنبك.|What is happening is not your fault.'));
  el(s,'p',bad==='danger'?t('ئێستا پەیوەندی بکە، یان بە کەسێکی نزیک بڵێ لەلات بێت.|اتصل هسه، أو گول لشخص قريب يجي يمك.|Call now, or ask someone close to come and be with you.'):t('ئەگەر ئێستا لە مەترسیدایت، بڕۆ بۆ شوێنێکی سەلامەت و پەیوەندی بکە.|إذا أنت بخطر هسه، روح لمكان آمن واتصل.|If you are in danger now, get to a safe place and call.'));calls(s,bad==='danger'?CALL:[...SAFE,...CALL]);
  const b=el(s,'button',t('نامەیەکی ئامادە بنێرە|دز رسالة جاهزة|Send a ready message'),'go55');b.type='button';b.onclick=()=>{d.close();document.querySelector('.help53')?.click()};return}
 if(!f.needs.length&&!f.rows.length){el(out,'p',t('تێنەگەیشتم. بە وشەیەکی سادەتر بینووسە، یان یەکێک هەڵبژێرە:|ما فهمت. اكتبها بكلمة أبسط، أو اختار:|I didn’t understand that. Try simpler words, or choose:'));chips(out,[...TRY.slice(0,4).map(x=>[t(x),()=>{input.value=t(x);draw()}]),[t('یارمەتیی گونجاو بدۆزەرەوە|دوّر على المساعدة المناسبة|Find the right help'),()=>{location.href=url('p','help')}]]);return}
 const first=f.needs[0];if(first){plan(first);if(first.u===2)return;const more=f.needs.slice(1,4);if(more.length){el(out,'p',t('یان مەبەستت ئەمەیە؟|لو قصدك هذا؟|Or did you mean:'),'mute55');chips(out,more.map(n=>[t(n.name),()=>{plan(n);out.scrollTop=0;out.querySelector('h2')?.focus()}]))}}
 if(first?.u)return;const used=new Set((first?.plan||[]).map(x=>x[2])),rows=f.rows.filter(r=>!used.has(r[1])).slice(0,first?3:7);
 if(rows.length){el(out,'p',first?t('هەروەها|وأيضاً|Also'):t('ئەمانەم دۆزیەوە:|لگيت هذني:|I found these:'),'mute55');const u=el(out,'ul',null,'rows55');for(const r of rows)el(el(u,'li'),'a',t(r[2])).href=url(r[0],r[1])}
}
const load=u=>new Promise((ok,no)=>{const j=document.createElement('script');j.src=u;j.onload=ok;j.onerror=no;document.head.append(j)});
let ready;const need=()=>ready??=Promise.all([window.FIND?0:load('data/find.js'),window.agaiiDanger?0:load('safety-words.js')]).catch(e=>{ready=null;throw e});
window.agaiiAsk=async value=>{
 if(!d){d=el(document.body,'dialog',null,'ask55');const f=el(d,'form');f.method='dialog';input=el(f,'input');input.type='text';input.enterKeyHint='search';input.autocomplete='off';input.maxLength=160;input.dir='auto';const x=el(f,'button','×','x55');x.type='button';x.onclick=()=>d.close();out=el(d,'div',null,'out55');out.setAttribute('aria-live','polite');let w;input.oninput=()=>{clearTimeout(w);w=setTimeout(draw,140)};f.onsubmit=e=>{e.preventDefault();clearTimeout(w);draw();input.blur()};d.onclose=()=>{input.value='';out.replaceChildren()};d.onclick=e=>{if(e.target===d)d.close()};el(d,'p',null,'foot55')}
 const label=t('چی لە دڵتدایە؟ بە وشەی خۆت بینووسە|شنو ببالك؟ اكتب بكلامك|What’s on your mind? Use your own words');d.setAttribute('aria-label',label);input.setAttribute('aria-label',label);input.placeholder=t('بۆ نموونە: خەوم نایەت|مثلاً: ما يجيني نوم|For example: I can’t sleep');d.querySelector('.x55').setAttribute('aria-label',t('داخستن|إغلاق|Close'));d.querySelector('.foot55').textContent=t('🔒 ئەوەی دەینووسیت نانێردرێت و پاشەکەوت ناکرێت.|🔒 اللي تكتبه ما ينرسل وما ينحفظ.|🔒 What you type isn’t sent or saved.');
 input.value=value||'';if(!d.open)d.showModal();input.focus();
 try{await need();draw()}catch{out.replaceChildren();const a=el(out,'a',t('یارمەتیی گونجاو بدۆزەرەوە|دوّر على المساعدة المناسبة|Find the right help'),'go55');a.href='help.html?lang='+L[I()];calls(out,CALL)}
};
need().catch(()=>{});
})();
