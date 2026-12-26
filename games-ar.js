(()=>{
'use strict';
const by=id=>document.getElementById(id);
const list=by('gameList'),room=by('gameRoom');
const items={
 pairs:{title:'الأزواج',key:'game memory match لعبة ذاكرة',desc:'اكتشف الصور المتطابقة',color:['#d4f5ed','#00675e'],path:'M4 6h11v15H4z M8 3h11v15h-1 M7 13l2 2 3-4',play:pairs},
 pattern:{title:'التسلسل',key:'sequence spatial memory pattern الذاكرة',desc:'تذكّر ترتيب الأضواء',color:['#eee6ff','#68469f'],path:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z M16 17l1 1 2-2',play:pattern},
 ink:{title:'اللون والكلمة',key:'stroop focus attention color انتباه ستروب',desc:'اختر لون الحبر',color:['#ffe7cd','#a05123'],path:'M12 3a9 9 0 1 0 0 18c4 0-2-6 3-6h3c5 0 4-12-6-12Z M7 11h.4m2-4h.4m4 0h.4m2 4h.4',play:ink},
 reflect:{title:'تأمل الذات',key:'personality preferences reflection الشخصية',desc:'اكتشف تفضيلاتك',color:['#ffe2ec','#9d4565'],path:'M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21a8 8 0 0 1 11-7M19 12v8m-4-4h8',play:reflect},
 stories:{title:'ماذا ستفعل؟',key:'scenarios communication empathy cases حوار',desc:'جرّب ردوداً مختلفة في أربع قصص',color:['#dfeeff','#27659b'],path:'M3 4h14v10H9l-5 4v-4H3z M20 8h1v13l-5-4h-3 M7 9h6',play:stories}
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
 return '<div class="gMeta"><span>'+number(i)+' من '+number(n)+'</span><progress aria-label="التقدّم" value="'+i+'" max="'+n+'"></progress></div>';
}
function restart(f,label='إعادة'){
 const a=area();add(a,label,f,'solid');a.insertAdjacentHTML('beforeend','<a href="#games">كل الألعاب</a>');
}
function visit(id){
 clearTimeout(timer);room.replaceChildren();room.hidden=true;list.hidden=false;
 if(!Object.hasOwn(items,id))return id;
 const g=items[id];
 list.hidden=true;room.hidden=false;
 room.innerHTML='<div class="gTop"><div class="gTitle">'+icon(g)+'<h3>'+g.title+'</h3></div><a href="#games">كل الألعاب</a></div><div id="stage" tabindex="-1"></div>';
 stage=by('stage');g.play();return 'games';
}
function pairs(){
 display('<p>اقلب بطاقتين. تبقى الصور المتطابقة مكشوفة. كم محاولة تحتاج لتجدها كلها؟</p>');
 const controls=area();
 for(const n of [4,6,8])add(controls,number(n)+' أزواج',()=>start(n),n===6?'solid':'soft');
 function start(n){
  const symbols=shuffle(['🍎','🐳','🌻','🦋','🌙','🍇','🎈','🐢','🍋','🎸','🌵','⭐']).slice(0,n);
  let first=null,busy=false,tries=0,found=0;
  display('<p id="pairCount" role="status"></p>');
  const grid=area('gGrid'),count=by('pairCount');
  const update=()=>count.textContent=number(found)+' من '+number(n)+' أزواج · '+number(tries)+' محاولات';
  update();
  function hide(b){b.className='tile';b.textContent=number(b.pos);b.setAttribute('aria-label','بطاقة '+number(b.pos))}
  shuffle([...symbols,...symbols]).forEach((symbol,i)=>{
   const b=add(grid,'',()=>{
    if(busy||b===first||b.disabled)return;
    b.classList.add('up');b.textContent=symbol;b.setAttribute('aria-label',number(i+1)+' '+symbol);
    if(!first){first=b;return}
    tries++;
    if(first.textContent===symbol){
     for(const card of [first,b]){card.classList.add('found');card.disabled=true}
     first=null;found++;update();
     if(found===n){count.textContent='وجدت كل الأزواج في '+number(tries)+' محاولات!';grid.nextElementSibling.remove();restart(()=>start(n));add(stage.lastElementChild,'تغيير المستوى',pairs)}
     else grid.querySelector('button:not(:disabled)').focus({preventScroll:true});
    }else{
     update();busy=true;
     delay(()=>{hide(first);hide(b);busy=false;first=null},950);
    }
   },'tile');
   b.pos=i+1;hide(b);
  });
  add(area(),'إعادة البدء',()=>{clearTimeout(timer);pairs()},'soft');
 }
}
function pattern(){
 display('<p>شاهد المربعات المضيئة ثم المسها بالترتيب. يضاف مربع في كل مستوى.</p>');
 const a=area();
 add(a,'ابدأ',()=>round([],750),'solid');add(a,'ببطء',()=>round([],1300),'soft');
 function round(prev,speed){
  const seq=[...prev];while(seq.length<Math.max(3,prev.length+1))seq.push(shuffle([0,1,2,3,4,5,6,7,8].filter(x=>x!==seq.at(-1)))[0]);
  let k=0,ready=false;
  display('<p id="watch" role="status">شاهد · '+number(seq.length)+' مربعات</p>');
  const grid=area('gGrid');grid.style.setProperty('--cols',3);grid.style.maxWidth='330px';
  const watch=by('watch'),buttons=[],actions=area();
  const showSeq=()=>seq.map(i=>number(i+1)).join('، ');
  for(let i=0;i<9;i++){
   const b=add(grid,number(i+1),()=>{
    if(!ready)return;
    clearTimeout(timer);buttons.forEach(x=>x.className='tile empty');
    if(seq[k]!==i){
     ready=false;b.className='tile wrong';watch.textContent='الترتيب الصحيح من البداية · '+showSeq();
     actions.replaceChildren();add(actions,'نفس التسلسل',play,'solid');add(actions,'من البداية',pattern,'soft');return;
    }
    b.className='tile';k++;
    watch.textContent=number(k)+' من '+number(seq.length)+' صحيح';
    if(k===seq.length){
     ready=false;actions.replaceChildren();
     if(k===8){watch.textContent='أكملت المستويات الستة!';restart(pattern)}
     else add(actions,'المستوى التالي',()=>round(seq,speed),'solid');
    }else delay(()=>b.className='tile empty',210);
   },'tile empty');
   buttons.push(b);
  }
  function play(){
   clearTimeout(timer);k=0;ready=false;actions.replaceChildren();
   buttons.forEach(b=>{b.className='tile empty';b.disabled=true});
   watch.textContent='شاهد · '+number(seq.length)+' مربعات';
   add(actions,'توقف',()=>{clearTimeout(timer);pattern()},'soft');
   function light(pos){
    if(pos===seq.length){ready=true;buttons.forEach(b=>b.disabled=false);watch.textContent='دورك';actions.replaceChildren();add(actions,'اعرض مجدداً',play,'soft');buttons[0].focus({preventScroll:true});return}
    const b=buttons[seq[pos]];b.className='tile';watch.textContent='مربع '+number(seq[pos]+1);
    delay(()=>{b.className='tile empty';delay(()=>light(pos+1),260)},speed);
   }
   delay(()=>light(0),700);
  }
  play();
 }
}
function ink(){
 const colors=[['أزرق','#1658b5'],['أحمر','#c72a34'],['أخضر','#00834d'],['بنفسجي','#8b36b2']];
 display('<p>اختر لون الحبر. إذا ظهرت كلمة أحمر باللون الأزرق فاختر أزرق.</p><div class="gInk" style="color:#1658b5">أحمر</div><p class="gInfo">عشرة أسئلة دون توقيت. إذا صعب تمييز الألوان جرّب لعبة التسلسل.</p>');
 let i=0,score=0;
 const order=shuffle([0,1,2,3,0,1,2,3,...shuffle([0,1,2,3]).slice(0,2)]);
 function draw(){
  const target=order[i],word=i%4===2?target:shuffle([0,1,2,3].filter(x=>x!==target))[0];
  display(progress(i+1,10)+'<p>ما لون الحبر؟</p><div class="gInk" style="color:'+colors[target][1]+'">'+colors[word][0]+'</div>');
  const choices=area('gChoices');
  colors.forEach(([name,c],j)=>{
   const b=add(choices,name,()=>{
    [...choices.children].forEach(el=>el.disabled=true);
    if(j===target)score++;
    const msg=area('gInfo');msg.setAttribute('role','status');msg.textContent=(j===target?'صحيح! ':'اللون الصحيح · '+colors[target][0]+' — ')+number(score)+' من '+number(i+1);
    const next=add(area(),i===9?'النتيجة':'التالي',()=>{
      if(++i<10)draw();
      else{display('<h3>'+number(score)+' من ١٠</h3><p>عندما تختلف الكلمة عن لونها قد تجعل القراءة التلقائية تسمية اللون أصعب. يُعرف هذا بأثر ستروب.</p><a class="source" target="_blank" rel="noopener noreferrer" href="https://psychclassics.yorku.ca/Stroop/">Stroop (1935)</a>');restart(ink)}
    },'solid');next.focus({preventScroll:true});
   });b.insertAdjacentHTML('afterbegin','<span class="gSwatch" style="background:'+c+'"></span>');
  });
 }
 add(area(),'ابدأ',draw,'solid');
}
function reflect(){
 const prompts=[
 ['الراحة','كيف تستعيد نشاطك بعد يوم مزدحم؟','وقت هادئ بمفردي','لقاء شخص مقرّب','خصّص وقتاً هذا الأسبوع لطريقتك المفضلة في الراحة.'],
 ['التخطيط','كيف تستعد لرحلة قصيرة؟','أخطط مسبقاً','أقرر أثناء الرحلة','تذكّر رحلة تغيّرت خططها. ما الذي ساعدك على التكيّف؟'],
 ['التعلّم','كيف تبدأ بتعلّم شيء جديد؟','أشاهد مثالاً','أجرّبه بنفسي','اجمع الطريقتين في المرة المقبلة. ماذا تلاحظ؟'],
 ['الخلاف','ما الذي يساعدك أثناء الخلاف؟','وقت للتفكير','الحوار فوراً','اسأل الطرف الآخر متى يناسبه الحديث.'],
 ['الدعم','ماذا تحتاج من صديق عند القلق؟','أن يستمع إليّ','إيجاد حل معاً','أخبر صديقاً بنوع الدعم الذي تحتاجه اليوم.']
 ];
 const picked=[];
 function draw(){
  const i=picked.length;
  if(i===prompts.length){
   display('<h3>اختياراتك اليوم</h3><p>قد تتغيّر التفضيلات حسب الظروف. اختر فكرة لتجربتها هذا الأسبوع.</p>');
   prompts.forEach((p,j)=>{const el=area('gFeedback');el.innerHTML='<b>'+p[0]+' · '+picked[j]+'</b><p>'+p[4]+'</p>'});
   restart(reflect,'مسح وإعادة');return;
  }
  const p=prompts[i];
  display(progress(i+1,5)+'<p class="gInfo">لا توجد إجابة صحيحة أو خاطئة. لا تُحفظ اختياراتك.</p><h3>'+p[1]+'</h3>');
  const choices=area('gOptions');
  [p[2],p[3],'حسب الظروف'].forEach(label=>add(choices,label,()=>{picked.push(label);draw()}));
  if(i)add(area(),'السابق',()=>{picked.pop();draw()},'soft');
 }
 draw();
}
function stories(){
 const scenes=[
 ['قبل الامتحان','يقول صديق «امتحاني غداً ولا أستطيع الدراسة من الخوف».','لا تقلق. ستنجح بالتأكيد.','«وماذا لو رسبت؟»','قد يغلق الوعد بنتيجة غير مؤكدة باب الحوار.','يبدو الأمر صعباً. هل أستمع لك أم نبدأ درساً معاً؟','«دعني أتحدث عن قلقي أولاً.»','يسمح الخيار لصديقك بتحديد ما يحتاجه.','stress'],
 ['رسالة بلا رد','راسلت صديقاً أمس ولم يرد بعد. تريد معرفة ما حدث.','لماذا تتجنّبني؟','«كنت مشغولاً ولم أتجنّبك.»','قد يبدو السؤال اتهاماً قبل معرفة السبب.','مرحباً، هل أنت بخير؟ راسلني عندما تجد وقتاً.','«شكراً لسؤالك. كنت مشغولاً أمس.»','يترك السؤال المفتوح مجالاً للتوضيح.','reframe'],
 ['الحدود','تأخر الوقت وأنت مرهق. يريد صديق التخطيط لرحلة بالتفصيل.','حسناً لننهِ كل شيء الآن.','«رائع لنختر المحطات واحدة واحدة.»','قد تتضايق إذا وافقت وأنت متعب. احتياجاتك مهمة أيضاً.','أحب الفكرة لكن أحتاج للراحة. ما رأيك غداً بعد الظهر؟','«حسناً نحدّد وقتاً غداً.»','أظهرت اهتمامك واقترحت وقتاً أنسب.','relations'],
 ['مع شخص حزين','يقول زميل فقد والده «أشتاق إليه كثيراً اليوم».','كن قوياً وفكّر في شيء آخر.','«حسناً لنعد إلى العمل.»','قد يشعر بأن عليه إخفاء حزنه.','أنا هنا إن رغبت بالكلام. هل نجلس معاً قليلاً؟','«نعم أود أن أحكي لك ذكرى.»','يترك عرض الرفقة مجالاً للحديث أو الصمت.','grief']
 ];
 let index=0;
 function scene(){
  const s=scenes[index];
  display(progress(index+1,scenes.length)+'<h3>'+s[0]+'</h3><p>'+s[1]+'</p><p class="gInfo">ماذا تقول؟ القصص خيالية وقد تختلف ردود الناس.</p>');
  const opts=area('gOptions');
  shuffle([2,5]).forEach(j=>add(opts,s[j],()=>response(j)));
  if(index)add(area(),'القصة السابقة',()=>{index--;scene()},'soft');
 }
 function response(j){
  const s=scenes[index];
  display('<h3>'+s[0]+'</h3><p>'+s[j]+'</p><div class="gFeedback"><b>ردّ محتمل</b><p>'+s[j+1]+'</p><p>'+s[j+2]+'</p></div>');
  const a=area();
  add(a,'جرّب الردّ الآخر',()=>response(j===2?5:2),'soft');
  add(a,index<3?'القصة التالية':'إنهاء',()=>{
   if(++index<4)scene();
   else{display('<h3>أكملت القصص الأربع.</h3><p>اسأل كيف يمكنك المساعدة قبل اقتراح حل.</p>');restart(stories)}
  },'solid');
  area().innerHTML='<a href="ar.html#'+s[8]+'">اقرأ الموضوع المرتبط</a>';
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
