// The menu of the top bar: language, ask, this page's guide, tools and settings. Loaded only when it is opened.
(()=>{
'use strict';
const L=['ckb','ar','en'],el=(p,g,x,c)=>{const e=document.createElement(g);if(x!=null)e.textContent=x;if(c)e.className=c;p.append(e);return e};
window.agaiiMenu=run=>{
 const i=Math.max(0,L.indexOf(document.documentElement.lang)),t=s=>s.split('|')[i],l=L[i];
 document.getElementById('menu55')?.remove();const d=el(document.body,'dialog',null,'menu55');d.id='menu55';d.setAttribute('aria-label',t('لیست|القائمة|Menu'));
 const top=el(d,'div',null,'top55'),lg=el(top,'div',null,'langs55');lg.setAttribute('role','group');lg.setAttribute('aria-label',t('زمان|اللغة|Language'));
 // The page's own language buttons do the work, so every page keeps its place and its answers
 const own=[...document.querySelectorAll('header a,header button,.locales a,#languages *,nav a,nav button')].filter(e=>!e.closest('dialog'));
 [['کوردی',/^کوردی$/],['العربية',/^(العربية|عربي)$/],['English',/^(English|EN)$/]].forEach(([n,rx],k)=>{const b=el(lg,'button',n);b.type='button';b.lang=L[k];b.setAttribute('aria-pressed',String(k===i));b.onclick=()=>{d.close();if(k===i)return;const o=own.find(e=>rx.test(e.textContent.trim()));if(o)o.click();else{const u=new URL(location.href);u.searchParams.set('lang',L[k]);location.href=u}}});
 const x=el(top,'button','×','x55');x.type='button';x.setAttribute('aria-label',t('داخستن|إغلاق|Close'));x.onclick=()=>d.close();
 const ask=el(d,'button',null,'askbtn55');ask.type='button';ask.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/></svg>';el(ask,'span',t('چی لە دڵتدایە؟ بنووسە…|شنو ببالك؟ اكتب…|What’s on your mind? Type…'));ask.onclick=()=>{d.close();run.ask()};
 const u=el(d,'div',null,'list55'),item=(ic,n,go)=>{const e=el(u,typeof go==='string'?'a':'button');if(typeof go==='string')e.href=go;else{e.type='button';e.onclick=()=>{d.close();go()}}const s=el(e,'i',ic);s.setAttribute('aria-hidden','true');el(e,'span',t(n))};
 item('🏠','سەرەکی|الرئيسية|Home',['./','ar.html','en.html'][i]);
 item('?','چۆن ئەم پەڕەیە بەکاربهێنم؟|شلون أستعمل هالصفحة؟|How to use this page',run.guide);
 item('🌿','ئارامبوونەوە لە ٢ خولەکدا|تهدئة بدقيقتين|Calm down in 2 minutes','now.html?lang='+l);
 const all=document.querySelector('.toolOpen');item('▦','هەموو بەشەکان|كل الأقسام|All sections',all?()=>all.click():'guide.html?lang='+l+'#tools');
 if(window.agaiiRemindCenter)item('🔔','بیرهێنانەوەی ڕۆژانە|تذكير يومي|Daily reminder',()=>window.agaiiRemindCenter.open({lang:l}));
 if(window.agaiiVault)item('🔒','قوفڵ و پاشەکەوت|القفل والنسخ الاحتياطي|Lock and backup',()=>window.agaiiVault.open());
 item('i','دەربارە و تایبەتمەندی|عن الموقع والخصوصية|About and privacy',l+'-about.html');
 d.onclick=e=>{if(e.target===d)d.close()};d.showModal();x.focus()
};
})();
