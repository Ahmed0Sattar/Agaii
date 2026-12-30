(()=>{
'use strict';
const {rooms,stations,words}=window.palaceData,$=id=>document.getElementById(id),root=document.documentElement;
const langs=['ckb','ar','en'],Box=window.RecallBox,t=s=>s.split('|')[i];
let i=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')));
const digits=n=>i===2?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const shuffle=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
const today=Box.today;

// What the player chose, and the round being played
const set={type:0,count:10,room:0,own:'',hard:false};
let mode='home',at=0,run=[],n=0,marks=[],picked=null,options=[],open=false,review=0,graded=null,message='';
const okItem=x=>x&&Number.isInteger(x.s)&&x.s>=0&&x.s<100&&(Number.isInteger(x.w)&&words[x.w]||typeof x.n==='string'||typeof x.o==='string');
const sets=()=>Box.all().filter(x=>x.kind==='palace'&&x.data.every(okItem));
const usedRooms=()=>new Set(sets().flatMap(x=>x.data.map(y=>y.s/10|0)));
const freeRoom=()=>{const u=usedRooms();for(let k=0;k<10;k++)if(!u.has(k))return k;return 0};
set.room=freeRoom();at=set.room*10;
const label=x=>x.w!==undefined?t(words[x.w].w):x.n!==undefined?digits(x.n):x.o;
const place=s=>t(stations[s]);

const palace=window.Palace3D($('scene'),{digits,onPick:s=>{if(mode==='tour'){at=s;walk();draw()}},onRestore:()=>showItem()});
const walk=(instant,done)=>palace.go(mode==='tour'||mode==='home'?at:run[n]?.s??at,instant,done);

/* The card that floats beside the station */
function card(x){
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
 g.fillStyle='#fffdf6';g.strokeStyle='#f0b64a';g.lineWidth=9;g.beginPath();
 const r=44,a=10,b=246;g.moveTo(a+r,a);g.arcTo(b,a,b,b,r);g.arcTo(b,b,a,b,r);g.arcTo(a,b,a,a,r);g.arcTo(a,a,b,a,r);g.closePath();g.fill();g.stroke();
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#123855';
 if(x.w!==undefined){g.font='136px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';g.fillText(words[x.w].e,128,138)}
 else if(x.n!==undefined){g.font='bold 128px Arial,sans-serif';g.fillText(digits(x.n),128,136)}
 else{
  const parts=x.o.split(/\s+/),lines=[];let size=46;g.direction=/[\u0600-\u06ff]/.test(x.o)?'rtl':'ltr';
  for(;size>19;size-=3){g.font='bold '+size+'px Agaii,Arial,sans-serif';lines.length=0;let row='';for(const w of parts){const y=row?row+' '+w:w;if(g.measureText(y).width>206&&row){lines.push(row);row=w}else row=y}lines.push(row);if(lines.length*size*1.35<205&&lines.every(l=>g.measureText(l).width<=210))break}
  const max=Math.floor(205/(size*1.35));if(lines.length>max){lines.length=max;lines[max-1]+='…'}
  lines.forEach((l,k)=>g.fillText(l,128,130+(k-(lines.length-1)/2)*size*1.35))
 }
 return c
}
function showItem(){
 const x=run[n],visible=x&&(mode==='place'||mode==='recall'&&(picked!==null||open));
 palace.setItem(visible?card(x):null)
}

function add(p,tag,text='',cls='',fn){const e=document.createElement(tag);if(text!=='')e.textContent=text;if(cls)e.className=cls;if(tag==='button')e.type='button';if(fn)e.onclick=fn;p.append(e);return e}
function heading(p,text){const h=add(p,'h2',text);h.id='heading';h.tabIndex=-1;return h}
function choice(p,name,list,value,fn){
 const f=add(p,'fieldset','','choice');add(f,'legend',name);
 list.forEach(([v,s])=>add(f,'button',s,'',()=>{fn(v);draw()}).setAttribute('aria-pressed',String(v===value)))
}
function bar(p,done,total){const b=add(p,'progress');b.max=total;b.value=done;b.setAttribute('aria-label',digits(done)+' / '+digits(total))}
const lines=()=>set.own.split('\n').map(x=>x.trim().slice(0,80)).filter(Boolean).slice(0,100);
function focus(){
 $('heading')?.focus({preventScroll:true});
 // Keep the 3D scene in sight, below the toolbar
 const b=$('view').getBoundingClientRect();if(!$('game').classList.contains('big')&&Math.abs(b.top-66)>8)window.scrollTo({top:window.scrollY+b.top-66})
}

function begin(list){review=0;run=list;n=0;marks=[];mode='place';picked=null;open=false;draw();walk(false,showItem);focus()}
function start(){
 let items;
 if(set.type===2){items=lines().map(o=>({o}));if(!items.length){message=t('سەرەتا لانیکەم یەک دێڕ بنووسە.|اكتب سطراً واحداً على الأقل أولاً.|Write at least one line first.');draw();$('own').focus();return}}
 else if(set.type===1)items=shuffle([...Array(100).keys()]).slice(0,set.count).map(x=>({n:String(x).padStart(2,'0')}));
 else items=shuffle([...words.keys()]).slice(0,set.count).map(w=>({w}));
 message='';begin(items.map((x,k)=>({...x,s:(set.room*10+k)%100})))
}
function recall(list=run,id=0){review=id;graded=null;run=list;n=0;marks=[];mode='recall';ask();draw();walk(false,showItem);focus()}
// Your own lines, and every list in the harder way, are recalled without any choices
const byHeart=x=>x.o!==undefined||set.hard;
function ask(){
 picked=null;open=false;options=[];const x=run[n];if(!x||byHeart(x))return;
 // Wrong answers come mostly from the same list, so knowing the list is not enough
 const same=shuffle(run.filter((_,k)=>k!==n)),pool=same.slice(0,3),have=new Set([label(x),...pool.map(label)]);
 while(pool.length<3){const r=x.w!==undefined?{w:Math.floor(Math.random()*words.length)}:{n:String(Math.floor(Math.random()*100)).padStart(2,'0')};if(!have.has(label(r))){have.add(label(r));pool.push(r)}}
 options=shuffle([x,...pool])
}
function forward(){
 if(n+1<run.length){n++;if(mode==='recall')ask();draw();palace.setItem(null);walk(false,showItem);focus()}
 else if(mode==='place'){mode='ready';palace.setItem(null);draw();focus()}
 else{mode='result';if(review)graded=Box.grade(review,marks.filter(Boolean).length/run.length);palace.setItem(null);draw();focus()}
}
function mark(ok){marks[n]=ok}
const store=()=>!!Box.add('palace',run);
const leave=()=>{mode='home';run=[];review=0;set.room=freeRoom();at=set.room*10;message='';palace.setItem(null);draw();focus()};

const hints=['زۆر گەورەی بکە، هێندەی ژوورەکە.|اجعله ضخماً بحجم الغرفة.|Make it huge, as big as the room.','با بجووڵێت، بازبدات یان بسووڕێتەوە.|اجعله يتحرك أو يقفز أو يدور.|Let it move, jump or spin.','با دەنگێکی سەیری هەبێت.|أعطه صوتاً غريباً.|Give it a strange sound.','با شتێکی پێکەنیناوی ڕووبدات.|اجعل شيئاً مضحكاً يحدث.|Let something funny happen.','خۆت بخە ناو وێنەکەوە.|ضع نفسك داخل الصورة.|Put yourself in the picture.','ڕەنگ یان بۆنێکی بەهێزی بدەرێ.|أعطه لوناً أو رائحة قوية.|Give it a strong color or smell.'];
const views={
 home(p){
  heading(p,t('چی لەبیر دەکەیت؟|ماذا ستحفظ؟|What will you remember?'));
  const mine=sets();
  if(mine.length){
   const box=add(p,'div','','saved');add(box,'b',t('کۆشکە پاشەکەوتکراوەکانت|قصورك المحفوظة|Your saved palaces')+' · '+digits(mine.length));
   for(const x of mine.sort((a,b)=>a.due-b.due)){const days=x.due-today(),line=add(box,'div','','set'),txt=add(line,'span');add(txt,'b',t(rooms[x.data[0].s/10|0])+' · '+digits(x.data.length)+' · ').append(Object.assign(document.createElement('bdi'),{textContent:label(x.data[0])+'…'}));
    add(txt,'small',days<=0?t('ئەمڕۆ کاتی پێداچوونەوەیە|حان وقت المراجعة اليوم|Due for review today'):t('دوای {} ڕۆژ|بعد {} يوم|In {} days').replace('{}',digits(days)).replace('In 1 days','Tomorrow').replace(/^دوای ١ ڕۆژ$/,'سبەی').replace(/^بعد ١ يوم$/,'غداً'));
    add(line,'button',t('تاقیم بکەرەوە|اختبرني|Test me'),days<=0?'go':'',()=>recall(x.data,x.id));
    const del=add(line,'button','🗑','quiet',()=>{if(del.dataset.sure){Box.remove(x.id);set.room=freeRoom();draw()}else{del.dataset.sure=1;del.textContent=t('دڵنیایت؟|متأكد؟|Sure?')}});del.setAttribute('aria-label',t('سڕینەوە|حذف|Delete'))}
  }
  choice(p,t('جۆر|النوع|Type'),[[0,t('وشە و وێنە|كلمات وصور|Words')],[1,t('ژمارە|أرقام|Numbers')],[2,t('لیستی خۆم|قائمتي|My own list')]],set.type,v=>{set.type=v;message=''});
  if(set.type===2){
   const l=add(p,'label',t('هەر خاڵێک لە دێڕێکدا بنووسە، تا ١٠٠ خاڵ. بۆ وانە، نیشانەکان یان لیستی کڕین.|اكتب كل عنصر في سطر، حتى ١٠٠ عنصر. للدروس أو الأعراض أو المشتريات.|Write one item per line, up to 100. Use it for lessons, symptoms or shopping.'));l.htmlFor='own';
   const a=add(p,'textarea');a.id='own';a.rows=5;a.dir='auto';a.value=set.own;a.autocomplete='off';const c=add(p,'small',digits(lines().length)+' / '+digits(100));a.oninput=()=>{set.own=a.value;c.textContent=digits(lines().length)+' / '+digits(100)}
  }else choice(p,t('ژمارەی شوێنەکان|عدد المحطات|How many stations'),[5,10,20,50,100].map(v=>[v,digits(v)]),set.count,v=>{set.count=v});
  if(set.type!==2)choice(p,t('چۆن بەبیری دەهێنیتەوە؟|كيف تستعيدها؟|How will you recall?'),[[false,t('هەڵبژاردن لە چوار|اختيار من أربعة|Choose from four')],[true,t('لە بیرەوەرییەوە · بەهێزتر|من الذاكرة · أقوى|From memory · stronger')]],set.hard,v=>{set.hard=v});
  const l=add(p,'label',t('دەستپێکردن لە|ابدأ من|Start in'));l.htmlFor='room';const s=add(p,'select');s.id='room';const used=usedRooms();rooms.forEach((r,k)=>s.add(new Option(digits(k*10+1)+'–'+digits(k*10+10)+' · '+t(r)+(used.has(k)?' · '+t('لیستێکی تێدایە|فيها قائمة|has a list'):''),k)));s.value=set.room;s.onchange=()=>{set.room=at=Number(s.value);at*=10;walk(true)};
  if(used.size)add(p,'small',t('بۆ هەر لیستێک ژوورێکی جیاواز بەکاربهێنە، بۆ ئەوەی تێکەڵ نەبن.|استعمل غرفة مختلفة لكل قائمة كي لا تختلط.|Use a different room for each list, so they don’t get mixed up.'));
  if(message)add(p,'p',message,'note').setAttribute('role','alert');
  const row=add(p,'div','','row');add(row,'button',t('دەست پێ بکە|ابدأ|Start'),'go',start);add(row,'button',t('سەرەتا کۆشکەکە ببینە|تجوّل في القصر أولاً|Explore the palace first'),'',()=>{mode='tour';at=set.room*10;draw();walk();focus()});
  const d=add(p,'details');add(d,'summary',t('چۆن کار دەکات؟|كيف تعمل؟|How does it work?'));const o=add(d,'ol');
  for(const x of ['بەناو کۆشکەکەدا بڕۆ. هەر وێستگەیەک شوێنێکی جێگیری هەیە.|امشِ في القصر. لكل محطة مكان ثابت.|Walk through the palace. Every station has a fixed place.','لە هەر وێستگەیەک شتێک دەبینیت. لە مێشکتدا بیانبەستە بە یەکەوە، بە وێنەیەکی سەیر.|في كل محطة ترى شيئاً. اربطه بالمحطة في خيالك بصورة غريبة.|At each station you see an item. Link the two in your mind with a strange picture.','دووبارە بە هەمان ڕێگادا بڕۆ و شتەکان بەبیر بهێنەوە.|امشِ في الطريق نفسه مجدداً واستعد الأشياء.|Walk the same way again and recall the items.'])add(o,'li',t(x))
 },
 tour(p){
  heading(p,digits(at+1)+' · '+place(at));add(p,'p',t('بە پەنجە ڕابکێشە بۆ سەیرکردن. دەست لە شتێک بدە بۆ چوونە لای.|اسحب بإصبعك للنظر حولك. المس شيئاً لتذهب إليه.|Drag to look around. Tap an object to walk to it.'),'soft');
  const row=add(p,'div','','row');add(row,'button',t('پێشوو|السابق|Previous'),'',()=>{at=(at+99)%100;draw();walk();focus()});add(row,'button',t('دواتر|التالي|Next'),'go',()=>{at=(at+1)%100;draw();walk();focus()});
  const map=add(p,'div','','map');map.setAttribute('role','group');map.setAttribute('aria-label',t('نەخشەی ژوورەکان|خريطة الغرف|Room map'));
  rooms.forEach((r,k)=>{const b=add(map,'button','','',()=>{at=k*10;draw();walk();focus()});add(b,'b',t(r));add(b,'small',digits(k*10+1)+'–'+digits(k*10+10));b.setAttribute('aria-pressed',String((at/10|0)===k))});
  add(add(p,'div','','row'),'button',t('گەڕانەوە بۆ یاری|العودة إلى اللعبة|Back to the game'),'',()=>{set.room=at/10|0;leave()})
 },
 place(p){
  const x=run[n];bar(p,n+1,run.length);add(p,'small',digits(n+1)+' / '+digits(run.length)+' · '+t(rooms[x.s/10|0]));
  const h=heading(p,'');add(h,'span',place(x.s));add(h,'i','+');add(h,'span',label(x),'item').dir='auto';
  add(p,'p',t('وێنەیەک دروست بکە کە هەردووکیانی تێدا بێت. |كوّن صورة تجمع الاثنين. |Make one picture with both. ')+t(hints[(n+x.s)%hints.length]),'soft');
  const row=add(p,'div','','row');if(n)add(row,'button',t('گەڕانەوە|رجوع|Back'),'',()=>{n--;draw();palace.setItem(null);walk(false,showItem);focus()});
  add(row,'button',n+1<run.length?t('بینیم، دواتر|تخيّلتها، التالي|I see it, next'):t('بینیم، تەواو|تخيّلتها، انتهيت|I see it, finish'),'go',forward);add(p,'button',t('وازهێنان|خروج|Quit'),'quiet',leave)
 },
 ready(p){
  heading(p,t('ئێستا نۆرەی بیرهێنانەوەیە|حان وقت الاستذكار|Now recall them'));add(p,'p',t('چاوت دابخە و لە مێشکتدا بەناو ژوورەکاندا بڕۆ. پاشان لێرە هەمان ڕێگا بگرە.|أغمض عينيك وامشِ في الغرف بخيالك، ثم اسلك الطريق نفسه هنا.|Close your eyes and walk through the rooms in your mind. Then take the same path here.'));
  const row=add(p,'div','','row');add(row,'button',t('دەستپێکردنی بیرهێنانەوە|ابدأ الاستذكار|Start recall'),'go',()=>recall());add(row,'button',t('جارێکی تر سەیری بکە|راجعها مرة أخرى|See them again'),'',()=>begin(run))
 },
 recall(p){
  const x=run[n],done=picked!==null||marks[n]!==undefined;bar(p,n+(done?1:0),run.length);add(p,'small',digits(n+1)+' / '+digits(run.length)+' · '+t(rooms[x.s/10|0]));
  heading(p,t('چی لە لای «{}» بوو؟|ماذا كان عند «{}»؟|What was at the {}?').replace('{}',i===2?place(x.s).toLowerCase():place(x.s)));
  if(byHeart(x)){
   if(!open)add(p,'p',t('سەرەتا بە دەنگ وەڵامەکەت بڵێ.|قل جوابك بصوت مسموع أولاً.|Say your answer aloud first.'),'soft');
   if(!open)add(add(p,'div','','row'),'button',t('وەڵامەکە پیشان بدە|أظهر الإجابة|Show the answer'),'go',()=>{open=true;showItem();draw();focus()});
   else{add(p,'p',(x.w!==undefined?words[x.w].e+' ':'')+label(x),'answer').dir='auto';const row=add(p,'div','','row');add(row,'button',t('لەبیرم بوو|تذكّرتها|I remembered'),'go',()=>{mark(true);forward()});add(row,'button',t('لەبیرم نەبوو|لم أتذكرها|I forgot'),'',()=>{mark(false);forward()})}
  }else{
   const grid=add(p,'div','','answers');
   options.forEach((o,k)=>{const b=add(grid,'button','','',()=>{picked=k;mark(o===x);showItem();draw();$('next').focus({preventScroll:true})});if(o.w!==undefined)add(b,'span',words[o.w].e).setAttribute('aria-hidden','true');add(b,'b',label(o));if(done){b.disabled=true;if(o===x)b.className='right';else if(k===picked)b.className='wrong'}});
   if(done){const r=add(p,'p',(marks[n]?t('ڕاستە! |صحيح! |Correct! '):t('وەڵامی ڕاست: |الإجابة الصحيحة: |The answer: '))+label(x),marks[n]?'yes':'no');r.setAttribute('role','status');const b=add(add(p,'div','','row'),'button',n+1<run.length?t('دواتر|التالي|Next'):t('ئەنجامەکەم|نتيجتي|My result'),'go',forward);b.id='next'}
  }
  add(p,'button',t('وازهێنان|خروج|Quit'),'quiet',leave)
 },
 result(p){
  const right=marks.filter(Boolean).length,miss=run.filter((_,k)=>!marks[k]);
  heading(p,digits(right)+' / '+digits(run.length));bar(p,right,run.length);
  add(p,'p',!miss.length?t('هەموویت لەبیر بوو! جاری داهاتوو ژمارەیەکی زیاتر تاقی بکەرەوە.|تذكّرتها كلها! جرّب عدداً أكبر في المرة القادمة.|You remembered them all! Try a longer list next time.'):t('باشە. ئەوانەی لەبیرت چوون، وێنەیەکی سەیرتریان بۆ دروست بکە.|جيد. كوّن صورة أغرب لما نسيته.|Good work. Make a stranger picture for the ones you missed.'));
  if(miss.length){const u=add(p,'ul','','missed');for(const x of miss.slice(0,100)){const li=add(u,'li',digits(x.s+1)+' · '+place(x.s)+' ← ');if(i===2)li.textContent=li.textContent.replace('←','→');add(li,'b',(x.w!==undefined?words[x.w].e+' ':'')+label(x)).dir='auto'}}
  const row=add(p,'div','','row');if(miss.length)add(row,'button',t('تەنها ئەوانە دووبارە بکەرەوە|راجع هذه فقط|Practise only these'),'go',()=>begin(miss));
  add(row,'button',t('یاریی نوێ|لعبة جديدة|New game'),miss.length?'':'go',leave);
  const box=add(p,'div','','saved');
  if(graded){
   add(box,'b','🔁 '+t('پێداچوونەوەی داهاتوو دوای {} ڕۆژ|المراجعة القادمة بعد {} يوم|Next review in {} days').replace('{}',digits(graded.days)).replace(' 1 days',' 1 day'));
   add(box,'small',graded.set.last>=80?t('زۆربەیت لەبیر بوو، بۆیە ماوەکە درێژتر دەبێت.|تذكّرت أغلبها، لذلك تطول المدة.|You remembered most of it, so the gap grows.'):t('ئەمجارە زووتر دەگەڕێتەوە. هەوڵدان بۆ بیرهێنانەوە خۆی یادەوەرییەکە بەهێز دەکات.|ستعود أقرب هذه المرة. محاولة التذكّر نفسها تقوّي الذاكرة.|It comes back sooner this time. Trying to recall strengthens the memory by itself.'));
   const a=add(box,'a',t('هەموو پێداچوونەوەکان|كل المراجعات|All reviews'));a.href='gym.html?lang='+langs[i]+'#review';
  }else{
   add(box,'b',t('سبەی چەندت لەبیر دەمێنێت؟|كم ستتذكر غداً؟|How much will you still know tomorrow?'));add(box,'small',t('ئەم لیستە لەم وێبگەڕەدا پاشەکەوت بکە. سبەی، پاشان دوای ٣، ٧، ٢١ و ٦٠ ڕۆژ خۆت تاقی دەکەیتەوە. کەسانی تری ئەم ئامێرە دەتوانن بیبینن.|احفظ هذه القائمة في هذا المتصفح. تختبر نفسك غداً، ثم بعد ٣ و٧ و٢١ و٦٠ يوماً. قد يراها من يستخدم هذا الجهاز.|Save this list in this browser. Test yourself tomorrow, then after 3, 7, 21 and 60 days. Others using this device could see it.'));
   const b=add(box,'button',t('پاشەکەوتی بکە و بیرم بخەرەوە|احفظها وذكّرني|Save it and remind me'),'',()=>{const ok=store();b.disabled=ok;b.textContent=ok?t('✓ پاشەکەوت کرا|✓ تم الحفظ|✓ Saved'):Box.all().length>=Box.MAX?t('٣٠ لیستت هەیە. سەرەتا یەکێک بسڕەوە.|لديك ٣٠ قائمة. احذف واحدة أولاً.|You have 30 lists. Delete one first.'):t('پاشەکەوت نەکرا|تعذّر الحفظ|Could not save')})
  }
 }
};
function draw(){
 root.lang=langs[i];root.dir=i===2?'ltr':'rtl';
 document.querySelectorAll('nav button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));b.onclick=()=>{i=j;history.replaceState(null,'','?lang='+langs[i]);palace.relabel();draw();showItem()}});
 $('home').href=['./','ar.html','en.html'][i];$('title').textContent=t('کۆشکی بیرەوەری|قصر الذاكرة|Memory Palace');document.title=$('title').textContent+' · Agaii';
 $('intro').textContent=t('١٠ ژوور، ١٠٠ وێستگە. وشە، ژمارە یان وانەکانت لە شوێنێک دابنێ کە بتوانیت بگەڕێیتەوە بۆی.|١٠ غرف و١٠٠ محطة. ضع الكلمات أو الأرقام أو دروسك في مكان يمكنك العودة إليه.|10 rooms, 100 stations. Put words, numbers or your lessons in places you can walk back to.');
 $('tip').textContent=t('ئەمە ڕاهێنانێکە بۆ لەبیرکردنی لیست. تاقیکردنەوەی پزیشکی نییە و چارەسەری کێشەی بیرەوەری ناکات.|هذا تمرين لحفظ القوائم. ليس اختباراً طبياً ولا يعالج مشكلات الذاكرة.|This is practice for remembering lists. It is not a medical test and does not treat memory problems.');
 const s=mode==='tour'||mode==='home'||!run[n]?at:run[n].s;$('where').textContent=t(rooms[s/10|0]);
 $('scene').setAttribute('role','img');$('scene').setAttribute('aria-label',t(rooms[s/10|0])+' · '+digits(s+1)+' '+place(s));
 const big=$('game').classList.contains('big');$('full').textContent=big?'✕':'⛶';$('full').setAttribute('aria-label',big?t('داخستنی شاشەی تەواو|إغلاق ملء الشاشة|Close full screen'):t('شاشەی تەواو|ملء الشاشة|Full screen'));
 if(!palace.ok){$('nogl').hidden=false;$('scene').hidden=true;$('nogl').textContent=t('ئەم ئامێرە وێنەی سێ ڕەهەندی پیشان نادات، بەڵام دەتوانیت بە وشە یاری بکەیت.|لا يعرض هذا الجهاز الرسوم ثلاثية الأبعاد، لكن يمكنك اللعب بالكلمات.|This device can’t show 3D, but you can still play with words.')}
 const p=$('panel');p.replaceChildren();views[mode](p);p.scrollTop=0
}
function big(on){$('game').classList.toggle('big',on);root.classList.toggle('locked',on);draw()}
$('full').onclick=()=>big(!$('game').classList.contains('big'));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('game').classList.contains('big'))big(false);
 if(mode==='tour'&&!/TEXTAREA|SELECT|INPUT/.test(e.target.tagName)&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){at=(at+(e.key==='ArrowRight'?1:99))%100;draw();walk()}
});
// A link from the review page opens that list straight away
const asked=sets().find(x=>location.hash==='#review-'+x.id);if(asked)recall(asked.data,asked.id);else draw()
})();
