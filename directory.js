// Directory page. Entries live in data/directory.js. No stars, no ranking, no paid places: order is alphabetical.
(()=>{
'use strict';
const C=window.Care,{t,add,num}=C,$=id=>document.getElementById(id),NAME='لە کوێ یارمەتی وەربگرم؟|وين ألگى مساعدة؟|Where can I get help?';
const D=window.DIRECTORY.filter(d=>d.show&&!/\[VERIFY/.test(d.name));
const F=[
 ['city','شار|المدينة|City',[['erbil','هەولێر|أربيل|Erbil'],['suli','سلێمانی|السليمانية|Sulaymaniyah'],['duhok','دهۆک|دهوك|Duhok'],['other','هەڵەبجە و کەرکووک|حلبجة وكركوك|Halabja and Kirkuk']],(d,v)=>d.city===v],
 ['sector','جۆری شوێن|نوع المكان|Place',[['public','نەخۆشخانەی گشتی|مستشفى حكومي|Public hospital'],['private','کلینیکی تایبەت|عيادة خاصة|Private clinic'],['university','ڕاوێژی زانکۆ|إرشاد جامعي|University counselling']],(d,v)=>d.sector?d.sector===v:null],
 ['type','پیشە|المهنة|Profession',[['psychiatrist','پزیشکی دەروونی|طبيب نفسي|Psychiatrist'],['psychologist','دەروونناسی کلینیکی|أخصائي نفسي سريري|Clinical psychologist']],(d,v)=>d.type==='hospital'?null:d.type===v],
 ['gender','ژن یان پیاو|طبيبة أو طبيب|Female or male',[['f','ژن|طبيبة|Female'],['m','پیاو|طبيب|Male']],(d,v)=>d.gender?d.gender===v:null],
 ['lang','زمان|اللغة|Language',[['sorani','سۆرانی|سوراني|Sorani'],['badini','بادینی|باديني|Badini'],['ar','عەرەبی|عربي|Arabic'],['en','ئینگلیزی|إنجليزي|English']],(d,v)=>d.langs.length?d.langs.includes(v):null],
 ['more','پێداویستی|احتياجات|Need',[['child','منداڵ و هەرزەکار|أطفال ومراهقين|Child and adolescent'],['addiction','ئالوودەبوون|الإدمان|Addiction support'],['online','ئۆنلاین|أونلاين|Online']],(d,v)=>v==='child'?(d.child||null):d[v]],
 ['fee','نرخ (دینار)|الأجور (دينار)|Fee (IQD)',[['known','نرخ دیاری کراوە|الأجور مذكورة|Fee is listed']],d=>d.fee?true:null]];
const pick={};let all=false;
const plain=d=>d.name.split('|')[C.i]?.replace(/^(پ\. د\.|أ\. د\.|Prof\. Dr\.|د\.|Dr\.)\s*/,'')||d.name;
function card(p,d,miss){
 const c=add(p,'article','','card');c.id=d.id;add(c,'h2',t(d.name));add(c,'p',[t({erbil:'هەولێر|أربيل|Erbil',suli:'سلێمانی|السليمانية|Sulaymaniyah',duhok:'دهۆک|دهوك|Duhok',other:'هەڵەبجە یان کەرکووک|حلبجة أو كركوك|Halabja or Kirkuk'}[d.city]),t(d.org)].filter(Boolean).join(' · '),'lead');
 if(d.role)add(c,'p',t(d.role));if(d.place)add(c,'p','📍 '+t(d.place));if(d.fee)add(c,'p','💵 '+num(d.fee)+' '+t('دینار|دينار|IQD'));if(d.langs.length)add(c,'p','🗣 '+d.langs.map(v=>t(F[4][2].find(x=>x[0]===v)[1])).join('، '));
 const b=add(c,'p',d.verified?'✓ '+t('پشتڕاستکراوە: |تم التأكد: |Last verified: ')+num(d.verified):t('سەرچاوەی گشتی بینرا: |شوهد المصدر العام: |Public source seen: ')+num(d.checked)+t(' · هێشتا بە تەلەفۆن پشتڕاست نەکراوەتەوە| · بعد ما تأكدنا بالتلفون| · not yet confirmed by phone'),'ver53'+(d.verified?' ok':''));
 if(miss)add(c,'p',t('زانیاریی ئەم پاڵاوتنەمان نییە، لە خۆیان بپرسە.|ما عدنا هالمعلومة، اسألهم.|We don’t have this detail. Please ask them.'),'lead');
 const r=add(c,'div','','row');if(d.phone){const a=C.link(r,t('پەیوەندی|اتصال|Call'),'tel:'+d.phone,'b go')}if(d.url){const a=C.link(r,t(d.link||'سەرچاوە|المصدر|Source')+' ↗',d.url);a.target='_blank';a.rel='noopener noreferrer'}
}
function draw(m){
 const p=$('app');p.replaceChildren();add(p,'h1',t(NAME));
 add(p,'p',t('ڕیزکراو بە پیت، نەک بە باشی. نە ئەستێرە، نە ڕیکلام. پێش چوون بە تەلەفۆن پشتڕاستی بکەرەوە.|مرتب حسب الحروف مو الأفضلية. لا نجوم ولا إعلانات. تأكد بالتلفون قبل ما تروح.|In alphabetical order, not by quality. No stars and no adverts. Confirm by phone before you go.'),'lead');
 const f=add(p,'details','','card');f.open=all||Object.values(pick).some(Boolean);f.ontoggle=()=>{all=f.open};add(f,'summary',t('پاڵاوتن|تصفية|Filters'));
 for(const [k,n,o] of F){add(f,'b',t(n)).style.cssText='display:block;margin-top:12px';const g=add(f,'div','','chips52');g.setAttribute('role','group');g.setAttribute('aria-label',t(n));for(const [v,l] of o){const b=add(g,'button',t(l),'',()=>{pick[k]=pick[k]===v?'':v;all=true;draw()});b.setAttribute('aria-pressed',String(pick[k]===v))}}
 const yes=[],unk=[];for(const d of [...D].sort((a,b)=>(a.type==='hospital')-(b.type==='hospital')||plain(a).localeCompare(plain(b),C.lang()))){let r=1;for(const [k,,,fn] of F)if(pick[k]){const x=fn(d,pick[k]);if(x===false){r=0;break}if(x===null||x===undefined)r=2}if(r===1)yes.push(d);else if(r===2)unk.push(d)}
 const s=add(p,'p',num(yes.length)+' '+t('ئەنجام|نتيجة|results'));s.setAttribute('role','status');s.style.fontWeight='700';yes.forEach(d=>card(p,d));
 if(!yes.length)add(p,'p',t('لەم لیستەدا کەسێک نییە کە بە دڵنیاییەوە لەگەڵ هەڵبژاردنەکەت بگونجێت.|ماكو بالدليل واحد أكيد يطابق اختيارك.|Nobody in this list is known to match your choice.'));
 if(unk.length){add(p,'h2',t('لەوانەیە بگونجێن، بەڵام نازانین|ممكن يطابقون، بس ما نعرف|May match, but we don’t know'));unk.forEach(d=>card(p,d,true))}
 const r=add(p,'div','','row');C.link(r,t('یەکەم سەردانم|أول زيارة|My first visit'),C.page('first-visit'),'b go');C.link(r,t('خۆپشکنین بۆ پزیشک|فحص ذاتي للطبيب|Self-check for the doctor'),C.page('check'));C.link(r,t('زیادکردن یان ڕاستکردنەوە|إضافة أو تصحيح|Add or correct an entry'),C.lang()+'-about.html#report');
 C.foot(p,'لیستەکە تەواو نییە. فریاکەوتن: ١٢٢ یان ٩١١.|الدليل مو كامل. الطوارئ: ١٢٢ أو ٩١١.|This list isn’t complete. Emergency: 122 or 911.').firstChild.textContent=t('لیستەکە تەواو نییە. فریاکەوتن: ١٢٢ یان ٩١١.|الدليل مو كامل. الطوارئ: ١٢٢ أو ٩١١.|This list isn’t complete. Emergency: 122 or 911.');
 if(m)C.show()
}
C.start(NAME,()=>{draw(false);const e=document.getElementById(location.hash.slice(1));if(location.hash)e?.scrollIntoView()});
})();
