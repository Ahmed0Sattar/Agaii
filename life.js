(()=>{
'use strict';
const dg=v=>i===2?String(v):String(v).replace(/\d/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]);
const langs=['ckb','ar','en'],params=new URLSearchParams(location.search);
const i=Math.max(0,langs.indexOf(params.get('lang'))),lang=langs[i],t=s=>s.split('|')[i];
const $=id=>document.getElementById(id),stage=$('stage');
document.documentElement.lang=lang;document.documentElement.dir=i===2?'ltr':'rtl';
$('home').href=['./','ar.html','en.html'][i]+'#playroom';
$('title').textContent=t('ئەگەر تۆ بوویتایە؟|لو كنت مكاني؟|What would you do?');
document.title=$('title').textContent+' · Agaii';
function node(tag,text,cls=''){const n=document.createElement(tag);n.textContent=text;n.className=cls;return n}
function btn(text,fn,cls){const b=node('button',text,cls);b.onclick=fn;return b}
const d=new Date(),daily=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)%(lifeStories.length-1),heavy=lifeStories.length-1;
const id=Number(params.get('story'))-1;
let story=Number.isInteger(id)&&lifeStories[id]?id:daily,first=null,second=null,order=[0,1];
const deal=()=>{order=Math.random()<.5?[0,1]:[1,0]};deal();
const tried=lifeStories.map(()=>new Set());
function url(l){const u=new URL('life.html',location.href);u.searchParams.set('lang',l);u.searchParams.set('story',story+1);return u.href}
function start(n){story=n;first=second=null;deal();render()}
function render(focus=true){
 stage.replaceChildren();$('languages').replaceChildren();$('status').textContent='';
 langs.forEach((l,j)=>{if(j!==i){const a=node('a',['کوردی','عربي','EN'][j]);a.href=url(l);$('languages').append(a)}});
 const s=lifeStories[story].map(t),row=node('div','','row'),pick=node('select','');
 pick.setAttribute('aria-label',t('چیرۆک|قصة|Story'));
 lifeStories.forEach((r,j)=>{const o=node('option',dg(j+1)+'. '+t(r[0])+(j===daily?t(' · ئەمڕۆ| · اليوم| · Today'):''));o.selected=j===story;pick.append(o)});
 pick.onchange=()=>start(pick.selectedIndex);
 row.append(pick,node('span',t('کۆتایی|نهايات|Endings')+' '+dg(tried[story].size)+' / '+dg(4)));stage.append(row);
 const finished=second!==null,base=2+6*first;
 const heading=node('h2',finished?t('چی ڕوویدا؟|شنو صار؟|What happened?'):first===null?t('١. چی دەڵێیت؟|١. شتگول؟|1. What do you say?'):t('٢. ئێستا چی؟|٢. وهسه؟|2. What now?'));
 heading.tabIndex=-1;stage.append(heading,node('p',s[1],'scene'));
 if(story===heavy){const a=node('a',t('بۆ تۆیە یان بۆ کەسێکی نزیکت؟ یارمەتیی خێرا|إلك أو لشخص قريب منك؟ مساعدة عاجلة|Is this about you or someone close? Urgent help'),'urgent');a.href='now.html?lang='+lang;stage.append(a)}
 const mine=t('تۆ · |أنت · |You · ');
 if(first!==null)stage.append(node('p',mine+s[base],'mine'),node('p',s[base+1],'reply'));
 if(!finished){
  for(const k of order){
   const b=btn(s[first===null?2+6*k:base+2+2*k],()=>{
    if(first===null)first=k;
    else{second=k;tried[story].add(2*first+second)}
    deal();render()
   },'choice');
   b.prepend(node('b',i===2?'AB'[order.indexOf(k)]:'١٢'[order.indexOf(k)]));stage.append(b)
  }
 }else{
  stage.append(node('p',mine+s[base+2+2*second],'mine'),node('p',s[base+3+2*second],'reply'),node('p',s[14],'think'));
  const eyes=node('details','','eyes');eyes.append(node('summary',t('لە چاوی ئەوەوە ببینە|شوفها بعيونه|See it through their eyes')),node('p',s[15]));stage.append(eyes);
  if(tried[story].size>1){
   const compare=node('details','');compare.append(node('summary',t('بەراوردی کۆتاییەکان|قارن النهايات|Compare your endings')));
   for(const path of tried[story]){
    const a=2+6*Math.floor(path/2),b=a+2+2*(path%2);
    compare.append(node('p',s[a]+' · '+s[b],'mine'),node('b',s[b+1]))
   }
   stage.append(compare)
  }
 }
 const actions=node('div','','row');
 if(first!==null)actions.append(btn(t('لە سەرەتاوە|من البداية|Restart'),()=>start(story)));
 if(finished)actions.append(btn(t('وەڵامێکی تر|رد آخر|Try another reply'),()=>{second=null;render()}));
 actions.append(btn(t('چیرۆکی دواتر|القصة التالية|Next story'),()=>start((story+1)%lifeStories.length),finished?'primary':''));
 stage.append(actions);
 if(focus){heading.focus({preventScroll:true});stage.scrollIntoView({block:'start'})}
}
$('share').textContent=t('چیرۆکەکە بنێرە بێ وەڵامەکانت|شارك القصة بدون إجاباتك|Share story without answers');
$('share').onclick=async()=>{
 const link=url(lang);
 try{
  if(navigator.share)await navigator.share({title:document.title,url:link});
  else{await navigator.clipboard.writeText(link);$('status').textContent=t('بەستەر کۆپی کرا|تم نسخ الرابط|Link copied')}
 }catch(e){if(e.name!=='AbortError')$('status').textContent=link}
};
render(false)
})();
