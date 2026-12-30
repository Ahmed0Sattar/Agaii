// One small engine for the topic modules. The words live in data/<module>.js; every card has its own link (#id).
// Nothing typed or chosen here is saved or sent. Reloading or "Clear session" removes it.
(()=>{
'use strict';
const C=window.Care,M=window.MOD,{t,add,num}=C,$=id=>document.getElementById(id);
let group='',stop=null;
const item=()=>M.items.find(x=>x.id===decodeURIComponent(location.hash.slice(1)));
const url=(id,q='')=>'https://ahmed0sattar.github.io/Agaii/'+M.id+'.html?lang='+C.lang()+q+'#'+id;
const say=(p,x)=>{for(const s of t(x).split('\n'))if(s)add(p,'p',s)};
/* ---------- Two-minute exercises ---------- */
const EX={
 breath:['هەناسەی درێژ|نفس طويل|Long breath out',['دابنیشە و شانەکانت شل بکەرەوە.|اقعد ورخي كتافك.|Sit down and let your shoulders drop.','بە لووت هەناسەیەکی ئارام وەربگرە.|خذ نفس هادي من خشمك.|Breathe in gently through your nose.','هێواش بیدەرەوە، درێژتر لە وەرگرتنەکە.|طلعه على مهلك، أطول من الأول.|Let it out slowly, longer than the breath in.','بەردەوام بە. ئەگەر سەرت سووڕا، بە ئاسایی هەناسە بدە.|كمّل. إذا دخت، تنفس عادي.|Keep going. If you feel dizzy, breathe normally.']],
 sense:['گەڕانەوە بۆ ئێستا|ارجع للحظة|Back to now',['پێنج شت بڵێ کە دەیبینیت.|گول خمس أشياء تشوفها.|Name five things you can see.','دەست بدە لە چوار شت.|المس أربع أشياء.|Touch four things.','گوێ لە سێ دەنگ بگرە.|اسمع ثلاث أصوات.|Listen for three sounds.','قاچەکانت لەسەر زەوی هەست پێ بکە.|حس برجليك على الأرض.|Feel your feet on the floor.']],
 body:['شلکردنەوەی لەش|رخي جسمك|Loosen the body',['مستت توند بکە و بیکەرەوە.|شد إيدك وفكها.|Make a fist, then let go.','شانەکانت بەرز بکەرەوە و داینێ.|ارفع كتافك ونزلها.|Lift your shoulders, then drop them.','شەویلگە و نێوچەوانت شل بکەرەوە.|رخي فكك وجبينك.|Relax your jaw and forehead.','پەرداخێک ئاو بخۆرەوە یان دەموچاوت بشۆ.|اشرب كلاص مي أو اغسل وجهك.|Drink some water or wash your face.']],
 write:['بیری سەر کاغەز|الفكرة على ورقة|Thought on paper',['یەک ڕستە بنووسە: ئێستا لە چی دەترسم؟|اكتب جملة: من شنو خايف هسه؟|Write one sentence: what am I afraid of right now?','ئایا ئێستا شتێکی بۆ دەکرێت؟|أكدر أسوي شي هسه؟|Can I do anything about it now?','ئەگەر بەڵێ، یەک هەنگاو بنووسە. ئەگەر نا، بنووسە «سبەی».|إذا إي، اكتب خطوة. إذا لا، اكتب «باچر».|If yes, write one step. If no, write “tomorrow”.','کاغەزەکە دابخە و شتێک بە دەستت بکە.|سد الورقة وسوي شي بإيدك.|Close the paper and do something with your hands.']],
 move:['جووڵەیەکی بچووک|حركة صغيرة|One small movement',['هەستە و پەنجەرە یان دەرگا بکەرەوە.|گوم وافتح الشباك أو الباب.|Stand up and open a window or door.','قۆڵەکانت درێژ بکە.|مد إيديك.|Stretch your arms.','بیست هەنگاو بڕۆ.|امشي عشرين خطوة.|Walk twenty steps.','یەک شتی بچووک ڕێک بخە.|رتب شي صغير.|Tidy one small thing.']]};
function exercise(p,k){const [n,st]=EX[k],c=add(p,'section','','card soft');add(c,'h2',t('ڕاهێنانی ٢ خولەک: |تمرين دقيقتين: |2-minute exercise: ')+t(n));const o=add(c,'ol');const li=st.map(x=>add(o,'li',t(x)));const out=add(c,'p','','lead');out.setAttribute('role','status');const b=add(c,'button',t('پێکەوە بیکەین|خلينا نسويه سوه|Do it with me'),'b go',()=>{stop?.();const a=Date.now();b.hidden=true;const id=setInterval(step,300);function step(){const s=(Date.now()-a)/1000,j=Math.min(3,Math.floor(s/30));li.forEach((x,q)=>{x.style.fontWeight=q===j?'700':'';x.style.opacity=q===j?1:.6});out.textContent=s<120?num(Math.ceil(120-s))+t(' چرکە| ثانية| seconds'):'';if(s>=120)end(t('تەواو. ئێستا هەستت چۆنە؟ ئەگەر نەگۆڕا، ئاساییە.|خلصنا. شلون تحس هسه؟ إذا ما تغير، عادي.|Done. How do you feel now? If nothing changed, that’s fine.'))}function end(x){clearInterval(id);li.forEach(y=>y.removeAttribute('style'));out.textContent=x||'';b.hidden=false;stop=null}stop=()=>end();step()})}
/* ---------- "What will people say?" ---------- */
const TRAP=[['کارەساتسازی|تهويل|Catastrophising','خراپترین ئەنجام وەک ڕاستی دەبینیت.|تشوف أسوأ نتيجة كأنها أكيدة.|You treat the worst result as certain.'],['خوێندنەوەی مێشک|قراءة أفكار الناس|Mind reading','پێت وایە دەزانیت خەڵک چی بیر دەکەنەوە.|تظن تعرف شيفكرون الناس.|You think you know what others think.'],['گشتاندن|تعميم|Overgeneralising','لە یەک ڕووداوەوە دەڵێیت «هەمیشە» یان «هیچ کات».|من موقف واحد تگول «دائماً» أو «أبداً».|From one event you say “always” or “never”.']];
function people(p,x){const c=add(p,'section','','card');add(c,'h2',t('خەڵک چی دەڵێن؟|شيگولون الناس؟|What will people say?'));add(c,'p',t(x.s),'say');add(c,'p',t('کام بیرەت بۆ دێت؟ دەستی لێ بدە.|يا فكرة تجيك؟ اضغط عليها.|Which thought comes to you? Tap it.'));const g=add(c,'div','','opts'),o=add(c,'div');o.setAttribute('aria-live','polite');
 x.th.forEach(([th,k])=>{const b=add(g,'button','«'+t(th)+'»','',()=>{[...g.children].forEach(y=>y.setAttribute('aria-pressed',String(y===b)));o.replaceChildren();add(o,'p',t('ئەم بیرە چ جۆرە داوێکە؟|هالفكرة يا نوع فخ؟|What kind of trap is this thought?')).style.fontWeight='700';const w=add(o,'div','','opts'),r=add(o,'div');TRAP.forEach((q,j)=>{const z=add(w,'button',t(q[0]),'',()=>{[...w.children].forEach(y=>y.setAttribute('aria-pressed',String(y===z)));r.replaceChildren();add(r,'p',(j===k?t('بەڵێ. |إي. |Yes. '):t('نزیکە. زیاتر «|قريب. أكثر شي «|Close. It is more “')+t(TRAP[k][0])+t('»ە. |». |”. '))+t(TRAP[k][1]));calmer(r,x)})})});b.setAttribute('aria-pressed','false')})}
function calmer(p,x){add(p,'p',t('وەڵامێکی هێمنتر هەڵبژێرە:|اختار جواب أهدى:|Choose a calmer answer:')).style.fontWeight='700';const g=add(p,'div','','opts'),r=add(p,'p','','say');r.hidden=true;x.ok.forEach(([a,ok])=>{const b=add(g,'button',t(a),'',()=>{[...g.children].forEach(y=>y.setAttribute('aria-pressed',String(y===b)));r.hidden=false;r.textContent=ok?t('ئەمە ڕاستییەکە دەبینێت، نەک تەنها ترسەکە.|هذا يشوف الواقع، مو بس الخوف.|This sees the facts, not only the fear.'):t('ئەمە هێشتا زۆر توندە بەرامبەر خۆت، یان بەڵێنێکە کە کەس ناتوانێت بیدات. یەکێکی تر تاقی بکەرەوە.|هذا بعده قاسي عليك، أو وعد محد يكدر يضمنه. جرب غيره.|This is still harsh on you, or a promise nobody can make. Try another.')});b.setAttribute('aria-pressed','false')});const l=add(p,'label',t('یان بە وشەی خۆت (پاشەکەوت ناکرێت):|أو بكلماتك (ما ينحفظ):|Or in your own words (not saved):')),a=add(l,'textarea');a.rows=2;a.maxLength=300;a.oninput=()=>{const w=window.agaiiDanger?.(a.value);p.querySelector('.alert')?.remove();if(w)C.alert(p,DANGER)}}
const DANGER='ئەوەی نووسیوتە گرنگە. ئەگەر لە مەترسیدایت یان بیر لە زیانگەیاندن بە خۆت دەکەیتەوە، ئێستا بە کەسێک بڵێ و پەیوەندی بکە.|اللي كتبته مهم. إذا أنت بخطر أو تفكر تأذي نفسك، گول لأحد هسه واتصل.|What you wrote matters. If you are in danger or thinking of hurting yourself, tell someone now and call.';
/* ---------- Sharing: only the public card's address ---------- */
function share(p,x){const c=add(p,'section','','card'),u=url(x.id),r=add(c,'div','','row');r.style.marginTop='0';const w=C.link(r,t('واتساپ|واتساب|WhatsApp'),'https://wa.me/?text='+encodeURIComponent(t(x.n)+'\n'+u));w.target='_blank';w.rel='noopener noreferrer';const cp=add(r,'button',t('کۆپی بەستەر|نسخ الرابط|Copy link'),'b',()=>{const ok=()=>{cp.textContent=t('✓ کۆپی کرا|✓ انتسخ|✓ Copied')};navigator.clipboard?.writeText(u).then(ok).catch(()=>prompt('',u))});const q=add(c,'div','','qr52');add(r,'button',t('کۆدی QR|رمز QR|QR code'),'b',()=>{if(q.childElementCount){q.replaceChildren();return}const s=window.agaiiQR.svg(url(x.id,'&from=card'));s.setAttribute('role','img');s.setAttribute('aria-label',t('کۆدی QR ی ئەم پەڕەیە|رمز QR لهاي الصفحة|QR code for this page'));q.append(s);add(q,'button',t('چاپکردن|طباعة|Print'),'b',()=>print())});add(c,'p',t('تەنها ئەم کارتە گشتییە هاوبەش دەکرێت، نەک وەڵامەکانت.|بس هالبطاقة العامة تنشارك، مو أجوبتك.|Only this public card is shared, never your answers.'),'lead').style.margin='10px 0 0'}
/* ---------- Blocks ---------- */
const KIND={
 p:(p,h,x)=>{const c=add(p,'section','','card');if(h)add(c,'h2',t(h));say(c,x)},
 soft:(p,h,x)=>{const c=add(p,'section','','card soft');if(h)add(c,'h2',t(h));say(c,x)},
 ul:(p,h,x)=>{const c=add(p,'section','','card');if(h)add(c,'h2',t(h));const u=add(c,'ul');x.forEach(y=>add(u,'li',t(y)))},
 step:(p,x)=>{const c=add(p,'section','','card soft');add(c,'h2',t('یەک هەنگاوی بچووک بۆ ئەمڕۆ|خطوة صغيرة لليوم|One small step for today'));say(c,x)},
 doc:(p,x)=>{const c=add(p,'section','','card doc52');add(c,'h2',t('کەی لەگەڵ پسپۆڕ قسە بکەم؟|شوكت أحچي ويا مختص؟|When should I talk to a professional?'));say(c,x);const r=add(c,'div','','row');C.link(r,t('پسپۆڕ بدۆزەرەوە|دوّر مختص|Find a specialist'),C.page('directory'));C.link(r,t('یەکەم سەردان|أول زيارة|First visit'),C.page('first-visit'))},
 ex:(p,k)=>exercise(p,k),
 people:(p,x)=>people(p,x),
 two:(p,no,yes)=>{const w=add(p,'div','','two52'),a=add(w,'section','','card'),b=add(w,'section','','card soft');add(a,'h2','✕ '+t('ئەمە ئازار دەدات|هذا يوجع|This hurts'));add(b,'h2','✓ '+t('ئەمە یارمەتی دەدات|هذا يساعد|This helps'));const u=add(a,'ul'),v=add(b,'ul');no.forEach(x=>add(u,'li',t(x)));yes.forEach(x=>add(v,'li',t(x)))},
 clin:(p,x)=>{const c=add(p,'section','','card clin52');add(c,'h2','🩺 '+t('لە ڕوانگەی پزیشکی|من الجانب الطبي|Clinical perspective'));say(c,x)},
 faith:(p,x)=>{const c=add(p,'section','','card faith52');add(c,'h2',t('لە ڕوانگەی ئایینی|من الجانب الديني|Religious perspective'));if(M.draft)add(c,'p',t('ڕەشنووس: هێشتا زانای ئایینی پێداچوونەوەی بۆ نەکردووە.|مسودة: بعد ما راجعها عالم دين.|Draft: not yet reviewed by a religious scholar.'),'draft52');say(c,x)},
 warn:(p,x)=>{const a=C.alert(p,x);a.removeAttribute('role')},
 check:(p,h,x)=>{const c=add(p,'section','','card');add(c,'h2',t(h));x.forEach(y=>C.tick(c,y,false,()=>{}));const r=add(c,'div','','row'),b=add(r,'button',t('کۆپی|نسخ|Copy'),'b',()=>navigator.clipboard?.writeText(t(h)+'\n'+x.map(y=>'☐ '+t(y)).join('\n')).then(()=>{b.textContent=t('✓ کۆپی کرا|✓ انتسخ|✓ Copied')}).catch(()=>{}));add(r,'button',t('چاپکردن|طباعة|Print'),'b',()=>print());add(c,'p',t('ئەم نیشانانە پاشەکەوت ناکرێن.|هالعلامات ما تنحفظ.|These ticks are not saved.'),'lead')},
 link:(p,l,h)=>{const r=add(p,'div','','row');C.link(r,t(l),h.replace('?','?lang='+C.lang()+'&').replace(/html($|#)/,'html?lang='+C.lang()+'$1'),'b go')},
 audio:(p,x)=>{const c=add(p,'section','','card soft');add(c,'p','🎧 '+t(x.d)+' · '+t(x.src?x.kb:'دەنگەکە هێشتا تۆمار نەکراوە|الصوت بعده ما مسجّل|The voice is not recorded yet'));if(x.src){const a=add(c,'audio');a.controls=true;a.preload='none';a.src=x.src}const d=add(c,'details');d.open=!x.src;add(d,'summary',t('دەقی تەواو|النص الكامل|Full transcript'));say(d,x.x)}
};
const ORDER=()=>M.items.filter(x=>!group||[x.g].flat().includes(group));
function draw(moved){
 stop?.();stop=null;const p=$('app'),x=item();p.replaceChildren();document.title=t(x?x.n:M.title)+' · Agaii';
 if(x){
  const b=C.link(p,(C.i===2?'← ':'→ ')+t(M.title),'#','back52');b.onclick=e=>{e.preventDefault();history.pushState(null,'',location.pathname+location.search);draw(true)};
  add(p,'h1',t(x.n));if(x.s)add(p,'p',t(x.s),'lead');if(M.badge)badge(p);
  x.b.forEach(([k,...a])=>KIND[k](p,...a));
  if(M.note)add(p,'p',t(M.note),'note52');share(p,x);
  const l=M.items,j=l.indexOf(x),r=add(p,'div','','row');if(j<l.length-1)C.link(r,t('دواتر: |التالي: |Next: ')+t(l[j+1].n),'#'+l[j+1].id)
 }else{
  add(p,'h1',t(M.title));add(p,'p',t(M.lead),'lead');if(M.badge)badge(p);if(M.draft)add(p,'p','⏳ '+t(M.draftNote),'draft52');
  if(M.groups){const f=add(p,'div','','chips52');f.setAttribute('role','group');f.setAttribute('aria-label',t('پاڵاوتن|تصفية|Filter'));for(const [id,n] of [['','هەموو|الكل|All'],...M.groups]){const c=add(f,'button',t(n),'',()=>{group=id;draw()});c.setAttribute('aria-pressed',String(group===id))}}
  const g=add(p,'div','','opts');for(const y of ORDER()){const a=C.link(g,'','#'+y.id,'');add(a,'b',t(y.n));if(y.s)add(a,'small',t(y.s))}
  (M.after||[]).forEach(([k,...a])=>KIND[k](p,...a))
 }
 const f=C.foot(p,M.foot||'بۆ تێگەیشتنە، نەک دەستنیشانکردن.|للفهم، مو للتشخيص.|For understanding, not a diagnosis.',M.src);
 if(M.reviewed)f.firstChild.textContent=t(M.foot||'بۆ تێگەیشتنە، نەک دەستنیشانکردن.|للفهم، مو للتشخيص.|For understanding, not a diagnosis.')+' '+t('دوایین پێداچوونەوەی پزیشکی: |آخر مراجعة طبية: |Last clinically reviewed: ')+M.reviewed;
 if(moved)C.show()
}
function badge(p){const b=add(p,'div','','badge52');add(b,'b','✓ '+t(M.badge));add(b,'span',t('دوایین پێداچوونەوەی پزیشکی: |آخر مراجعة طبية: |Last clinically reviewed: ')+(M.reviewed||t('هێشتا نەکراوە|بعد ما صارت|not yet')))}
addEventListener('hashchange',()=>draw(true));addEventListener('popstate',()=>draw(true));
C.start(M.title,()=>draw(false));document.title=t(item()?item().n:M.title)+' · Agaii';
})();
