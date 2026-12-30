// Science in short: today's card, all cards, and a closed list of new journal papers for clinicians.
// Cards: news-data.js. Paper titles: news-feed.json, refreshed each morning by scripts/fetch-news.mjs.
(()=>{
'use strict';
const C=window.Care,{t,add,num}=C,$=id=>document.getElementById(id),CARDS=window.AGAII_CARDS;
const TOPICS=[['','هەموو|الكل|All'],['sleep','خەو|النوم|Sleep'],['mood','مەزاج|المزاج|Mood'],['worry','نیگەرانی|القلق|Worry'],['study','خوێندن|الدراسة|Study'],['people','خەڵک|الناس|People'],['medicine','دەرمان|الدواء|Medicine']];
let topic='',papers=null;
const day=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const href=p=>{let [f,h]=p.split('#');f=f.replace(/^ckb-/,C.lang()+'-');if(f==='media.html')f={ckb:'media.html',ar:'ar-media.html',en:'en-media.html'}[C.lang()];return f+(/^(ckb|ar|en)-/.test(f)||f==='media.html'?'':'?lang='+C.lang())+(h?'#'+h:'')};
function body(p,c){
 add(p,'p',t(c.know));
 const a=add(p,'p');add(a,'b',t('تاقی بکەرەوە: |جرّب: |Try it: '));a.append(t(c.act));
 const w=add(p,'p','','note52');add(w,'b',t('ئاگاداربە: |انتبه: |Be careful: '));w.append(t(c.care));
 const r=add(p,'div','','row'),g=add(r,'a',t(c.go),'go');g.href=href(c.tool);
 const s=add(p,'p','','src56');s.append(t('سەرچاوە: |المصدر: |Source: '));const l=add(s,'a',c.src+' ↗');l.href=c.url;l.target='_blank';l.rel='noreferrer';l.dir='ltr'
}
function list(box){
 box.replaceChildren();
 for(const c of CARDS)if(!topic||c.topic===topic){const d=add(box,'details','','card how54');d.name='card56';add(d,'summary',t(c.title));body(d,c)}
}
function research(box){
 box.replaceChildren();
 add(box,'p',t('ناونیشانی توێژینەوەی نوێ بە ئینگلیزی. کۆمپیوتەر هەڵیاندەبژێرێت و کەس لە ئاگایی نەیخوێندوونەتەوە.|عناوين أبحاث جديدة بالإنجليزية. يختارها الكمبيوتر، ومحد بـ Agaii قراها.|Titles of new research papers in English. A computer picks them; nobody at Agaii has read them.'));
 if(!papers){add(box,'p',t('لیستەکە نەکرایەوە. ئینتەرنێت بپشکنە.|ما انفتحت القائمة. تأكد من الإنترنت.|The list didn’t open. Check your connection.'));return}
 const u=add(box,'ul','','papers56');u.dir='ltr';u.lang='en';
 for(const x of papers){const i=add(u,'li'),a=add(i,'a',x.title);a.href=x.url;a.target='_blank';a.rel='noreferrer';add(i,'small',x.journal+' · '+x.date)}
}
function render(){
 const app=$('app');app.replaceChildren();
 add(app,'h1',t('زانست بە کورتی|العلم باختصار|Science in short'));
 add(app,'p',t('شتێکی بەسوود لە یەک خولەکدا، لەگەڵ سەرچاوەکەی.|شي مفيد بدقيقة، ويا مصدره.|Something useful in one minute, with its source.'));
 const c=CARDS[day()%CARDS.length],s=add(app,'section','','card');add(s,'small',t('کارتی ئەمڕۆ|بطاقة اليوم|Today’s card'));add(s,'h2',t(c.title));body(s,c);
 add(app,'h2',t('هەموو کارتەکان|كل البطاقات|All cards'));
 const ch=add(app,'div','','chips52'),box=add(app,'div');ch.setAttribute('role','group');ch.setAttribute('aria-label',t('بابەت|الموضوع|Topic'));
 for(const [id,name] of TOPICS){const b=add(ch,'button',t(name));b.type='button';b.setAttribute('aria-pressed',String(id===topic));b.onclick=()=>{topic=id;for(const e of ch.children)e.setAttribute('aria-pressed',String(e===b));list(box)}}
 list(box);
 const d=add(app,'details','','card how54');d.id='papers';add(d,'summary',t('بۆ پزیشک و خوێندکار: توێژینەوەی نوێ|للأطباء والطلبة: أبحاث جديدة|For clinicians and students: new papers'));
 const r=add(d,'div');d.ontoggle=async()=>{if(!d.open)return;if(!papers)try{const f=await (await fetch('news-feed.json',{cache:'no-cache'})).json();papers=f.items.slice(0,10)}catch{}research(r)};
 add(app,'p',t('ئەمانە زانیاریی گشتین. هێشتا پزیشک پێداچوونەوەی بۆ نەکردوون. لەبەر کارتێک دەرمانەکەت مەگۆڕە.|هذه معلومات عامة، وما راجعها طبيب بعد. لا تغيّر دواءك بسبب بطاقة.|This is general information that no doctor has reviewed yet. Don’t change your medicine because of a card.'),'note52')
}
C.start('زانست بە کورتی|العلم باختصار|Science in short',render);
})();
