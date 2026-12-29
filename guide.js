// The aim of Agaii and how to use every part of it. Words: data/guide.js
(()=>{
'use strict';
const C=window.Care,G=window.GUIDE,{t,add,num}=C,$=id=>document.getElementById(id),NAME='ئامانج و ڕێنمایی ئاگایی|هدف ئاگایی ودليل الاستعمال|The aim of Agaii and how to use it';
const steps=(p,a)=>{const o=add(p,'ol');a.forEach(x=>add(o,'li',t(x)));return o};
function tool(p,k){const x=G.t[k],d=add(p,'details','','card how54');d.id=k;const s=add(d,'summary');add(s,'b',t(x[1]));add(s,'small',t(x[2]));steps(d,x[3]);if(x[4])add(d,'p',t(x[4]),'note52');const r=add(d,'div','','row');C.link(r,t('بیکەرەوە|افتحه|Open'),C.page(k),'b go')}
function draw(){
 const p=$('app');p.replaceChildren();add(p,'h1',t(NAME));
 const a=add(p,'section','','card soft');a.id='aim';add(a,'h2',t('ئامانجی ئاگایی|هدف ئاگایی|Our aim'));add(a,'p',t(G.aim)).style.fontSize='1.12rem';
 const g=add(a,'ul');for(const [n,x] of G.goals){const l=add(g,'li');add(l,'b',t(n)+': ');l.append(t(x))}
 C.alert(p,G.not).removeAttribute('role');
 const j=add(p,'nav','','chips54');j.setAttribute('aria-label',t('ناوەڕۆک|المحتوى|Contents'));for(const [id,n] of [['begin','چۆن دەست پێ بکەم؟|شلون أبدي؟|How to begin'],['who','بەپێی تۆ|حسب وضعك|For you'],['tools','ڕێنمایی هەموو بەشەکان|دليل كل الأقسام|Guide to every part'],['safe','سەلامەتی|السلامة|Safety'],['tips','دوگمەکان|الأزرار|Buttons and settings']]){const l=C.link(j,t(n),'#'+id,'');l.onclick=e=>{e.preventDefault();history.replaceState(null,'','#'+id);go()}}
 add(p,'h2',t('چۆن دەست پێ بکەم؟|شلون أبدي؟|How do I begin?')).id='begin';const b=add(p,'ol','','card begin54');for(const [n,x] of G.start){const l=add(b,'li');add(l,'b',t(n));add(l,'p',t(x))}
 add(p,'h2',t('بەپێی تۆ|حسب وضعك|Which one is you?')).id='who';for(const [n,l] of G.who){const c=add(p,'section','','card');add(c,'h3',t(n));const r=add(c,'div','','row');l.forEach((k,i)=>C.link(r,num(i+1)+'. '+t(G.t[k][1]),C.page(k)))}
 add(p,'h2',t('ڕێنمایی هەموو بەشەکان|دليل كل الأقسام|A guide to every part')).id='tools';add(p,'p',t('ناوێک بکەرەوە تا ببینیت بۆ چییە و چۆن بەکاری بهێنیت.|افتح أي اسم حتى تشوف لشنو وشلون تستعمله.|Open a name to see what it is for and how to use it.'),'lead');
 for(const [id,n] of G.groups){add(p,'h3',t(n)).className='grp54';for(const k in G.t)if(G.t[k][0]===id)tool(p,k)}
 const T=add(p,'details','','card how54'),s=add(T,'summary');T.id='topic';add(s,'b',t(G.topic[1]));add(s,'small',t(G.topic[2]));steps(T,G.topic[3]);add(T,'p',t(G.topic[4]),'note52');
 const z=add(p,'section','','card doc52');z.id='safe';add(z,'h2',t('سەلامەتی پێش هەموو شتێک|السلامة قبل كلشي|Safety first'));const u=add(z,'ul');G.safe.forEach(x=>add(u,'li',t(x)));C.calls(z);
 const y=add(p,'section','','card');y.id='tips';add(y,'h2',t('دوگمەکان و ڕێکخستن|الأزرار والإعدادات|Buttons and settings'));const v=add(y,'ul');for(const [n,x] of G.tips){const l=add(v,'li');add(l,'b',t(n)+': ');l.append(t(x))}
 C.foot(p,'بۆ فێربوونە و جێی پزیشک ناگرێتەوە.|للتعلّم وما ياخذ مكان الطبيب.|For learning; it doesn’t replace a doctor.');
 go()
}
function go(){const e=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(!e)return;if(e.matches('details'))e.open=true;e.scrollIntoView()}
addEventListener('hashchange',go);C.start(NAME,draw);
})();
