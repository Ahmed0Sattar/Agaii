(()=>{
const n=({ar:1,en:2})[new URLSearchParams(location.search).get('lang')]||0;
const t=s=>s.split('|')[n],el=id=>document.getElementById(id),root=document.documentElement;
root.lang=['ckb','ar','en'][n];root.dir=n===2?'ltr':'rtl';
try{const p=localStorage.getItem('agaii-theme');root.dataset.palette=p;root.classList.toggle('dark',p==='midnight'||p==='dark')}catch{}
const home=['./','ar.html','en.html'][n],room=el('room');
el('return').href=el('back').href=home;el('return').textContent=t('گەڕانەوە بۆ ئاگایی|العودة إلى الدليل|Back to Agaii');
el('heading').textContent=document.title=t('تاقیگەی دەروونناسی|مختبر علم النفس|Psychology lab');
el('notice').textContent=t('بۆ فێربوونە. دەستنیشانکردنی نەخۆشی یان پێوانەی زیرەکی نییە. ئەنجامەکان پاشەکەوت ناکرێن.|للتعلّم فقط. لا يشخّص الأمراض ولا يقيس الذكاء. لا تُحفظ النتائج.|For learning only. These activities don’t diagnose conditions or measure intelligence. Results aren’t saved.');
const ids=['brain','vision','memory','attention','rule','choice'],names=['مێشک|الدماغ|Brain','هەڵەی بینین|خدع بصرية|Illusions','بیرەوەری|الذاكرة|Memory','سەرنج|الانتباه|Attention','بیرکردنەوە|التفكير|Thinking','بڕیاردان|القرارات|Decisions'];
el('tabs').innerHTML=ids.map((id,i)=>'<a href="#'+id+'">'+t(names[i])+'</a>').join('');
const btn=(s,fn,parent,cl='')=>{let b=document.createElement('button');b.textContent=s;b.className=cl;b.onclick=fn;parent.append(b);return b};
const source=(url,label)=>'<a class="source" target="_blank" rel="noreferrer" href="'+url+'">'+label+' ↗</a>';
const again=t('دووبارە|إعادة|Try again'),next=t('دواتر|التالي|Next'),start=t('دەست پێ بکە|ابدأ|Start');
function brain(){
 const regions=[
 ['بەشی پێشەوە|الفص الجبهي|Frontal lobe','بۆ پلاندانان و جووڵەی بەئەنقەست گرنگە. پێش ئەوەی تۆپەکە لێ بدەیت، بڕیار دەدەیت بۆ کوێی بنێریت.|يساهم في التخطيط والحركة الإرادية. قبل ضرب الكرة تختار أين سترسلها.|Helps plan actions and direct voluntary movement. Before hitting a ball, you choose where to send it.'],
 ['بەشی سەرەوە|الفص الجداري|Parietal lobe','لە هەستکردن بە بەرکەوتن و شوێندا بەشدارە. چۆن هەست بە دەسکی ڕاکێتەکەت دەکەیت؟|يساعد على معالجة اللمس والمكان. كيف تشعر بمقبض المضرب في يدك؟|Helps process touch and spatial information. How does the handle of a racket feel in your hand?'],
 ['بەشی لاوەکی|الفص الصدغي|Temporal lobe','لە دەنگ و بیرەوەریدا بەشدارە. گوێت لە دەنگی تۆپەکە دەبێت و دەیناسیتەوە.|يساهم في السمع والذاكرة. تسمع صوت ارتداد الكرة وتتعرّف عليه.|Contributes to hearing and memory. You hear the bounce of a ball and recognize the sound.'],
 ['بەشی دواوە|الفص القذالي|Occipital lobe','زانیاریی بینین شیدەکاتەوە. ڕەنگ و شێوەی تۆپەکە لەبەرچاو بگرە.|يعالج المعلومات البصرية. فكّر بلون الكرة وشكلها.|Processes visual information. Think about the color and outline of the ball.'],
 ['مێشکۆڵە|المخيخ|Cerebellum','لە ڕێکخستنی جووڵەدا بەشدارە، وەک کات و وردیی لێدانی تۆپی سەر مێز.|يساعد في تنسيق الحركة، مثل توقيت ضربة تنس الطاولة ودقّتها.|Helps coordinate movement, including the timing and precision of a table tennis shot.'],
 ['قەدی مێشک|جذع الدماغ|Brainstem','لە ڕێکخستنی هەناسەدان و لێدانی دڵدا بەشدارە، تەنانەت کاتێک سەرنجت لەسەر یارییەکەیە.|يساهم في تنظيم التنفّس ونبض القلب حتى حين تركّز على اللعب.|Helps regulate breathing and heart rate while your attention is on the game.']
 ];
 const colors=['#65d5cb','#f7b664','#bb9afb','#ff8d91','#73bcfb','#efce99'];
 const label=t('مۆدێلی سێ ڕەهەندیی مێشک|نموذج دماغ ثلاثي الأبعاد|3D brain model');
 room.innerHTML='<div class="anatomy"><div class="model"><canvas width="620" height="500" role="img" aria-label="'+label+'"></canvas><div class="row" id="turn"></div><p>'+t('بۆ سووڕاندن ڕایبکێشە. دەست لە بەشێک بدە.|اسحب للتدوير والمس منطقة لاختيارها.|Drag to rotate. Tap a region to explore it.')+'</p></div><div><h2>'+label+'</h2><p>'+t('مۆدێلێکی سادەکراوە. سنوورەکان نزیکەیین و بەشەکان پێکەوە کار دەکەن.|الحدود تقريبية في هذا النموذج المبسّط. تعمل المناطق معاً.|This simplified model shows approximate boundaries. Regions work together.')+'</p><div id="areas"></div><div class="note" id="region" aria-live="polite"></div>'+source('https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-know-your-brain','NIH · Know Your Brain')+'</div></div>';
 const choose=(i,tap=false)=>{model.mark(i,tap);[...el('areas').children].forEach((b,k)=>b.setAttribute('aria-pressed',i===k));el('region').innerHTML='<h3>'+t(regions[i][0])+'</h3><p>'+t(regions[i][1])+'</p>'};
 const model=brainView(room.querySelector('canvas'),colors,choose);
 regions.forEach(([name],i)=>{const b=btn(t(name),()=>choose(i),el('areas'));let dot=document.createElement('i');dot.style.background=colors[i];b.prepend(dot)});
 [-1,0,1].forEach((v,i)=>btn(['↶',t('سەرەتا|إعادة الضبط|Reset'), '↷'][i],()=>model.turn(v*.55),el('turn')).setAttribute('aria-label',t(['سووڕاندن بۆ چەپ|دوران لليسار|Rotate left','سەرەتا|إعادة الضبط|Reset','سووڕاندن بۆ ڕاست|دوران لليمين|Rotate right'][i])));
 choose(0)
}
function view(title,intro){
 const bar=room.querySelector('.submenu');room.innerHTML='<div><h2>'+t(title)+'</h2><p>'+t(intro)+'</p><div id="demo"></div><div id="actions" class="row"></div><div id="feedback" role="status"></div><div id="follow" class="row"></div></div>';if(bar)room.prepend(bar)
}
const more=LabMore({t,n,btn,view,source,again,next,el});
function route(){
 more.stop();const i=Math.max(0,ids.indexOf(location.hash.slice(1)));
 [...el('tabs').children].forEach((a,k)=>{if(i===k&&k<ids.length)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 [...el('langs').children].forEach((a,k)=>{a.hash=ids[i];if(k===n)a.setAttribute('aria-current','page')});
 room.replaceChildren();[brain,more.vision,more.memory,more.attention,more.rule,more.choice][i]();
}
window.onhashchange=route;window.onpagehide=()=>more.stop();
window.addEventListener('pageshow',e=>{if(e.persisted)route()});
route()
})();
