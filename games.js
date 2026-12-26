(()=>{
'use strict';
const by=id=>document.getElementById(id);
const list=by('gameList'),room=by('gameRoom');
const items={
 pairs:{title:'جووتەکان',key:'game memory match یاری بیرەوەری',desc:'وێنە هاوشێوەکان بدۆزەوە',color:['#d4f5ed','#00675e'],path:'M4 6h11v15H4z M8 3h11v15h-1 M7 13l2 2 3-4',play:pairs},
 pattern:{title:'شوێنەکان',key:'sequence spatial memory pattern یادەوەری',desc:'ڕیزی ڕووناکییەکان لەیاد بگرە',color:['#eee6ff','#68469f'],path:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z M16 17l1 1 2-2',play:pattern},
 ink:{title:'ڕەنگ و وشە',key:'stroop focus attention color سەرنج سترۆپ',desc:'ڕەنگی نووسین هەڵبژێرە',color:['#ffe7cd','#a05123'],path:'M12 3a9 9 0 1 0 0 18c4 0-2-6 3-6h3c5 0 4-12-6-12Z M7 11h.4m2-4h.4m4 0h.4m2 4h.4',play:ink},
 reflect:{title:'خۆناسین',key:'personality preferences reflection کەسایەتی',desc:'حەز و هەڵبژاردنەکانت بناسە',color:['#ffe2ec','#9d4565'],path:'M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21a8 8 0 0 1 11-7M19 12v8m-4-4h8',play:reflect},
 stories:{title:'تۆ چی دەکەیت؟',key:'scenarios communication empathy cases گفتوگۆ بارودۆخ',desc:'لە چوار چیرۆکدا وەڵامێک تاقی بکەرەوە',color:['#dfeeff','#27659b'],path:'M3 4h14v10H9l-5 4v-4H3z M20 8h1v13l-5-4h-3 M7 9h6',play:stories}
};
const number=n=>String(n).replace(/\d/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]);
const icon=g=>'<span class="gameIcon" style="background:'+g.color[0]+';color:'+g.color[1]+'"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+g.path+'"/></svg></span>';
let timer,stage;
const delay=(f,t)=>{clearTimeout(timer);timer=setTimeout(f,t)};
function shuffle(arr){
 const copy=arr.slice();
 for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
 return copy;
}
function add(parent,label,action,cls='gChoice'){
 const b=document.createElement('button');b.className=cls;b.textContent=label;b.onclick=action;parent.append(b);return b;
}
function area(cls='gActions'){
 const div=document.createElement('div');div.className=cls;stage.append(div);return div;
}
function display(html){
 stage.innerHTML=html;
 stage.focus({preventScroll:true});
 if(stage.getBoundingClientRect().top<70)room.scrollIntoView({block:'start'});
}
function progress(i,n){
 return '<div class="gMeta"><span>'+number(i)+' لە '+number(n)+'</span><progress aria-label="پێشکەوتن" value="'+i+'" max="'+n+'"></progress></div>';
}
function restart(f,label='دووبارەکردنەوە'){
 const a=area();add(a,label,f,'solid');a.insertAdjacentHTML('beforeend','<a href="#games">هەموو یارییەکان</a>');
}
function visit(id){
 clearTimeout(timer);room.replaceChildren();room.hidden=true;list.hidden=false;
 if(!Object.hasOwn(items,id))return id;
 const g=items[id];
 list.hidden=true;room.hidden=false;
 room.innerHTML='<div class="gTop"><div class="gTitle">'+icon(g)+'<h3>'+g.title+'</h3></div><a href="#games">هەموو یارییەکان</a></div><div id="stage" tabindex="-1"></div>';
 stage=by('stage');g.play();return 'games';
}
function pairs(){
 display('<p>دوو کارت بکەرەوە. ئەگەر وێنەکانیان وەک یەک بوون، بە کراوەیی دەمێننەوە. لە چەند هەوڵدا هەموو جووتەکان دەدۆزیتەوە؟</p>');
 const controls=area();
 for(const n of [4,6,8])add(controls,number(n)+' جووت',()=>start(n),n===6?'solid':'soft');
 function start(n){
  const symbols=shuffle(['🍎','🐳','🌻','🦋','🌙','🍇','🎈','🐢','🍋','🎸','🌵','⭐']).slice(0,n);
  let first=null,busy=false,tries=0,found=0;
  display('<p id="pairCount" role="status"></p>');
  const grid=area('gGrid'),count=by('pairCount');
  const update=()=>count.textContent=number(found)+' لە '+number(n)+' جووت · '+number(tries)+' هەوڵ';
  update();
  function hide(b){b.className='tile';b.textContent=number(b.pos);b.setAttribute('aria-label','کارتی '+number(b.pos))}
  shuffle([...symbols,...symbols]).forEach((symbol,i)=>{
   const b=add(grid,'',()=>{
    if(busy||b===first||b.disabled)return;
    b.classList.add('up');b.textContent=symbol;b.setAttribute('aria-label',number(i+1)+' '+symbol);
    if(!first){first=b;return}
    tries++;
    if(first.textContent===symbol){
     for(const card of [first,b]){card.classList.add('found');card.disabled=true}
     first=null;found++;update();
     if(found===n){count.textContent='هەموو جووتەکانت بە '+number(tries)+' هەوڵ دۆزییەوە!';grid.nextElementSibling.remove();restart(()=>start(n));add(stage.lastElementChild,'گۆڕینی ئاست',pairs)}
     else grid.querySelector('button:not(:disabled)').focus({preventScroll:true});
    }else{
     update();busy=true;
     delay(()=>{hide(first);hide(b);busy=false;first=null},950);
    }
   },'tile');
   b.pos=i+1;hide(b);
  });
  add(area(),'دەستپێکردنەوە',()=>{clearTimeout(timer);pairs()},'soft');
 }
}
function pattern(){
 display('<p>سەرنج بدە ڕیزی ئەو خانانەی ڕووناک دەبنەوە. دواتر بە هەمان ڕیز دەستیان لێ بدە. لە هەر ئاستێکدا خانەیەک زیاد دەبێت.</p>');
 const a=area();
 add(a,'دەستپێکردن',()=>round([],750),'solid');add(a,'بە هێواشی',()=>round([],1300),'soft');
 function round(prev,speed){
  const seq=[...prev];while(seq.length<Math.max(3,prev.length+1))seq.push(shuffle([0,1,2,3,4,5,6,7,8].filter(x=>x!==seq.at(-1)))[0]);
  let k=0,ready=false;
  display('<p id="watch" role="status">سەیر بکە · '+number(seq.length)+' خانە</p>');
  const grid=area('gGrid');grid.style.setProperty('--cols',3);grid.style.maxWidth='330px';
  const watch=by('watch'),buttons=[],actions=area();
  const showSeq=()=>seq.map(i=>number(i+1)).join('، ');
  for(let i=0;i<9;i++){
   const b=add(grid,number(i+1),()=>{
    if(!ready)return;
    clearTimeout(timer);buttons.forEach(x=>x.className='tile empty');
    if(seq[k]!==i){
     ready=false;b.className='tile wrong';watch.textContent='ڕیزی دروست لە سەرەتاوە · '+showSeq();
     actions.replaceChildren();add(actions,'هەمان ڕیز',play,'solid');add(actions,'لە سەرەتاوە',pattern,'soft');return;
    }
    b.className='tile';k++;
    watch.textContent=number(k)+' لە '+number(seq.length)+' دروستە';
    if(k===seq.length){
     ready=false;actions.replaceChildren();
     if(k===8){watch.textContent='هەموو ٦ ئاستەکەت تەواو کرد!';restart(pattern)}
     else add(actions,'ئاستی دواتر',()=>round(seq,speed),'solid');
    }else delay(()=>b.className='tile empty',210);
   },'tile empty');
   buttons.push(b);
  }
  function play(){
   clearTimeout(timer);k=0;ready=false;actions.replaceChildren();
   buttons.forEach(b=>{b.className='tile empty';b.disabled=true});
   watch.textContent='سەیر بکە · '+number(seq.length)+' خانە';
   add(actions,'وەستان',()=>{clearTimeout(timer);pattern()},'soft');
   function light(pos){
    if(pos===seq.length){ready=true;buttons.forEach(b=>b.disabled=false);watch.textContent='ئێستا نۆرەی تۆیە';actions.replaceChildren();add(actions,'دووبارە پیشان بدە',play,'soft');buttons[0].focus({preventScroll:true});return}
    const b=buttons[seq[pos]];b.className='tile';watch.textContent='خانەی '+number(seq[pos]+1);
    delay(()=>{b.className='tile empty';delay(()=>light(pos+1),260)},speed);
   }
   delay(()=>light(0),700);
  }
  play();
 }
}
function ink(){
 const colors=[['شین','#1658b5'],['سوور','#c72a34'],['سەوز','#00834d'],['مۆر','#8b36b2']];
 display('<p>ڕەنگی نووسین هەڵبژێرە. بۆ نموونە، ئەگەر وشەی «سوور» بە ڕەنگی شین نووسرابێت، «شین» هەڵبژێرە.</p><div class="gInk" style="color:#1658b5">سوور</div><p class="gInfo">١٠ پرسیار بەبێ سنووری کات. ئەگەر جیاکردنەوەی ڕەنگەکانت بۆ سەختە، یاریی شوێنەکان تاقی بکەرەوە.</p>');
 let i=0,score=0;
 const order=shuffle([0,1,2,3,0,1,2,3,...shuffle([0,1,2,3]).slice(0,2)]);
 function draw(){
  const target=order[i],word=i%4===2?target:shuffle([0,1,2,3].filter(x=>x!==target))[0];
  display(progress(i+1,10)+'<p>نووسینەکە چ ڕەنگێکە؟</p><div class="gInk" style="color:'+colors[target][1]+'">'+colors[word][0]+'</div>');
  const choices=area('gChoices');
  colors.forEach(([name,c],j)=>{
   const b=add(choices,name,()=>{
    [...choices.children].forEach(el=>el.disabled=true);
    if(j===target)score++;
    const msg=area('gInfo');msg.setAttribute('role','status');msg.textContent=(j===target?'دروستە! ':'ڕەنگی دروست · '+colors[target][0]+' — ')+number(score)+' لە '+number(i+1);
    const next=add(area(),i===9?'ئەنجام':'دواتر',()=>{
      if(++i<10)draw();
      else{display('<h3>'+number(score)+' لە ١٠</h3><p>کاتێک وشە و ڕەنگ جیاوازن، خوێندنەوەی خۆکاری وشە دەتوانێت هەڵبژاردنی ڕەنگەکە قورس بکات. ئەمە بە کاریگەریی سترۆپ ناسراوە.</p><a class="source" target="_blank" rel="noopener noreferrer" href="https://psychclassics.yorku.ca/Stroop/">Stroop (1935)</a>');restart(ink)}
    },'solid');next.focus({preventScroll:true});
   });b.insertAdjacentHTML('afterbegin','<span class="gSwatch" style="background:'+c+'"></span>');
  });
 }
 add(area(),'دەستپێکردن',draw,'solid');
}
function reflect(){
 const prompts=[
 ['پشوودان','دوای ڕۆژێکی پڕکار، چۆن وزەت وەردەگریتەوە؟','کاتێکی ئارام بە تەنها','دیداری کەسێکی نزیک','ئەم هەفتەیە کاتێک بۆ ئەو جۆرە پشوودانە تەرخان بکە کە حەزت لێیەتی.'],
 ['پلان','بۆ گەشتێکی کورت چۆن ئامادە دەبیت؟','پێشتر بەرنامە دادەنێم','لە کاتی گەشتەکەدا بڕیار دەدەم','بیر لە گەشتێک بکەرەوە کە پلانت گۆڕا. چ شتێک یارمەتیدا خۆت بگونجێنیت؟'],
 ['فێربوون','کاتێک شتێکی نوێ فێر دەبیت، لە کوێوە دەست پێ دەکەیت؟','سەرەتا نموونەیەک دەبینم','ڕاستەوخۆ تاقی دەکەمەوە','جارێکی تر هەردوو شێوازەکە پێکەوە بەکاربهێنە و ببینە چی فێر دەبیت.'],
 ['ناکۆکی','لە کاتی ناکۆکیدا چی یارمەتیت دەدات؟','کاتێکم دەوێت بۆ بیرکردنەوە','حەز دەکەم هەمان کات قسە بکەین','پێش گفتوگۆ لە بەرامبەرەکەت بپرسە کەی بۆی گونجاوە.'],
 ['پشتگیری','کاتێک نیگەرانیت چیت لە هاوڕێیەک دەوێت؟','گوێم لێ بگرێت','پێکەوە چارەسەر بدۆزینەوە','بە ڕوونی بە هاوڕێکەت بڵێ ئەمڕۆ چ جۆرە پشتگیرییەکت پێویستە.']
 ];
 const picked=[];
 function draw(){
  const i=picked.length;
  if(i===prompts.length){
   display('<h3>هەڵبژاردنەکانی ئەمڕۆت</h3><p>ئەم وەڵامانە دەکرێت بە گۆڕانی بارودۆخ بگۆڕێن. یەک بیرۆکە هەڵبژێرە و ئەم هەفتەیە تاقی بکەرەوە.</p>');
   prompts.forEach((p,j)=>{const el=area('gFeedback');el.innerHTML='<b>'+p[0]+' · '+picked[j]+'</b><p>'+p[4]+'</p>'});
   restart(reflect,'پاککردنەوە و دەستپێکردنەوە');return;
  }
  const p=prompts[i];
  display(progress(i+1,5)+'<p class="gInfo">وەڵامی ڕاست و هەڵە نییە. وەڵامەکانت پاشەکەوت ناکرێن.</p><h3>'+p[1]+'</h3>');
  const choices=area('gOptions');
  [p[2],p[3],'بە بارودۆخەکەوە بەستراوە'].forEach(label=>add(choices,label,()=>{picked.push(label);draw()}));
  if(i)add(area(),'پێشوو',()=>{picked.pop();draw()},'soft');
 }
 draw();
}
function stories(){
 const scenes=[
 ['پێش تاقیکردنەوە','هاوڕێکەت دەڵێت «سبەی تاقیکردنەوەم هەیە و لە ترسان ناتوانم بخوێنم.»','هەرگیز مەترسە، بە دڵنیایی سەردەکەویت.','«ئەگەر سەرنەکەوم چی؟»','دڵنیایی بە ئەنجامێکی نادیار ڕەنگە جێگای گفتوگۆ کەم بکات.','دەزانم قورسە. دەتەوێت گوێت لێ بگرم یان پێکەوە لە وانەیەکەوە دەست پێ بکەین؟','«با سەرەتا باسی ئەوە بکەم کە چی نیگەرانم دەکات.»','پێدانی بژاردە ڕێگە بە هاوڕێکەت دەدات ئەوەی پێویستییەتی بڵێت.','stress'],
 ['نامەی بێ وەڵام','دوێنێ نامەت بۆ هاوڕێیەکت نارد و هێشتا وەڵامی نەداوەتەوە. دەتەوێت بزانیت چی ڕوویداوە.','بۆچی خۆت لێم دەشاریتەوە؟','«من خۆم نەشاردووەتەوە، سەرقاڵ بووم.»','لەوانەیە پرسیارەکەت وەک تاوانبارکردن ببیسترێت. هێشتا هۆکارەکە نازانیت.','سڵاو، ویستم بزانم باشیت؟ هەر کاتێک کاتت هەبوو نامەم بۆ بنێرە.','«سوپاس بۆ پرسینت، دوێنێ کاتم نەبوو.»','پرسیارێکی کراوە شوێن بۆ ڕوونکردنەوە دەهێڵێتەوە.','reframe'],
 ['دانانی سنوور','کات درەنگە و زۆر ماندوویت. هاوڕێکەت دەیەوێت پلانێکی گەشت وردەکاری بکات.','باشە، با هەمووی ئێستا تەواو بکەین.','«زۆر باشە، با یەک بە یەک شوێنەکان هەڵبژێرین.»','ڕازیبوون لە کاتی ماندووییدا ڕەنگە ببێتە هۆی بێتاقەتی. پێویستیی خۆشت گرنگە.','حەزم لە بیرۆکەکەیە، بەڵام ئێستا پشووم دەوێت. سبەی دوای نیوەڕۆ چۆنە؟','«باشە، سبەی کاتێک دیاری دەکەین.»','هەم حەزت دەربڕی و هەم کاتێکی گونجاوترت پێشنیار کرد.','relations'],
 ['لەگەڵ کەسێکی خەمبار','هاوکارەکەت کە باوکی لەدەست داوە دەڵێت «ئەمڕۆ زۆر بیری دەکەم.»','پێویستە بەهێز بیت و بیر لە شتی تر بکەیتەوە.','«باشە، با بگەڕێینەوە سەر کارەکەمان.»','لەوانەیە وا هەست بکات کە پێویستە خەمەکەی بشارێتەوە.','لێرەم ئەگەر حەز دەکەیت باسی بکەیت. دەتەوێت کەمێک پێکەوە دابنیشین؟','«بەڵێ، دەمەوێت بیرەوەرییەکت بۆ بگێڕمەوە.»','پێشنیاری ئامادەبوون دەرفەتی قسەکردن یان بێدەنگی دەدات.','grief']
 ];
 let index=0;
 function scene(){
  const s=scenes[index];
  display(progress(index+1,scenes.length)+'<h3>'+s[0]+'</h3><p>'+s[1]+'</p><p class="gInfo">چی دەڵێیت؟ ئەمانە چیرۆکی خەیاڵین و وەڵامی کەسانی ڕاستەقینە دەکرێت جیاواز بێت.</p>');
  const opts=area('gOptions');
  shuffle([2,5]).forEach(j=>add(opts,s[j],()=>response(j)));
  if(index)add(area(),'چیرۆکی پێشوو',()=>{index--;scene()},'soft');
 }
 function response(j){
  const s=scenes[index];
  display('<h3>'+s[0]+'</h3><p>'+s[j]+'</p><div class="gFeedback"><b>وەڵامێکی ئەگەری</b><p>'+s[j+1]+'</p><p>'+s[j+2]+'</p></div>');
  const a=area();
  add(a,'وەڵامەکەی تر تاقی بکەرەوە',()=>response(j===2?5:2),'soft');
  add(a,index<3?'چیرۆکی دواتر':'تەواوکردن',()=>{
   if(++index<4)scene();
   else{display('<h3>هەر چوار چیرۆکەکەت تەواو کرد.</h3><p>لە گفتوگۆی داهاتوودا، پێش پێشنیارکردنی چارەسەر بپرسە «چۆن دەتوانم یارمەتیت بدەم؟»</p>');restart(stories)}
  },'solid');
  area().innerHTML='<a href="./#'+s[8]+'">بابەتە پەیوەندیدارەکە بخوێنەوە</a>';
 }
 scene();
}
for(const [id,g] of Object.entries(items)){
 const a=document.createElement('a');a.href='#'+id;a.innerHTML=icon(g)+'<b>'+g.title+'</b><small>'+g.desc+'</small>';list.append(a);
}
window.gameGuide={items,visit};
by('games').hidden=false;
window.addEventListener('pagehide',()=>visit('games'));
window.addEventListener('pageshow',e=>{if(e.persisted)visit(location.hash.slice(1))});
})();
