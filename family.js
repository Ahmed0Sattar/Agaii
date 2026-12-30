// Kurdish Family Simulator. Scenes are in data/family.js. Choices are kept only while the page is open.
(()=>{
'use strict';
const C=window.Care,F=window.FAMILY,{t,add,num}=C,$=id=>document.getElementById(id),NAME='خێزانی کوردی|العائلة الكردية|Kurdish Family Simulator';
const EFF={calm:'هێمنی دەکاتەوە|يهدّي|Calms it',mixed:'هەردووکی تێدایە|وسط|Mixed',heat:'گەرمتری دەکات|يزيد التوتر|Escalates it'};
let view=0,pick=null;const seen={};
const SAFE='ئەگەر لێدان، هەڕەشە، زۆرەملێ یان کۆنترۆڵ هەیە، ئەمە کێشەی گفتوگۆ نییە. سەلامەتیت پێش ئاشتبوونەوەیە. هێڵی پاراستنی خێزان لە کوردستان ١١٩، پۆلیس ١٠٤.|إذا أكو ضرب، تهديد، إجبار أو سيطرة، هذا مو سوء تفاهم. سلامتك قبل الصلح. خط حماية الأسرة بكوردستان ١١٩، الشرطة ١٠٤.|If there is hitting, threats, force or control, this isn’t a communication problem. Your safety comes before making peace. Family protection line in Kurdistan 119, police 104.';
function draw(m){
 const p=$('app'),x=F.find(f=>f.id===location.hash.slice(1));p.replaceChildren();document.title=t(x?x.n:NAME)+' · Agaii';
 if(!x){
  add(p,'h1',t(NAME));add(p,'p',t('حەوت ڕووداوی ناسراو. هەر یەکەیان لە چاوی دوو کەسەوە تاقی بکەرەوە.|سبع مواقف نعرفها. جرّب كل واحد من عين شخصين.|Seven familiar scenes. Try each one through two people’s eyes.'),'lead');
  const g=add(p,'div','','opts');F.forEach(f=>{const a=C.link(g,'','#'+f.id,'');add(a,'b',t(f.n)).style.display='block';const n=(seen[f.id]||new Set()).size;add(a,'small',t(f.k)+(n?' · '+num(n)+'/٢'.replace('٢',num(2)):''))});
  C.alert(p,SAFE).removeAttribute('role');
  const r=add(p,'div','','row');C.link(r,t('چیرۆکەکانی تر|مواقف ثانية|More life stories'),C.page('life'));C.link(r,t('چی بڵێم؟|شنو أگول؟|What should I say?'),C.page('say'));C.link(r,t('چۆن بە خێزانەکەم بڵێم؟|شلون أشرح لأهلي؟|Explain it to my family'),C.page('teach'))
 }else{
  const v=x.views[view];const b=C.link(p,(C.i===2?'← ':'→ ')+t(NAME),'#','back52');b.onclick=e=>{e.preventDefault();history.pushState(null,'',location.pathname+location.search);view=0;pick=null;draw(true)};
  add(p,'h1',t(x.n));if(x.safe)C.alert(p,SAFE).removeAttribute('role');
  add(p,'p',t('لە چاوی کێوە؟|من عين منو؟|Through whose eyes?')).style.fontWeight='700';
  const w=add(p,'div','','chips52');x.views.forEach((z,k)=>{const q=add(w,'button',t(z.who),'',()=>{view=k;pick=null;draw()});q.setAttribute('aria-pressed',String(k===view))});
  const s=add(p,'section','','card soft big');add(s,'h2',t(v.who));add(s,'p',t(v.scene));
  add(p,'h2',t('چی دەڵێیت یان چی دەکەیت؟|شتگول أو شتسوي؟|What do you say or do?'));
  const g=add(p,'div','','opts');v.c.forEach((c,k)=>{const q=add(g,'button',t(c[0]),'',()=>{pick=k;draw();const o=$('out');o.tabIndex=-1;o.focus({preventScroll:true});o.scrollIntoView({block:'nearest'})});q.setAttribute('aria-pressed',String(k===pick))});
  if(pick!==null){const c=v.c[pick],o=add(p,'section','','card eff53 '+c[1]);o.id='out';add(o,'b',{calm:'🌿 ',mixed:'↔ ',heat:'🔥 '}[c[1]]+t(EFF[c[1]]));add(o,'p',t(c[2])).style.fontWeight='700';add(o,'p',t(c[3]));add(o,'p',t('وەڵامی «ڕاست» یەکێک نییە. تۆ خێزانەکەت باشتر دەناسیت.|ماكو جواب «صح» واحد. أنت أدرى بعائلتك.|There is no single right answer. You know your family best.'),'lead');
   (seen[x.id]??=new Set()).add(view);const r=add(p,'div','','row');add(r,'button',t('وەڵامێکی تر تاقی بکەرەوە|جرّب جواب ثاني|Try another answer'),'b',()=>{pick=null;draw()});add(r,'button',t('لە چاوی |من عين |As ')+t(x.views[1-view].who),'b go',()=>{view=1-view;pick=null;draw(true)});
   if(seen[x.id].size>1)add(p,'p',t(x.end),'say')}
  const j=F.indexOf(x),r=add(p,'div','','row');if(F[j+1])C.link(r,t('دواتر: |التالي: |Next: ')+t(F[j+1].n),'#'+F[j+1].id)
 }
 C.foot(p,'بۆ ڕاهێنان و تێگەیشتنە. کەسەکان خەیاڵین.|للتدريب والفهم. الشخصيات خيالية.|For practice and understanding. The people are fictional.');
 if(m)C.show()
}
addEventListener('hashchange',()=>{view=0;pick=null;draw(true)});addEventListener('popstate',()=>{view=0;pick=null;draw(true)});
C.start(NAME,()=>draw(false));
})();
