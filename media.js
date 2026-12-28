(()=>{
const root=document.documentElement,n=['ckb','ar','en'].indexOf(root.lang),t=s=>s.split('|')[n],$=id=>document.getElementById(id),studio=$('studio'),home=['./','ar.html','en.html'][n];
try{const v=localStorage.getItem('agaii-theme');root.dataset.palette=v;root.classList.toggle('dark',v==='midnight'||v==='dark')}catch{}
$('heading').textContent=t('دەنگ و چیرۆک|صوت وقصص|Listen & explore');$('notice').textContent=t('پۆدکاست، چیرۆک و ڕاهێنان بە سۆرانی. شوێنی گوێگرتنەکەت تەنها لەم ئامێرەدا دەمێنێتەوە.|بودكاست وقصص وتمارين. موضع الاستماع يبقى على جهازك فقط.|Podcasts, stories and exercises. Your listening position stays on this device only.');
$('return').href=$('back').href=home;$('return').textContent=t('گەڕانەوە بۆ ئاگایی|العودة إلى الدليل|Back to Agaii');
const simLink=document.getElementById('simLink')||document.createElement('a');simLink.id='simLink';simLink.className='source';simLink.style.cssText='display:inline-flex;margin-inline-end:16px;min-height:44px;align-items:center';simLink.href='conversations.html?lang='+root.lang;simLink.textContent=['ڕاهێنانی گفتوگۆ','تدريب على الحوار','Conversation practice'][['ckb','ar','en'].indexOf(root.lang)];$('notice').after(simLink);
const keys=['storiesAudio','explain','relax','senses','quiz','games','podcast'],labels=['چیرۆک|قصص|Stories','ڕوونکردنەوە|شروحات|Animations','پشوودان|استرخاء|Relax','هەستەکان|الحواس|Grounding','ڕاست یان هەڵە|صح أم خطأ|Quiz','یاری|ألعاب|Games','پۆدکاست|بودكاست|Podcasts'];
$('tabs').innerHTML=keys.map((k,j)=>'<a href="#'+k+'">'+t(labels[j])+'</a>').join('');
if(!n)$('tabs').prepend($('tabs').lastElementChild);
const btn=(id,label,fn,cls='')=>{const b=document.createElement('button');b.textContent=label;b.className=cls;b.onclick=fn;$(id).append(b);return b};
const next=t('دواتر|التالي|Next'),again=t('سەرلەنوێ|إعادة|Restart'),pause=t('ڕاگرتن|إيقاف مؤقت|Pause'),play=t('دەستپێکردن|ابدأ|Start'),more=t('زیاتر بخوێنەوە|اقرأ المزيد|Read more');
let timer,context,gain,utter,player,halt=()=>{};
const speech=window.speechSynthesis;
function stop(){
 clearInterval(timer);player?.pause();player=null;
 if(utter){utter=null;speech.cancel()}
 if(context){context.close();context=null}gain=null;halt();halt=()=>{}
}
function layout(){
 studio.innerHTML='<div class="spread"><div><div id="picture"></div><div id="under"></div></div><div id="side"></div></div>'
}
function scene(k,phase=0){
 const night=k===2||k===5||k===6,c=night?'#182743':k===1?'#a5d9cb':'#a9dcec',base=night?'#41597c':'#ffdda9';
 const dots=Array.from({length:26},(_,j)=>'<circle cx="'+(j*89%600)+'" cy="'+(j*47%150)+'" r="'+(1+j%2)+'" fill="white"/>').join('');
 const house='<path fill="#ffecbd" d="M222 148H378V275H222Z"/><path fill="#954f46" d="M190 156L299 74L410 156Z"/><path d="M284 210H318V275H284Z" fill="#224359"/><path d="M242 174h26v28h-26zM334 174h26v28h-26z" fill="#ffad4d"/>';
 const symbols=[
 '<rect x="244" y="72" width="112" height="202" rx="21" fill="#14364f"/><rect x="251" y="83" width="98" height="173" rx="14" fill="#fff3db"/><path fill="#188986" d="M263 115h72v48h-13v14l-17-14h-42Z"/><path stroke="#fff" stroke-width="4" d="M275 131h48m-48 12h35"/>',
 '<path fill="#0d4d59" d="M166 269Q177 120 273 211L289 270Z"/><circle cx="229" cy="155" r="36" fill="#874e39"/><path fill="#ed9a51" d="M307 270Q354 123 430 238L439 270Z"/><circle cx="377" cy="162" r="34" fill="#bf7251"/><path fill="#fff" d="M249 52h103v55h-70l-18 16v-16h-15Z"/><path stroke="#174156" stroke-width="7" stroke-linecap="round" d="M275 79h1m21 0h1m21 0h1"/>',
 '<path fill="#fff5d9" stroke="#185570" stroke-width="6" d="M300 151Q237 109 153 132V255Q232 236 300 275Q366 236 447 255V132Q373 109 300 151V275Z"/><path d="M180 167l88 10m-88 18 88 10m64-28 88-10m-88 38 88-10" stroke="#78b4af" stroke-width="8"/>',
 '<g fill="#225672"><circle cx="185" cy="151" r="26"/><path d="M141 237Q142 175 185 185Q228 175 229 237Z"/><circle cx="409" cy="151" r="26"/><path d="M365 237Q366 175 409 185Q452 175 453 237Z"/></g><g transform="translate('+(phase===1?75:0)+' 0)"><circle cx="300" cy="142" r="26" fill="#bc6247"/><path fill="#bc6247" d="M256 237Q257 171 300 178Q343 171 344 237Z"/></g>',
 '<circle cx="300" cy="173" r="92" fill="#fff5dc"/><path d="M233 162a68 68 0 0 1 123-28l-29-4m29 4 2-32M366 183a68 68 0 0 1-123 28l29 4m-29-4-2 32" fill="none" stroke="#106874" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>',
 '<circle cx="300" cy="167" r="94" fill="#fff4ce" stroke="#304963" stroke-width="9"/><path d="M300 161V98" stroke="#20475e" stroke-width="10" transform="rotate('+(phase*95)+' 300 167)"/><path d="M300 167L342 187" stroke="#d47746" stroke-width="11"/>',
 house];
 $('picture').innerHTML='<svg class="art" viewBox="0 0 600 350" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+base+'"/></linearGradient></defs><rect fill="url(#sky)" width="600" height="350"/>'+(night?dots:'')+'<circle cx="480" cy="83" r="45" fill="'+(night?'#fff3c7':'#ffba6b')+'"/><path d="M0 200L132 90L284 205L414 120L600 211V350H0" fill="#648b98"/><path d="M0 242Q132 142 322 236T600 188V350H0" fill="#346f77"/><path d="M0 304Q282 204 600 280V350H0Z" fill="#153f53"/><g id="subject">'+symbols[k]+'</g><path d="M0 315Q122 265 341 305T600 280V350H0Z" fill="#0c3448"/></svg>';
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const s=$('subject');s.style.transformOrigin='300px 173px';
 s.animate([{transform:'translateY(6px) scale(.96)'},{transform:'translateY(0) scale(1)'}],{duration:700,easing:'ease-out'});
 if(k===4)s.animate([{transform:'rotate(0)'},{transform:'rotate(180deg)'}],{duration:2400,easing:'ease-in-out',fill:'forwards'});
 if(k===5)s.querySelector('path').animate([{transform:'rotate('+phase*95+'deg)'},{transform:'rotate('+(phase*95+85)+'deg)'}],{duration:3500,fill:'forwards'}).effect.target.style.transformOrigin='300px 167px'
 }
}
const arabic=[
'أرسلت رسالة صباحاً. بعد ست ساعات لا ردّ. تفكّر أن صديقك غاضب منك. جرّب أن تروي القصة مرتين. أولاً، صِف فقط ما تستطيع كاميرا تسجيله. أرسلت رسالة ولم يصل رد بعد. الآن أضف ما تخيلته. صديقي غاضب مني. هل تسمع الفرق؟ ربما هو مشغول، وربما حدث شيء. يمكنك ترك الأمر مفتوحاً حتى تسأل. ماذا كانت كاميرتك سترى اليوم؟',
'يقول صديق إن يومه كان سيئاً. لديك بالفعل ثلاث أفكار لحل المشكلة. قبل طرح أول فكرة اسأل، هل تحب أن أستمع إليك أم نفكر بحلّ معاً؟ إن طلب أن تستمع فقط، ضع هاتفك جانباً وامنحه وقتاً. ثم أعد بصياغتك شيئاً سمعته. يبدو أنك شعرت بأنهم استبعدوك. هل فهمتك جيداً؟ اترك له الكلمة الأخيرة.',
'تجلس للدراسة والصفحة مفتوحة، لكن ذهنك في قاعة الامتحان. ماذا لو رسبت؟ خذ ورقة واكتب سؤالاً تستطيع الإجابة عنه خلال خمس دقائق. ما أول فكرة في الصفحة؟ اقرأ فقرة، وأغلق الكتاب واشرحها بكلماتك. افتح الكتاب من جديد. ما الذي فاتك؟ الآن لديك نقطة محدّدة تبدأ منها.'
];
function stories(j=0){
 stop();layout();scene(j);
 const names=['نامەیەکی بێ وەڵام|رسالة بلا رد|An unanswered message','گوێ بگرم یان یارمەتیت بدەم؟|أستمع أم أساعد؟|Listen or help?','یەکەم هەنگاوی خوێندن|أول خطوة للدراسة|Starting to study'];
 const ep=episodes[j],script=[ep[3],arabic[j],ep[2]][n];
 const english='<audio controls preload="none" dir="ltr" src="listen'+j+'.mp3"></audio><small>'+t('دەنگی دەستکرد بە ئینگلیزی|صوت اصطناعي بالإنجليزية|English synthetic narration')+'</small>';
 $('under').innerHTML='<div id="local" class="row"></div>'+(n===2?english:'<details class="recall17"><summary>'+t('گوێگرتن بە ئینگلیزی|الاستماع بالإنجليزية|Listen')+'</summary>'+english+'</details>');
 player=$('under').querySelector('audio');
 $('side').innerHTML='<div class="stack" id="tracks"></div><div id="captions">'+script+'</div><a class="source" href="'+home+'#'+ep[1]+'">'+more+'</a>';
 names.forEach((name,k)=>{const b=btn('tracks',t(name),()=>stories(k));b.setAttribute('aria-pressed',k===j);b.insertAdjacentHTML('afterbegin','<span>0'+(k+1)+'</span>')});
 if(n===2)return;
 const label=t('گوێگرتن بە سۆرانی|استمع بالعربية|Listen');
 function voices(){
  if(utter)return;
  $('local').replaceChildren();const v=speech?.getVoices().find(x=>x.localService&&x.lang.toLowerCase().split(/[-_]/)[0]===root.lang);
  if(!v)return;
  const b=btn('local',label,()=>{if(utter){utter=null;speech.cancel();b.textContent=label;return}
   player.pause();const u=new SpeechSynthesisUtterance(script);u.voice=v;u.lang=v.lang;utter=u;
   u.onend=()=>{if(utter===u){utter=null;b.textContent=label}};u.onerror=()=>{if(utter===u){utter=null;b.textContent=none}};
   b.textContent=t('وەستان|توقف|Stop');speech.speak(u)
  });
  player.onplay=()=>{if(utter){utter=null;speech.cancel();b.textContent=label}}
 }
 voices();speech?.addEventListener('voiceschanged',voices);halt=()=>speech?.removeEventListener('voiceschanged',voices)
}
const lessons=[
['social','نیگەرانیی کۆمەڵایەتی|القلق الاجتماعي|Social anxiety','پێش دیدار، سارا نیگەرانە لەوەی خەڵک چۆن حوکمی لەسەر دەدەن.|قبل اللقاء تقلق سارة من حكم الناس عليها.|Before meeting friends, Sara worries about being judged.','لە کاتی دیداردا لە ترسی هەڵەکردن بەشداری ناکات.|خلال اللقاء تتجنّب سارة الحديث خوفاً من الخطأ.|During the conversation she holds back, afraid of making a mistake.','دوای دیدارەکەش بیر لە قسەکانی دەکاتەوە. ئەگەر نیگەرانی ژیانت سنووردار دەکات داوای پشتگیری بکە.|بعد اللقاء تراجع ما قالته. اطلب الدعم إذا كان القلق يحدّ من حياتك.|Later she replays her words. If worry limits your daily life, consider seeking support.'],
['ocd','وەسواس و کرداری ناچاری|الوسواس القهري|The OCD cycle','بیرێکی نەخوازراو دووبارە دەبێتەوە. «دەرگاکەم داخست؟»|تتكرّر فكرة مزعجة. هل أغلقت الباب؟|An unwanted thought keeps returning. Did I lock the door?','کەسەکە هەست بە ناچاری دەکات چەند جارێک بپشکنێت.|يشعر الشخص بأنه مضطر لفحص القفل مراراً.|The person feels driven to check the lock repeatedly.','ئارامییەکە ڕەنگە کاتی بێت و نیگەرانی بگەڕێتەوە. پشکنین بە تەنها بەڵگەی وەسواس نییە.|قد تكون الراحة مؤقتة ويعود القلق. التحقق وحده لا يثبت التشخيص.|Relief can be temporary and doubt may return. Checking alone does not establish a diagnosis.'],
['insomnia','بێخەوی|الأرق|Insomnia','شەوە و ئارام بە زەحمەت خەوی لێ دەکەوێت.|حلّ الليل ويجد آرام صعوبة في النوم.|At night, Aram struggles to fall asleep.','هەندێک شەو چەند جار هەڵدەستێت و بە زەحمەت دەخەوێتەوە.|يستيقظ أحياناً مراراً ويصعب عليه العودة للنوم.|Some nights he wakes repeatedly and finds it hard to get back to sleep.','بە ڕۆژ ماندووە. ئەگەر کێشەکە بەردەوامە و ژیانت تێکدەدات ڕاوێژ بە پزیشک بکە.|يشعر بالتعب نهاراً. استشر طبيباً إذا استمرّت المشكلة وأثّرت في حياتك.|He feels tired during the day. If sleep problems persist and disrupt daily life, speak with a clinician.']
];
function explain(j=0){
 stop();layout();const lesson=lessons[j];let k=0;
 $('side').innerHTML='<div class="stack" id="topics9"></div><div class="read"><small id="page"></small><p id="caption" role="status"></p></div><div class="row" id="actions"></div><a class="source" href="'+home+'#'+lesson[0]+'">'+more+'</a>';
 lessons.forEach((r,h)=>btn('topics9',t(r[1]),()=>explain(h)).setAttribute('aria-pressed',j===h));
 function draw(){scene(j+3,k);$('page').textContent=(k+1)+' / 3';$('caption').textContent=t(lesson[k+2]);forward.textContent=k===2?again:next}
 function quiet(){clearInterval(timer);timer=null;auto.textContent=play}
 const auto=btn('actions',play,()=>{if(timer)return quiet();if(k===2)k=0;draw();auto.textContent=pause;timer=setInterval(()=>{k++;draw();if(k===2)quiet()},6500)},'go');
 const forward=btn('actions',next,()=>{quiet();k=(k+1)%3;draw()});quiet();draw()
}
let mixerNodes=null;
function stopMixer(){
 if(mixerNodes){try{mixerNodes.ctx.close()}catch{}mixerNodes=null}
}
function ensureMixer(levels){
 if(!mixerNodes){
  const Ctx=window.AudioContext||window.webkitAudioContext;
  const ctx=new Ctx();ctx.resume();
  const master=ctx.createGain();master.gain.value=.85;master.connect(ctx.destination);
  const rate=ctx.sampleRate,len=rate*10;
  const makeBuf=kind=>{
   const buf=ctx.createBuffer(2,len,rate);
   for(let ch=0;ch<2;ch++){
    const d=buf.getChannelData(ch);let low=0,slow=0,brown=0;
    for(let a=0;a<len;a++){
     const x=Math.random()*2-1,s=a/rate;
     low+=.16*(x-low);slow+=.02*(x-slow);
     brown=(brown+.02*x)/1.02;
     if(kind===0)d[a]=.22*x+.34*low; // Rain
     else if(kind===1)d[a]=(low+1.2*slow)*(.57+.3*Math.sin(s*Math.PI/3)+.1*Math.cos(s*Math.PI/1.5)); // Ocean
     else if(kind===2)d[a]=slow*1.35; // Forest
     else d[a]=Math.max(-1,Math.min(1,brown*3.4)); // Brown Noise (Focus/ADHD)
    }
    if(kind===0||kind===2){
     for(let a=0;a<(kind===0?220:6);a++){
      const at=Math.floor(Math.random()*rate*9.6),f=kind===0?700+Math.random()*1600:1800+Math.random()*700,dur=kind===0?.02:.25;
      for(let j=0;j<rate*dur&&at+j<len;j++){
       const x=j/rate;d[at+j]+=.06*Math.sin(2*Math.PI*(f*x+340*x*x))*Math.sin(Math.PI*x/dur)**2;
      }
     }
    }
   }
   return buf;
  };
  const gains=[0,1,2,3].map(kind=>{
   const g=ctx.createGain();g.gain.value=0;g.connect(master);
   const src=ctx.createBufferSource();src.buffer=makeBuf(kind);src.loop=true;src.connect(g);src.start();
   return g;
  });
  mixerNodes={ctx,master,gains};
 }
 mixerNodes.gains.forEach((g,k)=>g.gain.setTargetAtTime((levels[k]||0)/100,mixerNodes.ctx.currentTime,.08));
}
function relax(){
 layout();scene(6);
 let duration=180,remaining=180,running=false,deadline;
 let levels=[35,0,0,20]; // Rain + Brown Noise default
 const layers=[
  'باران|مطر|Rain',
  'شەپۆلی دەریا|أمواج البحر|Ocean waves',
  'دارستان|غابة|Forest',
  'دەنگی قاوەیی (سەرنج)|ضوضاء بنية (تركيز)|Brown noise (Focus)'
 ];
 const presets=[
  ['خەو|نوم|Sleep',[45,25,0,20]],
  ['خوێندن و سەرنج|دراسة وتركيز|Study & Focus',[15,0,0,55]],
  ['ئارامیی قووڵ|هدوء عميق|Deep Calm',[25,35,30,10]],
  ['بێدەنگ|صمت|Silence',[0,0,0,0]]
 ];
 const cues=['دانیشە و شوێنی پێکانت هەست پێ بکە.|اجلس براحة ولاحظ موضع قدميك.|Settle comfortably and notice where your feet rest.','بە ئاسایی هەناسە بدە، بەبێ فشار.|تنفّس بطبيعتك دون إجبار.|Let your breath move naturally, without forcing it.','ئەگەر ئاسوودەیت شانەکانت شل بکە.|أرخِ كتفيك إن كان ذلك مريحاً.|Let your shoulders soften if that feels comfortable.','گوێ لە دەنگە ئارامەکان بگرە.|استمع للأصوات الهادئة.|Notice the calm layers of sound.','سەرنج بدە ڕەنگێک لە دەوروبەرت.|لاحظ لوناً حولك.|Find one color around you.','بە هێواشی سەرنجت بگەڕێنەوە بۆ ژوورەکە.|أعد انتباهك برفق إلى الغرفة.|Gently bring your attention back to the room.'];
 $('side').innerHTML=
  '<h2>'+t('تێکەڵکەری دەنگی ئارام|مازج الأصوات الهادئة|Ambient Sound Mixer')+'</h2>'+
  '<small>'+t('دەنگەکان تێکەڵ بکە بۆ خەو، خوێندن یان ئارامبوونەوە. ١٠٠٪ بێ ئینتەرنێت کار دەکات.|امزج الأصوات للنوم أو الدراسة أو الهدوء. يعمل ١٠٠٪ دون إنترنت.|Blend calm offline soundscapes for sleep, studying, or relaxation.')+'</small>'+
  '<div class="mix-presets" id="presets"></div>'+
  '<div class="mix-grid" id="mixGrid"></div>'+
  '<div class="row" id="lengths"></div>'+
  '<div class="row" id="actions"></div>'+
  '<small id="warn"></small>';
 $('under').innerHTML='<div class="read"><b dir="ltr" class="big" id="clock"></b><p role="status" id="cueText"></p></div>';

 function syncAudio(){
  const active=running&&levels.some(v=>v>0);
  if(!active){stopMixer();return}
  try{ensureMixer(levels);$('warn').textContent=''}
  catch{$('warn').textContent=t('دەنگ بەردەست نییە|الصوت غير متاح|Audio unavailable')}
 }
 function drawSliders(){
  const grid=$('mixGrid');grid.replaceChildren();
  layers.forEach((lbl,k)=>{
   const row=document.createElement('div');row.className='mix-row';
   const name=document.createElement('b');name.textContent=t(lbl);
   const inp=document.createElement('input');inp.type='range';inp.min='0';inp.max='80';inp.value=String(levels[k]);
   const val=document.createElement('span');val.textContent=levels[k]+'%';
   inp.oninput=()=>{levels[k]=Number(inp.value);val.textContent=levels[k]+'%';if(running)syncAudio()};
   row.append(name,inp,val);grid.append(row);
  });
 }
 function draw(){
  $('clock').textContent=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');
  const cue=remaining?t(cues[Math.floor((duration-remaining)/10)%6]):t('تەواو بوو|انتهت الجلسة|Session complete');
  if($('cueText').textContent!==cue)$('cueText').textContent=cue;
  toggle.textContent=running?pause:remaining===duration?play:remaining?t('بەردەوامبوون|متابعة|Resume'):again;
  [...$('lengths').children].forEach((b,j)=>b.setAttribute('aria-pressed',duration===[60,180,300,900,1500][j]));
 }
 function freeze(){running=false;clearInterval(timer);syncAudio();draw()}
 presets.forEach(([lbl,vals])=>btn('presets',t(lbl),()=>{levels=vals.slice();drawSliders();if(running)syncAudio()}));
 for(const min of [1,3,5,15,25])btn('lengths',min+' '+t('خولەک|د|min'),()=>{duration=remaining=min*60;freeze()});
 const toggle=btn('actions',play,()=>{
  if(running)return freeze();
  if(!remaining)remaining=duration;
  deadline=performance.now()+remaining*1000;running=true;syncAudio();draw();
  timer=setInterval(()=>{remaining=Math.max(0,Math.ceil((deadline-performance.now())/1000));if(!remaining)freeze();else draw()},200);
 },'go');
 btn('actions',again,()=>{remaining=duration;freeze()});
 drawSliders();draw();
 halt=()=>{stopMixer()}
}
function exercise(quiz){
 layout();let j=0,score=0;
 const quizRows=[
 ['ڕێکوپێکی هەمیشە نیشانەی وەسواسە.|حب الترتيب يعني دائماً وجود الوسواس القهري.|Liking order always means OCD.',false,'حەز بە ڕێکوپێکی بەس نییە بۆ دەستنیشانکردن.|حب النظام وحده لا يكفي للتشخيص.|A preference for order alone cannot establish a diagnosis.','ocd'],
 ['کەمبوونەوەی چێژ دەکرێت نیشانەی خەمۆکی بێت.|فقدان المتعة قد يكون من علامات الاكتئاب.|Losing interest can be a sign of depression.',true,'هەندێک کەس چێژی کەمتر لە چالاکییەکان وەردەگرن.|قد تقلّ المتعة في الأنشطة المعتادة.|Activities a person used to enjoy may feel less rewarding.','depression'],
 ['ADHD تەنها لە منداڵانە.|اضطراب نقص الانتباه وفرط الحركة يصيب الأطفال فقط.|Only children have ADHD.',false,'دەتوانێت تا گەورەساڵی بەردەوام بێت.|قد يستمر إلى سن البلوغ وما بعدها.|Symptoms can persist into adulthood.','adhd'],
 ['تەنها ماوەی خەو کوالێتی دیاری دەکات.|مدة النوم وحدها تحدّد جودته.|Hours alone determine sleep quality.',false,'بەئاگاهاتنەوەی دووبارەش گرنگە.|تكرار الاستيقاظ مهم أيضاً.|Repeated awakenings also matter.','sleep'],
 ['هەندێک نیگەرانی ئاساییە.|بعض القلق طبيعي.|Some worry is normal.',true,'ماوە و کاریگەری لەسەر ژیان گرنگن.|المدة والأثر على الحياة مهمان.|Duration and impact on daily life matter.','anxiety'],
 ['گوێگرتن بەبێ ئامۆژگاری دەتوانێت یارمەتی بدات.|الاستماع دون نصائح قد يساعد.|Listening without giving advice can help.',true,'بپرسە چی پێویستە.|اسأل عن نوع الدعم المطلوب.|Ask what support the person wants.','relations']
 ];
 const senses=['٥ شت کە دەیبینیت|خمسة أشياء تراها|Five things you see','٤ شت کە هەستی پێ دەکەیت|أربعة أشياء تلمسها|Four textures you feel','٣ دەنگ کە دەیبیستیت|ثلاثة أصوات تسمعها|Three sounds you hear','٢ بۆن کە هەستی پێ دەکەیت|رائحتان تلاحظهما|Two scents you notice','١ تام کە هەستی پێ دەکەیت|مذاق واحد تلاحظه|One taste you notice'];
 const total=quiz?6:5;
 function draw(){
 scene(j%3);$('side').innerHTML='<small>'+Math.min(j+1,total)+' / '+total+'</small><h2 id="question"></h2><div class="row" id="actions"></div><p role="status" id="reply"></p><div class="row" id="advance"></div>';
 if(j===total){$('question').textContent=quiz?score+' / 6':t('تەواو بوو|انتهى التمرين|Complete');btn('actions',again,()=>{j=score=0;draw()});return}
 const advance=()=>{j++;draw()};
 if(!quiz){$('question').textContent=t(senses[j]);$('reply').textContent=t('ئەگەر بۆت نەگونجا تێپەڕە.|تجاوز ما لا يناسبك.|Skip any step that feels uncomfortable or unavailable.');btn('actions',next,advance,'go');return}
 const [ask,correct,why,id]=quizRows[j];$('question').textContent=t(ask);
 for(const answer of [true,false])btn('actions',answer?t('ڕاست|صح|True'):t('هەڵە|خطأ|False'),()=>{
 for(const b of $('actions').children)b.disabled=true;
 if(answer===correct)score++;
 $('reply').textContent=(answer===correct?t('دروستە. |صحيح. |Correct. '):t('نا. |غير صحيح. |Not quite. '))+t(why);
 btn('advance',next,advance,'go');$('advance').insertAdjacentHTML('beforeend','<a class="source" href="'+home+'#'+id+'">'+more+'</a>')
 })
 }draw()
}
const pods=[
 [5,"پێش ئەوەی بڵێیت بەڵێ|قبل أن تقول نعم|Before you say yes","هاوڕێیەکت پێت دەڵێت، ئەمشەو دەتوانیت یارمەتیم بدەیت؟ هێشتا بیرت لە کارەکانی خۆت نەکردووەتەوە، کە دەڵێیت بەڵێ. جارێکی تر، کەمێک کات بە خۆت بدە. بڵێ، با سەیری بەرنامەکەم بکەم، تا کاتژمێر شەش وەڵامت دەدەمەوە. ئەگەر ئەمشەو نەتتوانی، دەتوانیت بڵێیت، ئەمشەو کاتم نییە، بەڵام سبەی نیو کاتژمێرم هەیە. ئەگەر سبەیش کاتت نییە، پێویست ناکات بەڵێن بدەیت.","يسألك صديق إن كنت تستطيع مساعدته الليلة. تقول نعم قبل أن تتذكر التزاماتك. في المرة القادمة، امنح نفسك وقتاً. قل له «دعني أراجع جدولي وأرد عليك بحلول السادسة». إذا لم تستطع الليلة، يمكنك أن تقول «لست متفرغاً الليلة، لكن لدي نصف ساعة غداً». وإن لم يكن لديك وقت غداً أيضاً، فلا داعي لأن تعده بذلك.","A friend asks for help tonight. You say yes before you’ve thought about your own plans. Next time, give yourself a moment. Try “Let me check my schedule. I’ll get back to you by six.” If tonight won’t work, you could say “I can’t tonight, but I have half an hour tomorrow.” If tomorrow is full too, you can leave out that offer.","چۆن کات بۆ بیرکردنەوە داوا دەکەیت؟|كيف تطلب مهلة للتفكير؟|How could you ask for time to think?","با بەرنامەکەم ببینم، تا شەش وەڵامت دەدەمەوە.|دعني أراجع جدولي وأرد عليك بحلول السادسة.|Let me check my schedule. I’ll get back to you by six.","sorani0.mp3"],
 [1,"سوپاس بۆ چی؟|شكراً على ماذا؟|Thanks for what?","ئەمڕۆ کێ کارێکی بچووکی بۆ کردی؟ ڕەنگە هاوڕێیەکت لە وانەدا شوێنێکی بۆ گرتبیت. دەتوانیت تەنها بڵێیت سوپاس. بەڵام ئەم جارە دوو شت زیاد بکە. چی کرد؟ چ سوودێکی بۆ تۆ هەبوو؟ بۆ نموونە، سوپاس کە شوێنت بۆ گرتم. کاتێک درەنگ گەیشتم، زوو دانیشتم و توانیم گوێ لە وانەکە بگرم. ئێستا نۆرەی تۆیە. دەتەوێت سوپاسی کێ بکەیت؟","من قدّم لك خدمة صغيرة اليوم؟ ربما حجز لك صديق مقعداً في المحاضرة. يمكنك أن تكتفي بكلمة شكراً. جرّب هذه المرة إضافة شيئين. ماذا فعل؟ وكيف أفادك؟ مثلاً «شكراً لأنك حجزت لي مقعداً. وصلت متأخراً واستطعت أن أجلس فوراً وأتابع المحاضرة». الآن دورك. من تريد أن تشكر؟","Who did something small for you today? Maybe a friend saved you a seat in class. You could simply say thanks. This time, add two details. What did they do? How did it help? “Thanks for saving me a seat. I arrived late and could sit down straight away and follow the lecture.” Your turn. Who would you like to thank?","کام دوو وردەکاری زیاد دەکەیت؟|ما التفصيلان اللذان تضيفهما؟|Which two details can you add?","چی کرد و چۆن یارمەتیت دا.|ماذا فعل وكيف ساعدك.|What they did and how it helped you.","sorani1.mp3"],
 [2,"تەنها یەک دێڕ|سطر واحد فقط|Just one line","دەتەوێت ڕاپۆرتێک بنووسیت، بەڵام هەر سەیری پەڕە سپییەکە دەکەیت. با کارەکە بچووک بکەینەوە. ئەگەر هاوڕێیەکت بپرسێت، ڕاپۆرتەکەت لەسەر چییە، چی پێ دەڵێیت؟ هەمان وەڵام بنووسە. بۆ نموونە، دەمەوێت بزانم قوتابیان لە کاتی پشوودا چی دەکەن. ئێستا یەک دێڕت هەیە. دەتوانیت دواتر بیگۆڕیت. ئەگەر ئامادەیت، پرسیارێکی تر لە ژێری بنووسە.","تريد كتابة تقرير وتظل تحدّق في الصفحة البيضاء. لنصغّر المهمة. لو سألك صديق عن موضوع تقريرك، ماذا ستقول؟ اكتب إجابتك كما هي. مثلاً «أريد أن أعرف ماذا يفعل الطلاب في الاستراحة». أصبح لديك سطر يمكنك تعديله لاحقاً. إن كنت مستعداً، اكتب تحته سؤالاً آخر.","You want to write a report, but you keep staring at a blank page. Let’s make the task smaller. If a friend asked what your report was about, what would you say? Write that answer down. “I want to know what students do during breaks.” Now you have one line. You can edit it later. If you’re ready, add another question underneath.","بۆ یەکەم دێڕ چی دەنووسیت؟|ماذا تكتب في السطر الأول؟|What could go on the first line?","ئەو وەڵامەی بە هاوڕێیەکەتی دەدەیت، بە وشەی خۆت.|إجابتك لصديقك بكلماتك أنت.|Your answer to your friend, in your own words.","sorani2.mp3"],
 [6,"بیرکردنەوەی زۆر لە نیوەشەودا|كثرة التفكير منتصف الليل|Overthinking at 2 AM","کاتژمێر دووی شەوە و مێشکت لەسەر شتێکی کۆن یان خەمی سبەی ناوەستێت. مێشک لە تاریکیدا هەوڵ دەدات کێشەکان چارەسەر بکات، بەڵام ماندووە و هەموو شتێک گەورەتر دەبینێت. کاغەزێک یان تێبینیی مۆبایل بکەرەوە و بە سێ وشە خەمەکە بنووسە. بە خۆت بڵێ: ئەمەم تۆمار کرد؛ بەیانی کاتژمێر ١٠ بۆ ١٥ خولەک بیری لێ دەکەمەوە. ئێستا کاتی چارەسەر نییە، کاتی پشوودانە.","الساعة الثانية فجراً وعقلك لا يتوقف عن إعادة الماضي أو القلق بشأن الغد. الدماغ المتعب يضخّم المشكلات ليلاً. افتح ورقة أو ملاحظة قصيرة واكتب ما يقلقك في ثلاث كلمات فقط، ثم قل لنفسك: «سجّلت هذا الأمر؛ سأفكر فيه غداً العاشرة لمدة ١٥ دقيقة». الآن وقت الراحة لا الحلول.","It is 2 AM and your mind keeps replaying old scenes or worrying about tomorrow. A tired brain magnifies problems in the dark. Jot the worry down in three words on paper and tell yourself: “It’s safely written down; I will give it 15 minutes tomorrow at 10 AM.” Night is for rest, not solving.","کەی باشترین کاتە بۆ بیرکردنەوە لە خەمەکان؟|متى يكون أفضل وقت لمراجعة ما يقلقك؟|When is the best time to review a worry?","لە ڕۆژدا و لە کاتێکی دیاریکراودا (وەک ١٥ خولەک بەیانی)، نەک لەسەر جێگای خەو.|نهاراً في وقت محدد (مثل ١٥ دقيقة صباحاً)، لا على السرير.|During the daytime in a scheduled 15-minute window, not in bed.",null],
 [3,"ترس لە قسەی خەڵک|الخوف من كلام الناس|Fear of people’s judgment","لە کۆمەڵگاکەماندا زۆرجار بڕیارەکانمان بە پرسیاری «خەڵک چی دەڵێن؟» گرێ دەدەین. بەڵام لە دەروونناسیدا دیاردەیەک هەیە بە ناوی کاریگەریی تیشکی سەرنج (Spotlight Effect): ئێمە وا دەزانین چاوی هەمووان لەسەر هەڵە بچووکەکانمانە، لە کاتێکدا زۆربەی خەڵک سەرقاڵی خەم و ژیانی خۆیانن. پێش ئەوەی بەهۆی ترسی حوکمی خەڵک لە هەنگاوێکی باش پاشگەز ببیتەوە، بپرسە: دوای ساڵێک، بۆچوونی کێ بەڕاستی گرنگە؟","في مجتمعنا نربط قراراتنا أحياناً بسؤال «ماذا سيقول الناس؟». لكن علم النفس يوضح «تأثير الأضواء»: نظن أن الجميع يراقبون تفاصيلنا الصغيرة، بينما أغلب الناس منشغلون بحياتهم وهمومهم. قبل أن تتراجع عن خطوة نافعة بسبب الخوف من الحكم، اسأل نفسك: بعد سنة، رأي من يهمني فعلاً؟","It is easy to let “What will people say?” run our choices. Psychology calls this the Spotlight Effect: we feel everyone is watching our small flaws, when most people are busy with their own worries. Before holding back from a healthy choice, ask yourself: a year from now, whose opinion truly matters?","کاریگەریی تیشکی سەرنج (Spotlight Effect) چییە؟|ما هو تأثير الأضواء؟|What is the Spotlight Effect?","ئەو هەستەی کە وا دەزانین خەڵک زۆر زیاتر لە ڕاستی سەرنجی هەڵە و ڕەفتارەکانمان دەدەن.|شعورنا بأن الناس يلاحظون أخطاءنا وتفاصيلنا أكثر بكثير مما يحدث في الواقع.|Overestimating how much other people notice or focus on our small mistakes.",null],
 [6,"ئامادەکاریی ٥ خولەک بۆ خەوی ئارام|٥ دقائق للتهيؤ لنوم هادئ|5-Minute Bedtime Wind-Down","چاوەکانت بە نەرمی دابخە یان سەیری شوێنێکی تاریک بکە. شەویلگەت شل بکە — زۆرجار بێ ئەوەی بزانین ددانەکانمان توند دەکەین. ئێستا شانەکانت بەرەو خوارەوە شل بکە. هەناسەیەک بە لووت بکێشە بۆ ٤ چرکە و بە هێواشی بۆ ٦ چرکە بیدەرەوە. لەگەڵ هەر هەناسەدەرکردنێکدا، قورسایی ڕۆژەکەت بسپێرە بە جێگاکە. ئەمڕۆت تەواو بوو؛ هیچ کارێکت نەماوە بۆ ئەمشەو.","أغمض عينيك برفق. أرخِ فكّك ولسانك — غالباً ما نشدّ أسناننا دون أن نشعر. أنزل كتفيك للأسفل. خذ شهيقاً هادئاً لأربع ثوانٍ وزفيراً بطيئاً لست ثوانٍ. مع كل زفير، اترك ثقل اليوم للسرير. لقد انتهى يومك؛ لا توجد مهمة مطلوبة منك الليلة.","Softly close your eyes. Unclench your jaw — we often hold tension there without realizing. Drop your shoulders away from your ears. Inhale gently for 4 seconds, exhale slowly for 6 seconds. With each exhale, let the weight of the day sink into the mattress. Today is done; nothing else is required of you tonight.","زۆرجار لە کوێی جەستەماندا گرژی دەمێنێتەوە بەبێ ئەوەی بزانین؟|أين تلاحظ التوتر في جسدك قبل النوم؟|Where do we often hold hidden tension at night?","لە شەویلگە و شانەکاندا — شلکردنەوەیان پەیامی ئارامی بۆ مێشک دەنێرێت.|في الفك والكتفين — إرخاؤهما يرسل إشارة أمان للدماغ.|In the jaw and shoulders — softening them signals safety to the nervous system.",null]
];

const POD_KEY='agaii.podcast.v1';
function loadPod(){try{const d=JSON.parse(localStorage.getItem(POD_KEY)||'{}');return {done:Array.isArray(d.done)?d.done:[],pos:d.pos&&typeof d.pos==='object'?d.pos:{},days:Array.isArray(d.days)?d.days:[]}}catch{return {done:[],pos:{},days:[]}}}
function savePod(st){
 const td=Math.floor(Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())/86400000);
 if(!st.days.includes(td))st.days.push(td);
 st.days=st.days.filter(x=>x>td-90);
 try{localStorage.setItem(POD_KEY,JSON.stringify(st))}catch{}
}

let podSleepTimer=null,podRainOn=false;
function podcast(j=0){
 stop();clearTimeout(podSleepTimer);podRainOn=false;stopMixer();layout();
 const st=loadPod();
 const [art,title,ckb,ar,en,question,answer,mp3]=pods[j];
 scene(art);
 $('under').innerHTML='<div id="listen17"></div><div class="stack" id="list17"></div>';
 $('side').innerHTML=
  '<small>Agaii · 0'+(j+1)+' / 0'+pods.length+'</small>'+
  '<h2 id="ep17" tabindex="-1">'+t(title)+'</h2>'+
  '<p class="script17">'+[ckb,ar,en][n]+'</p>'+
  (n?'<details class="recall17"><summary lang="ckb" dir="rtl">دەقی سۆرانی</summary><p class="script17" lang="ckb" dir="rtl">'+ckb+'</p></details>':'')+
  '<aside class="recall17"><b>'+t(question)+'</b><details><summary>'+t('وەڵام ببینە|اعرض الإجابة|Reveal answer')+'</summary><p>'+t(answer)+'</p></details></aside>';

 pods.forEach((row,m)=>{
  const doneBadge=st.done.includes(m)?' ✓':'';
  const b=btn('list17',(row[7]?'🎧 ':'📖 ')+t(row[1])+doneBadge,()=>{if(m!==j){podcast(m);$("ep17").focus({preventScroll:true});studio.scrollIntoView({block:'start'})}});
  b.setAttribute('aria-pressed',String(m===j));
 });

 const box=$('listen17');
 const bar=document.createElement('div');bar.className='pod-bar';
 const statusLine=document.createElement('small');statusLine.setAttribute('role','status');

 if(mp3){
  box.innerHTML='<audio controls preload="metadata" dir="ltr" src="'+mp3+'"></audio><small>'+t('دەنگی سۆرانی · پێشکەوتن بە خۆکاری پاشەکەوت دەبێت|صوت بالسورانية · يُحفظ موضع الاستماع تلقائياً|Sorani narration · playback position auto-saves')+'</small>';
  player=box.firstChild;player.setAttribute('aria-label',t(title));
  if(Number.isFinite(st.pos[j])&&st.pos[j]>2){
   player.addEventListener('loadedmetadata',()=>{if(st.pos[j]<player.duration-2)player.currentTime=st.pos[j]},{once:true});
  }
  player.addEventListener('timeupdate',()=>{
   if(player.currentTime>1){const cur=loadPod();cur.pos[j]=Math.floor(player.currentTime);savePod(cur)}
  });
  player.addEventListener('ended',()=>{
   const cur=loadPod();if(!cur.done.includes(j))cur.done.push(j);cur.pos[j]=0;savePod(cur);
   statusLine.textContent=t('✓ گوێت لەم ئەڵقەیە گرت.|✓ أكملت هذه الحلقة.|✓ Episode completed.');
   if(j+1<pods.length){const more=document.createElement('button');more.type='button';more.className='pod-pill';more.textContent=t('ئەڵقەی دواتر: |الحلقة التالية: |Next episode: ')+t(pods[j+1][1]);more.onclick=()=>{podcast(j+1);$('ep17').focus({preventScroll:true});studio.scrollIntoView({block:'start'})};statusLine.append(' ',more)}
  });
  player.onerror=()=>{box.querySelector('small').textContent=t('دەنگ بەردەست نییە. دەقەکە بخوێنەوە.|تعذر تشغيل الصوت. يمكنك قراءة النص.|Audio unavailable. You can still read the script.')};

  const skipBack=document.createElement('button');skipBack.type='button';skipBack.className='pod-pill';skipBack.textContent='-15s';
  skipBack.onclick=()=>{player.currentTime=Math.max(0,player.currentTime-15)};
  const skipFwd=document.createElement('button');skipFwd.type='button';skipFwd.className='pod-pill';skipFwd.textContent='+15s';
  skipFwd.onclick=()=>{player.currentTime=Math.min(player.duration||player.currentTime+15,player.currentTime+15)};

  const speeds=[0.8,1,1.25,1.5];let spIdx=1;
  const speedBtn=document.createElement('button');speedBtn.type='button';speedBtn.className='pod-pill';speedBtn.textContent='1×';
  speedBtn.onclick=()=>{spIdx=(spIdx+1)%speeds.length;player.playbackRate=speeds[spIdx];speedBtn.textContent=speeds[spIdx]+'×'};

  const sleepOpts=[0,5,10,20];let slIdx=0;
  const sleepBtn=document.createElement('button');sleepBtn.type='button';sleepBtn.className='pod-pill';
  const syncSleep=()=>sleepBtn.textContent=sleepOpts[slIdx]?('🌙 '+sleepOpts[slIdx]+t(' خولەک| د|m')):t('🌙 تایمەری خەو|🌙 مؤقّت نوم|🌙 Sleep timer');
  syncSleep();
  sleepBtn.onclick=()=>{
   clearTimeout(podSleepTimer);slIdx=(slIdx+1)%sleepOpts.length;syncSleep();
   if(sleepOpts[slIdx]){
    podSleepTimer=setTimeout(()=>{player?.pause();stopMixer();podRainOn=false;rainBtn.setAttribute('aria-pressed','false');statusLine.textContent=t('تایمەری خەو دەنگەکەی وەستاند. شەوشاد.|أوقف مؤقّت النوم الصوت. تصبح على خير.|Sleep timer paused playback. Rest well.')},sleepOpts[slIdx]*60000);
   }
  };
  bar.append(skipBack,skipFwd,speedBtn,sleepBtn);
 }else{
  box.innerHTML='<small>'+t('ئەم ئەڵقەیە بۆ خوێندنەوەیە. هێشتا دەنگی بۆ تۆمار نەکراوە.|هذه الحلقة للقراءة. لا يوجد تسجيل صوتي لها بعد.|This episode is for reading. It has no recording yet.')+'</small>';
  const markBtn=document.createElement('button');markBtn.type='button';markBtn.className='pod-pill';
  markBtn.setAttribute('aria-pressed',String(st.done.includes(j)));
  markBtn.textContent=st.done.includes(j)?t('✓ تەواو کراوە|✓ مكتملة|✓ Completed'):t('تەواوم کرد|أكملتها|Mark complete');
  markBtn.onclick=()=>{
   const cur=loadPod();
   if(!cur.done.includes(j))cur.done.push(j);
   savePod(cur);markBtn.setAttribute('aria-pressed','true');
   markBtn.textContent=t('✓ تەواو کراوە|✓ مكتملة|✓ Completed');
   statusLine.textContent=t('✓ لە ڕۆژژمێری دارستانی ئاگایی تۆمار کرا.|✓ تم التسجيل في تقدمك.|✓ Saved to your Agaii Garden progress.');
  };
  bar.append(markBtn);
 }

 const rainBtn=document.createElement('button');rainBtn.type='button';rainBtn.className='pod-pill';
 rainBtn.setAttribute('aria-pressed','false');
 rainBtn.textContent=t('🌧 دەنگی باران لە پاشبنەما|🌧 مطر في الخلفية|🌧 Rain bed');
 rainBtn.onclick=()=>{
  podRainOn=!podRainOn;
  rainBtn.setAttribute('aria-pressed',String(podRainOn));
  if(podRainOn){try{ensureMixer([22,0,0,10])}catch{podRainOn=false}}
  else stopMixer();
 };
 const rssLink=document.createElement('a');rssLink.className='pod-pill';rssLink.href='podcast.xml';rssLink.target='_blank';rssLink.rel='noopener noreferrer';rssLink.textContent=t('بۆ ئەپی پۆدکاست (RSS)|لتطبيق البودكاست (RSS)|For podcast apps (RSS)');
 bar.append(rainBtn,rssLink);
 box.append(bar,statusLine);
 halt=()=>{clearTimeout(podSleepTimer);stopMixer();podRainOn=false};
}
function route(){
 stop();stopMixer();timer=null;const id=location.hash.slice(1),episode=Number(/^episode-([1-9]\d*)$/.exec(id)?.[1]),k=episode<=pods.length?6:Object.hasOwn(gameGuide.items,id)?5:keys.includes(id)?keys.indexOf(id):n?0:6;
 [...$('tabs').children].forEach(a=>{if(keys[k]===a.hash.slice(1))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 [...$('langs').children].forEach((a,j)=>{a.hash=k===5||episode?id:keys[k];if(n===j)a.setAttribute('aria-current','page')});
 studio.hidden=k===5;$('games').hidden=k!==5;
 if(k===5&&!$('games').querySelector('.arc-banner')){
  const b=document.createElement('div');b.className='arc-banner';
  b.innerHTML='<div><b>🧩 '+t('نوێ: یاریگەی مێشک (پەیوەندیی ئەمڕۆ + تەڵەی بیرکردنەوە CBT + سترۆپ)|جديد: ساحة العقل (لغز اليوم + فخاخ التفكير CBT + سباق ستروب)|New: Mind Arcade (Daily Connections + CBT Thought Traps + Stroop Sprint)')+'</b></div><a href="arcade.html?lang='+root.lang+'">'+t('کردنەوەی یاریگەی مێشک ←|افتح ساحة العقل ←|Open Mind Arcade →')+'</a>';
  $('games').prepend(b);
 }
 gameGuide.visit(id);studio.replaceChildren();
 if(k===6)podcast(episode?episode-1:0);else if(k!==5)[stories,explain,relax,()=>exercise(false),()=>exercise(true)][k]();
}
window.addEventListener('hashchange',route);window.addEventListener('pagehide',()=>{stop();stopMixer()});window.addEventListener('pageshow',e=>{if(e.persisted)route()});route()
})();
