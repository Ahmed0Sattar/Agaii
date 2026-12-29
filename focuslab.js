(()=>{
'use strict';
const langs=['ckb','ar','en'];
const i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
const t=s=>s.split('|')[i], q=s=>document.querySelector(s), stage=q('section');
document.documentElement.lang=langs[i];
document.documentElement.dir=i===2?'ltr':'rtl';
q('#home').href=['./','ar.html','en.html'][i]+'#playroom';
q('h1').textContent=t('تاقیگەی مێشک|مختبر العقل|Mind Lab');
document.title=q('h1').textContent+' · Agaii';
q('footer').textContent=t('تەنها بۆ ڕاهێنانە. ئەنجامەکان پاشەکەوت ناکرێن.|للتمرين فقط. ما نخزّن النتائج.|Practice only. Scores are never saved.');
function add(tag,label,cls='',parent=stage){
 const e=document.createElement(tag);
 e.textContent=label;e.className=cls;parent.append(e);return e;
}
langs.forEach((lang,j)=>{
 if(i===j)return;
 const a=add('a',['کوردی','عربي','EN'][j],'',q('nav'));
 a.lang=lang;a.href='focuslab.html?lang='+lang;
});
function button(label,action,cls='',parent){
 const b=add('button',label,cls,parent);
 b.onclick=action;return b;
}
function title(label){
 stage.replaceChildren();
 const h=add('h2',label);h.tabIndex=-1;h.focus({preventScroll:true});
}
const games=[
 ['⇉','تیری ناوەڕاست|سهم الوسط|Middle arrow','تەنها ئاراستەی تیری ناوەڕاست هەڵبژێرە.|اختار اتجاه السهم اللي بالنص بس.|Ignore the other arrows. Which way does the middle one point?'],
 ['⇅','گۆڕینی یاسا|بدّل القاعدة|Rule switch','هەر جار یاساکە بخوێنەوە. ژمارەکە تاکە یان جووت؟ یان لە پێنج گەورەترە؟|اقرأ القاعدة كل مرة. الرقم فردي لو زوجي؟ أو أكبر من خمسة؟|Read the rule each time. Check odd or even, or compare with five.'],
 ['↻','سووڕاندن|دوّر الشكل|Quarter turn','شێوەی چەپ چارەک خولێک بە ئاراستەی میلی کاتژمێر بسووڕێنە. وەک ئەوەی ڕاست دەبێت؟|دوّر الشكل اليسار ربع دورة ويا عقارب الساعة. يطابق اليمين؟|Turn the left pattern 90° clockwise in your head. Does it match the right?']
];
const menuText=t('یارییەکان|الألعاب|All games');
function menu(){
 title(t('یارییەک هەڵبژێرە · ٨ پرسیار|اختار لعبة · ٨ أسئلة|Choose a game · 8 questions'));
 const deck=add('div','','deck');
 games.forEach(([icon,name,rule],id)=>{
  const b=button('',()=>play(id),'',deck);
  add('span',icon,'',b).ariaHidden='true';add('b',t(name),'',b);add('em',t(rule),'',b);
 });
 const more=add('p','','three');
 ['birds3d','sort3d','twist3d'].forEach((g,k)=>{const a=add('a',t(['باڵندەی ناوەڕاست|طائر الوسط|Middle bird','گۆڕینی یاسا|تبديل القاعدة|Rule switch','سووڕاندنی شێوە|تدوير الشكل|Twist'][k])+' · 3D','',more);a.href='arena.html?lang='+langs[i]+'#'+g});
}
function shuffle(a){
 for(let j=a.length-1;j>0;j--){
  const k=Math.floor(Math.random()*(j+1));
  [a[j],a[k]]=[a[k],a[j]];
 }
 return a;
}
function grid(parent,cells){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 90 90');
 svg.setAttribute('role','img');
 svg.setAttribute('aria-label',Array.from({length:9},(_,n)=>cells.includes(n)?'1':'0').join(' '));
 for(let n=0;n<9;n++){
  const rect=document.createElementNS(svg.namespaceURI,'rect');
  for(const [k,v] of Object.entries({x:30*(n%3)+2,y:30*Math.floor(n/3)+2,width:26,height:26,rx:6,fill:cells.includes(n)?'#12685e':'#d4e3de'}))rect.setAttribute(k,v);
  svg.append(rect);
 }
 parent.append(svg);
}
function play(id){
 const order=shuffle([0,1,2,3,4,5,6,7]);
 let score=0,index=0;
 function round(){
  const n=order[index],answer=n%2;
  title(t(games[id][1])+' · '+(index+1)+'/8');
  const bar=add('progress','');bar.max=8;bar.value=index+1;
  const prompt=add('p',t(games[id][2]));
  const scene=add('div','','scene');
  let options,explain;
  if(id===0){
   const arrows=['←','→'],side=arrows[(answer+Math.floor(n/2))%2].repeat(n<4?2:3);
   scene.textContent=side+arrows[answer]+side;
   options=t('چەپ،ڕاست|يسار،يمين|Left،Right').split('،');
   explain=()=>{scene.textContent=arrows[answer]};
  }else if(id===1){
   const parity=n<4;
   const number=(parity?[[1,3,7,9],[2,4,6,8]]:[[1,2,3,4],[6,7,8,9]])[answer][Math.floor(Math.random()*4)];
   prompt.textContent=parity?t('تاک یان جووت؟|فردي لو زوجي؟|Odd or even?'):t('بەراوردی بکە بە ٥|قارنه بـ ٥|Compare with 5');
   options=parity?t('تاک،جووت|فردي،زوجي|Odd،Even').split('،'):t('کەمتر،زیاتر|أصغر،أكبر|Less،Greater').split('،');
   scene.textContent=number;
   explain=()=>{scene.textContent=parity?number+' = 2 × '+Math.floor(number/2)+(answer?'':' + 1'):number+(answer?' > 5':' < 5')};
  }else{
   const source=shuffle([0,1,2,3,4,5,6,7,8]).slice(0,4);
   const rotated=source.map(k=>3*(k%3)+2-Math.floor(k/3));
   const target=rotated.slice();
   if(answer)target[0]=[0,1,2,3,4,5,6,7,8].find(k=>!rotated.includes(k));
   grid(scene,source);add('span','↻','',scene);grid(scene,target);
   options=t('بەڵێ،نەخێر|إي،لا|Yes،No').split('،');
   explain=()=>{
    scene.replaceChildren();grid(scene,rotated);add('span',answer?'≠':'=','',scene);grid(scene,target);
   };
  }
  const answers=add('div','','answers');
  options.forEach((label,j)=>button(label,()=>{
   answers.remove();explain();
   if(j===answer)score++;
   const msg=add('p',(j===answer?t('ڕاستە|صحيح|Correct'):t('وەڵامی ڕاست|الجواب الصحيح|Correct answer'))+' · '+options[answer],j===answer?'reply':'think');
   msg.tabIndex=-1;msg.focus();
   const next=button(index===7?t('ئەنجام|النتيجة|Results'):t('دواتر|التالي|Next'),()=>++index===8?finish():round(),'primary');
   stage.append(exit);
  },'',answers));
  const exit=button(menuText,menu);
 }
 function finish(){
  title(t(games[id][1])+' · '+score+'/8');
  add('p',t(['پێش وەڵامدانەوە تەنها سەیری ناوەڕاست بکە.|ركّز على النص قبل ما تجاوب.|Fix your gaze on the centre before answering.','سەرەتا یاساکە بڵێ، پاشان ژمارەکە ببینە.|سمّي القاعدة قبل ما تشوف الرقم.|Name the rule before looking at the number.','سەرەتا گۆشەی سەرەوەی چەپ دەبێتە سەرەوەی ڕاست.|الزاوية اليسرى فوق تصير على اليمين فوق.|Start with one corner. Top left moves to top right.'][id]),'reply');
  button(t('دووبارە|العب مرة ثانية|Play again'),()=>play(id),'primary');
  button(menuText,menu);
 }
 round();
}
menu();
})();
