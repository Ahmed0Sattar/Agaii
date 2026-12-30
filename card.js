// Shows the emergency card written inside the link. Nothing is saved, counted or sent.
(()=>{
'use strict';
const H=window.agaiiHealth,langs=['ckb','ar','en'],nav=[...document.querySelectorAll('nav button')];
let i=/^(ku|ckb)/i.test(navigator.language)?0:/^ar/i.test(navigator.language)?1:2;
function draw(){
 const t=s=>s.split('|')[i],c=H.unpack(location.hash.slice(1)),box=document.getElementById('card');document.documentElement.lang=langs[i];document.documentElement.dir=i===2?'ltr':'rtl';
 nav.forEach((b,k)=>{b.setAttribute('aria-pressed',String(k===i));b.onclick=()=>{i=k;draw()}});
 if(c)H.show(box,c,i);else{box.replaceChildren();box.className='mc';const s=H.el(box,'section');H.three(s,'ئەم کارتە ناخوێنرێتەوە. دووبارە سکانی بکە، یان لە خێزانەکەی بپرسە.|تعذّرت قراءة البطاقة. امسحها مرة أخرى أو اسأل العائلة.|This card can’t be read. Scan it again, or ask the family.',i,'p')}
 const sm=document.querySelectorAll('#sos small');sm[0].textContent=t('کوردستان|كوردستان|Kurdistan Region');sm[1].textContent=t('باقیی عێراق|باقي العراق|Rest of Iraq');
 document.getElementById('fine').textContent=t('ئەم زانیارییە لەناو کۆدەکەدایە. ئاگایی نایبینێت و پاشەکەوتی ناکات.|هذه المعلومات موجودة داخل الرمز نفسه. لا تراها ئاگایی ولا تحفظها.|This information is inside the code itself. Agaii doesn’t see it or keep it.').replace('آگایی','Agaii');
}
addEventListener('hashchange',draw);draw();
})();
