(()=>{
'use strict';
const by=id=>document.getElementById(id);
const list=by('gameList'),room=by('gameRoom');
const items={
 pairs:{title:'Pairs',key:'game memory match Memory game',desc:'Find matching pictures',color:['#d4f5ed','#00675e'],path:'M4 6h11v15H4z M8 3h11v15h-1 M7 13l2 2 3-4',play:pairs},
 pattern:{title:'Sequence',key:'sequence spatial memory pattern Memory',desc:'Remember the order of the lights',color:['#eee6ff','#68469f'],path:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z M16 17l1 1 2-2',play:pattern},
 ink:{title:'Color and word',key:'stroop focus attention color Stroop attention',desc:'Choose the ink color',color:['#ffe7cd','#a05123'],path:'M12 3a9 9 0 1 0 0 18c4 0-2-6 3-6h3c5 0 4-12-6-12Z M7 11h.4m2-4h.4m4 0h.4m2 4h.4',play:ink},
 reflect:{title:'Self-reflection',key:'personality preferences reflection Personality',desc:'Explore your preferences',color:['#ffe2ec','#9d4565'],path:'M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21a8 8 0 0 1 11-7M19 12v8m-4-4h8',play:reflect},
 stories:{title:'What would you do?',key:'scenarios communication empathy cases Conversation',desc:'Try different replies in four stories',color:['#dfeeff','#27659b'],path:'M3 4h14v10H9l-5 4v-4H3z M20 8h1v13l-5-4h-3 M7 9h6',play:stories}
};
const number=n=>String(n).replace(/\d/g,c=>'0123456789'[c]);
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
 return '<div class="gMeta"><span>'+number(i)+' of '+number(n)+'</span><progress aria-label="Progress" value="'+i+'" max="'+n+'"></progress></div>';
}
function restart(f,label='Play again'){
 const a=area();add(a,label,f,'solid');a.insertAdjacentHTML('beforeend','<a href="#games">All games</a>');
}
function visit(id){
 clearTimeout(timer);room.replaceChildren();room.hidden=true;list.hidden=false;
 if(!Object.hasOwn(items,id))return id;
 const g=items[id];
 list.hidden=true;room.hidden=false;
 room.innerHTML='<div class="gTop"><div class="gTitle">'+icon(g)+'<h3>'+g.title+'</h3></div><a href="#games">All games</a></div><div id="stage" tabindex="-1"></div>';
 stage=by('stage');g.play();return 'games';
}
function pairs(){
 display('<p>Flip two cards. Matching pictures stay open. How many turns will it take to find them all?</p>');
 const controls=area();
 for(const n of [4,6,8])add(controls,number(n)+' pairs',()=>start(n),n===6?'solid':'soft');
 function start(n){
  const symbols=shuffle(['🍎','🐳','🌻','🦋','🌙','🍇','🎈','🐢','🍋','🎸','🌵','⭐']).slice(0,n);
  let first=null,busy=false,tries=0,found=0;
  display('<p id="pairCount" role="status"></p>');
  const grid=area('gGrid'),count=by('pairCount');
  const update=()=>count.textContent=number(found)+' of '+number(n)+' pairs · '+number(tries)+' turns';
  update();
  function hide(b){b.className='tile';b.textContent=number(b.pos);b.setAttribute('aria-label','Card '+number(b.pos))}
  shuffle([...symbols,...symbols]).forEach((symbol,i)=>{
   const b=add(grid,'',()=>{
    if(busy||b===first||b.disabled)return;
    b.classList.add('up');b.textContent=symbol;b.setAttribute('aria-label',number(i+1)+' '+symbol);
    if(!first){first=b;return}
    tries++;
    if(first.textContent===symbol){
     for(const card of [first,b]){card.classList.add('found');card.disabled=true}
     first=null;found++;update();
     if(found===n){count.textContent='You found every pair in '+number(tries)+' turns!';grid.nextElementSibling.remove();restart(()=>start(n));add(stage.lastElementChild,'Change level',pairs)}
     else grid.querySelector('button:not(:disabled)').focus({preventScroll:true});
    }else{
     update();busy=true;
     delay(()=>{hide(first);hide(b);busy=false;first=null},950);
    }
   },'tile');
   b.pos=i+1;hide(b);
  });
  add(area(),'Restart',()=>{clearTimeout(timer);pairs()},'soft');
 }
}
function pattern(){
 display('<p>Watch the squares light up, then tap them in order. Each level adds one more square.</p>');
 const a=area();
 add(a,'Start',()=>round([],750),'solid');add(a,'Slow mode',()=>round([],1300),'soft');
 function round(prev,speed){
  const seq=[...prev];while(seq.length<Math.max(3,prev.length+1))seq.push(shuffle([0,1,2,3,4,5,6,7,8].filter(x=>x!==seq.at(-1)))[0]);
  let k=0,ready=false;
  display('<p id="watch" role="status">Watch · '+number(seq.length)+' squares</p>');
  const grid=area('gGrid');grid.style.setProperty('--cols',3);grid.style.maxWidth='330px';
  const watch=by('watch'),buttons=[],actions=area();
  const showSeq=()=>seq.map(i=>number(i+1)).join('، ');
  for(let i=0;i<9;i++){
   const b=add(grid,number(i+1),()=>{
    if(!ready)return;
    clearTimeout(timer);buttons.forEach(x=>x.className='tile empty');
    if(seq[k]!==i){
     ready=false;b.className='tile wrong';watch.textContent='Correct order from the start · '+showSeq();
     actions.replaceChildren();add(actions,'Same sequence',play,'solid');add(actions,'Start over',pattern,'soft');return;
    }
    b.className='tile';k++;
    watch.textContent=number(k)+' of '+number(seq.length)+' correct';
    if(k===seq.length){
     ready=false;actions.replaceChildren();
     if(k===8){watch.textContent='You completed all six levels!';restart(pattern)}
     else add(actions,'Next level',()=>round(seq,speed),'solid');
    }else delay(()=>b.className='tile empty',210);
   },'tile empty');
   buttons.push(b);
  }
  function play(){
   clearTimeout(timer);k=0;ready=false;actions.replaceChildren();
   buttons.forEach(b=>{b.className='tile empty';b.disabled=true});
   watch.textContent='Watch · '+number(seq.length)+' squares';
   add(actions,'Stop',()=>{clearTimeout(timer);pattern()},'soft');
   function light(pos){
    if(pos===seq.length){ready=true;buttons.forEach(b=>b.disabled=false);watch.textContent='Your turn';actions.replaceChildren();add(actions,'Show again',play,'soft');buttons[0].focus({preventScroll:true});return}
    const b=buttons[seq[pos]];b.className='tile';watch.textContent='Square '+number(seq[pos]+1);
    delay(()=>{b.className='tile empty';delay(()=>light(pos+1),260)},speed);
   }
   delay(()=>light(0),700);
  }
  play();
 }
}
function ink(){
 const colors=[['Blue','#1658b5'],['Red','#c72a34'],['Green','#00834d'],['Purple','#8b36b2']];
 display('<p>Choose the ink color. If the word Red appears in blue, select Blue.</p><div class="gInk" style="color:#1658b5">Red</div><p class="gInfo">Ten untimed questions. If the colors are hard to tell apart, try Sequence.</p>');
 let i=0,score=0;
 const order=shuffle([0,1,2,3,0,1,2,3,...shuffle([0,1,2,3]).slice(0,2)]);
 function draw(){
  const target=order[i],word=i%4===2?target:shuffle([0,1,2,3].filter(x=>x!==target))[0];
  display(progress(i+1,10)+'<p>What color is the ink?</p><div class="gInk" style="color:'+colors[target][1]+'">'+colors[word][0]+'</div>');
  const choices=area('gChoices');
  colors.forEach(([name,c],j)=>{
   const b=add(choices,name,()=>{
    [...choices.children].forEach(el=>el.disabled=true);
    if(j===target)score++;
    const msg=area('gInfo');msg.setAttribute('role','status');msg.textContent=(j===target?'Correct! ':'Correct color · '+colors[target][0]+' — ')+number(score)+' of '+number(i+1);
    const next=add(area(),i===9?'Results':'Next',()=>{
      if(++i<10)draw();
      else{display('<h3>'+number(score)+' out of 10</h3><p>When the word and ink disagree, automatic reading can make naming the ink harder. This is the Stroop effect.</p><a class="source" target="_blank" rel="noopener noreferrer" href="https://psychclassics.yorku.ca/Stroop/">Stroop (1935)</a>');restart(ink)}
    },'solid');next.focus({preventScroll:true});
   });b.insertAdjacentHTML('afterbegin','<span class="gSwatch" style="background:'+c+'"></span>');
  });
 }
 add(area(),'Start',draw,'solid');
}
function reflect(){
 const prompts=[
 ['Rest','How do you recharge after a busy day?','Quiet time alone','See someone close','Make time for your preferred kind of rest this week.'],
 ['Planning','How do you prepare for a short trip?','Plan ahead','Decide as I go','Think of a trip where plans changed. What helped you adapt?'],
 ['Learning','Where do you start when learning something new?','Watch an example','Try it myself','Combine both approaches next time. What do you notice?'],
 ['Conflict','What helps during disagreement?','Time to think','Talk right away','Ask when the other person is ready to talk.'],
 ['Support','What would you like from a friend when worried?','Listen to me','Solve it together','Tell a friend what kind of support you need today.']
 ];
 const picked=[];
 function draw(){
  const i=picked.length;
  if(i===prompts.length){
   display('<h3>Your choices today</h3><p>Preferences can change with circumstances. Pick one idea to try this week.</p>');
   prompts.forEach((p,j)=>{const el=area('gFeedback');el.innerHTML='<b>'+p[0]+' · '+picked[j]+'</b><p>'+p[4]+'</p>'});
   restart(reflect,'Clear and restart');return;
  }
  const p=prompts[i];
  display(progress(i+1,5)+'<p class="gInfo">No right or wrong answers. Your choices are not saved.</p><h3>'+p[1]+'</h3>');
  const choices=area('gOptions');
  [p[2],p[3],'It depends'].forEach(label=>add(choices,label,()=>{picked.push(label);draw()}));
  if(i)add(area(),'Previous',()=>{picked.pop();draw()},'soft');
 }
 draw();
}
function stories(){
 const scenes=[
 ['Before an exam','A friend says, “My exam is tomorrow. I am too scared to study.”','Do not worry. You will pass for sure.','«What if I fail?»','A promise you cannot guarantee may shut down the conversation.','That sounds hard. Shall I listen or help you start one lesson?','«Let me talk about my worries first.»','Giving a choice lets your friend say what they need.','stress'],
 ['No reply','You texted a friend yesterday and have no reply yet. You wonder what happened.','Why are you avoiding me?','«I was busy. I was not avoiding you.»','That can sound like blame before you know the reason.','Hi, are you okay? Text when you have time.','«Thanks for checking. I was busy yesterday.»','An open question leaves room for an explanation.','reframe'],
 ['Boundaries','It is late and you are exhausted. A friend wants to plan a trip in detail.','Fine, let us finish everything now.','«Great, let us pick each stop.»','Saying yes when exhausted may lead to frustration. Your needs matter too.','I like the idea but need rest. How about tomorrow afternoon?','«Sure, we can set a time tomorrow.»','You showed interest and suggested a better time.','relations'],
 ['Being with someone who is grieving','A colleague whose father died says, “I miss him so much today.”','Stay strong and think about something else.','«Okay, let us get back to work.»','They may feel pressure to hide their grief.','I am here if you want to talk. Shall we sit together?','«Yes, I want to share a memory.»','Offering company allows for conversation or silence.','grief']
 ];
 let index=0;
 function scene(){
  const s=scenes[index];
  display(progress(index+1,scenes.length)+'<h3>'+s[0]+'</h3><p>'+s[1]+'</p><p class="gInfo">What would you say? These stories are fictional. Real responses vary.</p>');
  const opts=area('gOptions');
  shuffle([2,5]).forEach(j=>add(opts,s[j],()=>response(j)));
  if(index)add(area(),'Previous story',()=>{index--;scene()},'soft');
 }
 function response(j){
  const s=scenes[index];
  display('<h3>'+s[0]+'</h3><p>'+s[j]+'</p><div class="gFeedback"><b>Possible reply</b><p>'+s[j+1]+'</p><p>'+s[j+2]+'</p></div>');
  const a=area();
  add(a,'Try the other response',()=>response(j===2?5:2),'soft');
  add(a,index<3?'Next story':'Finish',()=>{
   if(++index<4)scene();
   else{display('<h3>You completed all four stories.</h3><p>Next time, ask how you can help before offering a solution.</p>');restart(stories)}
  },'solid');
  area().innerHTML='<a href="en.html#'+s[8]+'">Related reading</a>';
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
