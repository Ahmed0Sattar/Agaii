// "Guide" button of the safety bar: how to use the page that is open. Loaded only when the button is pressed. Words: data/guide.js
(()=>{
'use strict';
window.agaiiHelp=()=>{
 const G=window.GUIDE,L=['ckb','ar','en'],i=Math.max(0,L.indexOf(document.documentElement.lang)),t=s=>s.split('|')[i],add=(p,g,x,c)=>{const e=document.createElement(g);if(x)e.textContent=x;if(c)e.className=c;p.append(e);return e};
 const page=(location.pathname.split('/').pop()||'').replace(/\.html$/,'').replace(/^(ar|en)-media$/,'media'),x=Object.hasOwn(G.t,page)?G.t[page]:/^(ckb|ar|en)-(?!about)/.test(page)?G.topic:null;
 document.getElementById('agaiiHelp')?.remove();const d=add(document.body,'dialog','','seal51 help54');d.id='agaiiHelp';d.setAttribute('aria-labelledby','help54t');
 add(d,'h2',x?t(x[1]):t('ئامانجی ئاگایی|هدف ئاگایی|The aim of Agaii')).id='help54t';
 if(x){add(d,'p',t(x[2]));add(d,'b',t('چۆن بەکاری بهێنم؟|شلون أستعمله؟|How to use it'));const o=add(d,'ol');x[3].forEach(s=>add(o,'li',t(s)));if(x[4])add(d,'p',t(x[4]),'note54')}
 else{add(d,'p',t(G.aim));add(d,'b',t('چۆن دەست پێ بکەم؟|شلون أبدي؟|How do I begin?'));const o=add(d,'ol');G.start.forEach(s=>add(o,'li',t(s[0])+': '+t(s[1])))}
 const r=add(d,'div','','row'),c=add(r,'button',t('تێگەیشتم|فهمت|Got it'),'go');c.type='button';c.onclick=()=>d.close();add(r,'a',t('ئامانج و ڕێنمایی تەواو|الهدف والدليل الكامل|Aim and full guide')).href='guide.html?lang='+L[i];
 d.addEventListener('click',e=>{if(e.target===d)d.close()});d.showModal();const h=d.querySelector('h2');h.tabIndex=-1;h.style.outline='none';h.focus({preventScroll:true});d.scrollTop=0
};
})();
