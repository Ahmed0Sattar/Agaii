(()=>{
const root=document.documentElement,n=['ckb','ar','en'].indexOf(root.lang),t=s=>s.split('|')[n],$=id=>document.getElementById(id),studio=$('studio'),home=['./','ar.html','en.html'][n];
try{const v=localStorage.getItem('agaii-theme');root.dataset.palette=v;root.classList.toggle('dark',v==='midnight'||v==='dark')}catch{}
$('heading').textContent=t('دەنگ و چیرۆک|صوت وقصص|Listen & explore');$('notice').textContent=t('چیرۆک، ڕاهێنان و یاری بۆ فێربوون. ئەنجامەکان پاشەکەوت ناکرێن.|قصص وتمارين وألعاب للتعلّم. لا تُحفظ النتائج.|Stories, exercises and games for learning. Results are not saved.');
$('return').href=$('back').href=home;$('return').textContent=t('گەڕانەوە بۆ ئاگایی|العودة إلى الدليل|Back to Agaii');
const simLink=document.getElementById('simLink')||document.createElement('a');simLink.id='simLink';simLink.className='source';simLink.style.cssText='display:inline-flex;margin-inline-end:16px;min-height:44px;align-items:center';simLink.href='conversations.html?lang='+root.lang;simLink.textContent=['ڕاهێنانی گفتوگۆ','تدريب على الحوار','Conversation practice'][['ckb','ar','en'].indexOf(root.lang)];$('notice').after(simLink);
const keys=['storiesAudio','explain','relax','senses','quiz','games','podcast'],labels=['چیرۆک|قصص|Stories','ڕوونکردنەوە|شروحات|Animations','پشوودان|استرخاء|Relax','هەستەکان|الحواس|Grounding','ڕاست یان هەڵە|صح أم خطأ|Quiz','یاری|ألعاب|Games','پۆدکاست|بودكاست|Podcasts'];
$('tabs').innerHTML=keys.map((k,j)=>'<a href="#'+k+'">'+t(labels[j])+'</a>').join('');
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
 $('under').innerHTML='<audio controls preload="none" dir="ltr" src="listen'+j+'.mp3"></audio><small>'+t('دەنگی دەستکرد بە ئینگلیزی|صوت اصطناعي بالإنجليزية|English synthetic narration')+'</small><div id="local" class="row"></div>';
 player=$('under').querySelector('audio');
 $('side').innerHTML='<div class="stack" id="tracks"></div><div id="captions">'+script+'</div><a class="source" href="'+home+'#'+ep[1]+'">'+more+'</a>';
 names.forEach((name,k)=>{const b=btn('tracks',t(name),()=>stories(k));b.setAttribute('aria-pressed',k===j);b.insertAdjacentHTML('afterbegin','<span>0'+(k+1)+'</span>')});
 if(n===2)return;
 const label=t('گوێگرتن بە سۆرانی|استمع بالعربية|Listen'),none=t('دەنگی سۆرانی لەم ئامێرەدا بەردەست نییە.|الصوت العربي غير متاح على هذا الجهاز.|Voice unavailable');
 function voices(){
  if(utter)return;
  $('local').replaceChildren();const v=speech?.getVoices().find(x=>x.localService&&x.lang.toLowerCase().split(/[-_]/)[0]===root.lang);
  if(!v){$('local').textContent=none;return}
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
function sound(type,volume){
 if(context){context.close();context=null;gain=null}
 if(!type)return;
 const c=context=new (window.AudioContext||window.webkitAudioContext)();c.resume();
 gain=c.createGain();gain.gain.value=0;gain.gain.linearRampToValueAtTime(volume/100,c.currentTime+.35);gain.connect(c.destination);
 const rate=c.sampleRate,buffer=c.createBuffer(2,rate*12,rate);
 for(let ch=0;ch<2;ch++){
 const data=buffer.getChannelData(ch);let low=0,slow=0;
 for(let a=0;a<data.length;a++){
 const x=Math.random()*2-1,s=a/rate;
 low+=.16*(x-low);slow+=.02*(x-slow);
 data[a]=type===1?.25*x+.35*low:type===2?(low+1.2*slow)*(.57+.3*Math.sin(s*Math.PI/3)+.1*Math.cos(s*Math.PI/1.5)):slow*1.4
 }
 if(type!==2)for(let a=0;a<(type===1?280:6);a++){
 const at=Math.floor(Math.random()*rate*11.6),f=type===1?700+Math.random()*1700:1800+Math.random()*800,duration=type===1?.02:.27;
 for(let j=0;j<rate*duration;j++){
 const x=j/rate;data[at+j]+=.065*Math.sin(2*Math.PI*(f*x+380*x*x))*Math.sin(Math.PI*x/duration)**2
 }
 }
 }
 const src=c.createBufferSource();src.buffer=buffer;src.loop=true;src.connect(gain);src.start()
}
function relax(){
 layout();scene(6);let duration=60,remaining=60,type=0,running=false,deadline;
 const cues=['دانیشە و شوێنی پێکانت هەست پێ بکە.|اجلس براحة ولاحظ موضع قدميك.|Settle comfortably and notice where your feet rest.','بە ئاسایی هەناسە بدە، بەبێ فشار.|تنفّس بطبيعتك دون إجبار.|Let your breath move naturally, without forcing it.','ئەگەر ئاسوودەیت شانەکانت شل بکە.|أرخِ كتفيك إن كان ذلك مريحاً.|Let your shoulders soften if that feels comfortable.','گوێ لە دەنگێکی نزیک بگرە.|لاحظ صوتاً قريباً.|Notice one sound nearby.','سەرنج بدە ڕەنگێک لە دەوروبەرت.|لاحظ لوناً حولك.|Find one color around you.','بە هێواشی سەرنجت بگەڕێنەوە بۆ ژوورەکە.|أعد انتباهك برفق إلى الغرفة.|Gently bring your attention back to the room.'];
 $('side').innerHTML='<h2>'+t('پشوویەکی کورت|استراحة قصيرة|A short pause')+'</h2><small>'+t('بە دەنگی دەستکرد. ئەگەر نارەحەت بوویت بوەستە.|أصوات محاكاة. توقّف إن شعرت بانزعاج.|Simulated soundscapes. Stop if uncomfortable.')+'</small><div class="row" id="lengths"></div><div class="row" id="sounds"></div><label>'+t('بەرزی دەنگ|مستوى الصوت|Volume')+'<input type="range" id="vol" min="0" max="80" value="22"></label><div class="row" id="actions"></div><small id="warn"></small>';
 $('under').innerHTML='<div class="read"><b dir="ltr" class="big" id="clock"></b><p role="status" id="cueText"></p></div>';
 function tune(){try{sound(running?type:0,$('vol').value)}catch{$('warn').textContent=t('دەنگ بەردەست نییە|الصوت غير متاح|Audio unavailable')}}
 function draw(){
 $('clock').textContent=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');
 const cue=remaining?t(cues[Math.floor((duration-remaining)/10)%6]):t('تەواو بوو|انتهت الجلسة|Session complete');
 if($('cueText').textContent!==cue)$('cueText').textContent=cue;
 toggle.textContent=running?pause:remaining===duration?play:remaining?t('بەردەوامبوون|متابعة|Resume'):again;
 [...$('lengths').children].forEach((b,j)=>b.setAttribute('aria-pressed',duration===[60,180,300][j]));
 [...$('sounds').children].forEach((b,j)=>b.setAttribute('aria-pressed',type===j))
 }
 function freeze(){running=false;clearInterval(timer);tune();draw()}
 for(const min of [1,3,5])btn('lengths',min+' '+t('خولەک|د|min'),()=>{duration=remaining=min*60;freeze()});
 ['بێدەنگ|صمت|Silent','باران|مطر|Rain','شەپۆل|أمواج|Ocean','دارستان|غابة|Forest'].forEach((v,j)=>btn('sounds',t(v),()=>{type=j;tune();draw()}));
 $('vol').oninput=()=>{if(gain)gain.gain.setTargetAtTime($('vol').value/100,context.currentTime,.04)};
 const toggle=btn('actions',play,()=>{if(running)return freeze();if(!remaining)remaining=duration;deadline=performance.now()+remaining*1000;running=true;tune();draw();timer=setInterval(()=>{remaining=Math.max(0,Math.ceil((deadline-performance.now())/1000));if(!remaining)freeze();else draw()},200)},'go');
 btn('actions',again,()=>{remaining=duration;freeze()});draw();
 const blur=()=>{if(document.hidden&&running)freeze()};document.addEventListener('visibilitychange',blur);halt=()=>document.removeEventListener('visibilitychange',blur)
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
const pods=[[5,"پێش ئەوەی بڵێیت بەڵێ|قبل أن تقول نعم|Before you say yes","هاوڕێیەکت پێت دەڵێت، ئەمشەو دەتوانیت یارمەتیم بدەیت؟ هێشتا بیرت لە کارەکانی خۆت نەکردووەتەوە، کە دەڵێیت بەڵێ. جارێکی تر، کەمێک کات بە خۆت بدە. بڵێ، با سەیری بەرنامەکەم بکەم، تا کاتژمێر شەش وەڵامت دەدەمەوە. ئەگەر ئەمشەو نەتتوانی، دەتوانیت بڵێیت، ئەمشەو کاتم نییە، بەڵام سبەی نیو کاتژمێرم هەیە. ئەگەر سبەیش کاتت نییە، پێویست ناکات بەڵێن بدەیت.","يسألك صديق إن كنت تستطيع مساعدته الليلة. تقول نعم قبل أن تتذكر التزاماتك. في المرة القادمة، امنح نفسك وقتاً. قل له «دعني أراجع جدولي وأرد عليك بحلول السادسة». إذا لم تستطع الليلة، يمكنك أن تقول «لست متفرغاً الليلة، لكن لدي نصف ساعة غداً». وإن لم يكن لديك وقت غداً أيضاً، فلا داعي لأن تعده بذلك.","A friend asks for help tonight. You say yes before you’ve thought about your own plans. Next time, give yourself a moment. Try “Let me check my schedule. I’ll get back to you by six.” If tonight won’t work, you could say “I can’t tonight, but I have half an hour tomorrow.” If tomorrow is full too, you can leave out that offer.","چۆن کات بۆ بیرکردنەوە داوا دەکەیت؟|كيف تطلب مهلة للتفكير؟|How could you ask for time to think?","با بەرنامەکەم ببینم، تا شەش وەڵامت دەدەمەوە.|دعني أراجع جدولي وأرد عليك بحلول السادسة.|Let me check my schedule. I’ll get back to you by six."],[1,"سوپاس بۆ چی؟|شكراً على ماذا؟|Thanks for what?","ئەمڕۆ کێ کارێکی بچووکی بۆ کردی؟ ڕەنگە هاوڕێیەکت لە وانەدا شوێنێکی بۆ گرتبیت. دەتوانیت تەنها بڵێیت سوپاس. بەڵام ئەم جارە دوو شت زیاد بکە. چی کرد؟ چ سوودێکی بۆ تۆ هەبوو؟ بۆ نموونە، سوپاس کە شوێنت بۆ گرتم. کاتێک درەنگ گەیشتم، زوو دانیشتم و توانیم گوێ لە وانەکە بگرم. ئێستا نۆرەی تۆیە. دەتەوێت سوپاسی کێ بکەیت؟","من قدّم لك خدمة صغيرة اليوم؟ ربما حجز لك صديق مقعداً في المحاضرة. يمكنك أن تكتفي بكلمة شكراً. جرّب هذه المرة إضافة شيئين. ماذا فعل؟ وكيف أفادك؟ مثلاً «شكراً لأنك حجزت لي مقعداً. وصلت متأخراً واستطعت أن أجلس فوراً وأتابع المحاضرة». الآن دورك. من تريد أن تشكر؟","Who did something small for you today? Maybe a friend saved you a seat in class. You could simply say thanks. This time, add two details. What did they do? How did it help? “Thanks for saving me a seat. I arrived late and could sit down straight away and follow the lecture.” Your turn. Who would you like to thank?","کام دوو وردەکاری زیاد دەکەیت؟|ما التفصيلان اللذان تضيفهما؟|Which two details can you add?","چی کرد و چۆن یارمەتیت دا.|ماذا فعل وكيف ساعدك.|What they did and how it helped you."],[2,"تەنها یەک دێڕ|سطر واحد فقط|Just one line","دەتهەوێت ڕاپۆرتێک بنووسیت، بەڵام هەر سەیری پەڕە سپییەکە دەکەیت. با کارەکە بچووک بکەینەوە. ئەگەر هاوڕێیەکت بپرسێت، ڕاپۆرتەکەت لەسەر چییە، چی پێ دەڵێیت؟ هەمان وەڵام بنووسە. بۆ نموونە، دەمەوێت بزانم قوتابیان لە کاتی پشوودا چی دەکەن. ئێستا یەک دێڕت هەیە. دەتوانیت دواتر بیگۆڕیت. ئەگەر ئامادەیت، پرسیارێکی تر لە ژێری بنووسە.","تريد كتابة تقرير وتظل تحدّق في الصفحة البيضاء. لنصغّر المهمة. لو سألك صديق عن موضوع تقريرك، ماذا ستقول؟ اكتب إجابتك كما هي. مثلاً «أريد أن أعرف ماذا يفعل الطلاب في الاستراحة». أصبح لديك سطر يمكنك تعديله لاحقاً. إن كنت مستعداً، اكتب تحته سؤالاً آخر.","You want to write a report, but you keep staring at a blank page. Let’s make the task smaller. If a friend asked what your report was about, what would you say? Write that answer down. “I want to know what students do during breaks.” Now you have one line. You can edit it later. If you’re ready, add another question underneath.","بۆ یەکەم دێڕ چی دەنووسیت؟|ماذا تكتب في السطر الأول؟|What could go on the first line?","وەڵامەکەت بۆ هاوڕێکەت، بە وشەی خۆت.|إجابتك لصديقك بكلماتك أنت.|Your answer to your friend, in your own words."]];

function podcast(j=0){
 stop();layout();
 const [art,title,ckb,ar,en,question,answer]=pods[j];
 scene(art);
 $('under').innerHTML='<div id="listen17"></div><div class="stack" id="list17"></div>';
 $('side').innerHTML='<small>Agaii · 0'+(j+1)+' / 03</small><h2 id="ep17" tabindex="-1">'+t(title)+'</h2><p class="script17">'+[ckb,ar,en][n]+'</p>'+
 (n?'<details class="recall17"><summary lang="ckb" dir="rtl">دەقی سۆرانی</summary><p class="script17" lang="ckb" dir="rtl">'+ckb+'</p></details>':'')+
 '<aside class="recall17"><b>'+t(question)+'</b><details><summary>'+t('وەڵام ببینە|اعرض الإجابة|Reveal answer')+'</summary><p>'+t(answer)+'</p></details></aside>';
 pods.forEach((row,m)=>{
 const b=btn('list17','0'+(m+1)+' · '+t(row[1]),()=>{if(m!==j){history.replaceState(null,'','#episode-'+(m+1));route();$("ep17").focus({preventScroll:true});studio.scrollIntoView({block:'start'})}});
 b.setAttribute('aria-pressed',String(m===j))
 });
 const box=$('listen17');

 box.innerHTML='<audio controls preload="metadata" dir="ltr" src="sorani'+j+'.mp3"></audio><small>'+t('دەنگی دەستکرد بە سۆرانی|صوت اصطناعي بالسورانية|AI narration in Sorani')+'</small>';
 player=box.firstChild;player.setAttribute('aria-label',t(title));
 player.onerror=()=>{box.lastChild.textContent=t('دەنگ بەردەست نییە. دەقەکە بخوێنەوە.|تعذر تشغيل الصوت. يمكنك قراءة النص.|Audio unavailable. You can still read the script.')};
}
function route(){
 stop();timer=null;const id=location.hash.slice(1),episode=Number(/^episode-([1-9]\d*)$/.exec(id)?.[1]),k=episode<=pods.length?6:Object.hasOwn(gameGuide.items,id)?5:Math.max(0,keys.indexOf(id));
 [...$('tabs').children].forEach((a,j)=>{if(k===j)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 [...$('langs').children].forEach((a,j)=>{a.hash=k===5||k===6?id:keys[k];if(n===j)a.setAttribute('aria-current','page')});
 studio.hidden=k===5;$('games').hidden=k!==5;gameGuide.visit(id);studio.replaceChildren();
 if(k===6)podcast(episode?episode-1:0);else if(k!==5)[stories,explain,relax,()=>exercise(false),()=>exercise(true)][k]();
}
window.addEventListener('hashchange',route);window.addEventListener('pagehide',stop);window.addEventListener('pageshow',e=>{if(e.persisted)route()});route()
})();
