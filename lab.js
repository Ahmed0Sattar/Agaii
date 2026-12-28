(()=>{
const n=({ar:1,en:2})[new URLSearchParams(location.search).get('lang')]||0;
const t=s=>s.split('|')[n],el=id=>document.getElementById(id),root=document.documentElement;
root.lang=['ckb','ar','en'][n];root.dir=n===2?'ltr':'rtl';
try{const p=localStorage.getItem('agaii-theme');root.dataset.palette=p;root.classList.toggle('dark',p==='midnight'||p==='dark')}catch{}
const home=['./','ar.html','en.html'][n],room=el('room');
el('return').href=el('back').href=home;el('return').textContent=t('گەڕانەوە بۆ ئاگایی|العودة إلى الدليل|Back to Agaii');
el('heading').textContent=document.title=t('تاقیگەی دەروونناسی|مختبر علم النفس|Psychology lab');
el('notice').textContent=t('بۆ فێربوونە. دەستنیشانکردنی نەخۆشی یان پێوانەی زیرەکی نییە. ئەنجامەکان پاشەکەوت ناکرێن.|للتعلّم فقط. لا يشخّص الأمراض ولا يقيس الذكاء. لا تُحفظ النتائج.|For learning only. These activities don’t diagnose conditions or measure intelligence. Results aren’t saved.');
const ids=['brain','vision','choice'],names=['مێشک|الدماغ|Brain','هەڵەی بینین|خدع بصرية|Illusions','بڕیاردان|القرارات|Decisions'];
el('tabs').innerHTML=ids.map((id,i)=>'<a href="#'+id+'">'+t(names[i])+'</a>').join('')+'<a href="arena.html?lang='+root.lang+'">'+t('یاریگەی 3D|ألعاب 3D|3D Mind Arena')+'</a><a href="palace.html?lang='+root.lang+'">'+t('کۆشکی 3D|قصر الذاكرة|3D Palace')+'</a>';
const btn=(s,fn,parent,cl='')=>{let b=document.createElement('button');b.textContent=s;b.className=cl;b.onclick=fn;parent.append(b);return b};
const source=(url,label)=>'<a class="source" target="_blank" rel="noreferrer" href="'+url+'">'+label+' ↗</a>';
const again=t('دووبارە|إعادة|Try again'),next=t('دواتر|التالي|Next'),start=t('دەست پێ بکە|ابدأ|Start');
let timer;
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
 room.innerHTML='<div><h2>'+t(title)+'</h2><p>'+t(intro)+'</p><div id="demo"></div><div id="actions" class="row"></div><div id="feedback" role="status"></div><div id="follow" class="row"></div></div>'
}
function vision(i=0){
 view(i?'هێڵەکان|الخطوط|Müller-Lyer':'بازنەکان|الدوائر|Ebbinghaus',i?'کام هێڵی ئاسۆیی درێژترە؟|أي خط أفقي أطول؟|Which horizontal line looks longer?':'کام بازنەی پرتەقاڵی گەورەترە؟|أي دائرة برتقالية تبدو أكبر؟|Which orange circle looks larger?');
 let surround='',target='',proof='';
 if(i){
 target='<path d="M85 55H315 M85 145H315"/>';surround='<path d="M57 27L85 55L57 83M343 27L315 55L343 83M113 117L85 145L113 173M287 117L315 145L287 173"/>';proof='<path stroke="#da692f" stroke-width="2" stroke-dasharray="5 5" d="M85 25V175M315 25V175"/>'
 }else{
 for(const x of [100,300]){
 target+='<circle fill="#f18436" stroke="none" cx="'+x+'" cy="100" r="23"/>';
 for(let j=0;j<6;j++){const a=j*Math.PI/3,d=x===100?65:37;surround+='<circle stroke="none" fill="#34768b" cx="'+(x+d*Math.cos(a))+'" cy="'+(100+d*Math.sin(a))+'" r="'+(x===100?29:8)+'"/>'}
 }
 proof='<path d="M48 77H352 M48 123H352" stroke-width="2" stroke-dasharray="4 5"/>'
 }
 const render=shown=>el('demo').innerHTML='<svg aria-hidden="true" class="scene" viewBox="0 0 400 200" fill="none" stroke="#183957" stroke-width="4" stroke-linecap="round">'+target+(shown?surround:proof)+'</svg>';
 render(true);
 const labels=i?['سەرەوە|الأعلى|Top','خوارەوە|الأسفل|Bottom']:['چەپ|اليسار|Left','ڕاست|اليمين|Right'];
 [...labels,'یەکسانن|متساويان|Equal'].forEach((label,j)=>btn(t(label),()=>{
 el('actions').replaceChildren();render(false);
 el('feedback').textContent=(j===2?t('دروستە. |صحيح. |Correct. '):'')+t(i?'هەردوو هێڵەکە یەک درێژییان هەیە. ئاراستەی تیرەکان دەکرێت بینینمان بگۆڕێت.|الخطّان متساويان. اتجاه الأسهم قد يغيّر إدراك الطول.|Both lines are equal. The fins can change how long they look. The guides line up with both ends.':'هەردوو بازنەکە یەک قەبارەیان هەیە. بازنەکانی دەوروبەر دەکرێت هەستمان بە قەبارە بگۆڕن.|الدائرتان متساويتان. حجم الدوائر المحيطة قد يغيّر إدراكنا للحجم.|Both centers are the same size. The surrounding circles can change how large they appear.');
 let shown=false;const toggle=btn(t('بەراورد|مقارنة|Compare'),()=>{shown=!shown;render(shown);toggle.setAttribute('aria-pressed',shown)},el('follow'));
 btn(next,()=>vision(1-i),el('follow'),'go');el('follow').insertAdjacentHTML('beforeend',source('https://www.illusionsindex.org/i/'+(i?'mueller-lyer':'ebbinghaus-illusion'),'Illusions Index'))
 },el('actions')))
}
function choice(){
 const choices=[t('٩٠ لە ١٠٠ سەرکەوتوون|ينجح ٩٠ من ١٠٠|90 out of 100 succeed'),t('١٠ لە ١٠٠ سەرناکەون|يفشل ١٠ من ١٠٠|10 out of 100 fail')];
 let first=Math.random()<.5?1:0,answers=[];
 function stage(i){
 view('شێوازی خستنەڕوو|أثر التأطير|Framing effect','دوو خول هەمان نرخ و ماوەیان هەیە. کامت هەڵدەبژێریت؟|دورتان بالسعر والمدة نفسيهما. أيهما تختار؟|Two courses cost the same and take the same time. Which would you choose?');
 el('demo').className='options';
 ['A · '+choices[first^i],'B · '+choices[1^first^i],t('جیاوازی نییە|لا فرق|No preference')].forEach((s,k)=>btn(s,()=>{
 answers.push(k);if(!i)return stage(1);
 el('demo').replaceChildren();
 el('feedback').textContent=t('هەڵبژاردنەکانت|اختياراتك|Your choices')+'  '+answers.map(x=>['A','B','–'][x]).join(' → ')+' · '+t('ئەگەر تەنها دوو ئەنجام هەبن، ڕێژەکان یەکسانن. تەنها شێوازی باسکردن گۆڕا. یەک تاقیکردنەوە بۆ حوکمدان بەس نییە.|مع نتيجتين فقط النسب متساوية. تغيّرت صياغة النتيجة وقد يؤثر ذلك في الاختيار. لا تكفي محاولة واحدة للحكم على تحيزك.|With only two possible outcomes the rates are identical. The wording switched sides. Framing can influence a choice, but one trial cannot establish a personal bias.');
 btn(again,choice,el('follow'));el('follow').insertAdjacentHTML('beforeend',source('https://pubmed.ncbi.nlm.nih.gov/7455683/','Tversky & Kahneman · 1981'))
 },el('demo')));
 el('actions').textContent=(i+1)+' / 2'
 }stage(0)
}
function route(){
 clearTimeout(timer);const i=Math.max(0,ids.indexOf(location.hash.slice(1)));
 [...el('tabs').children].forEach((a,k)=>{if(i===k&&k<ids.length)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 [...el('langs').children].forEach((a,k)=>{a.hash=ids[i];if(k===n)a.setAttribute('aria-current','page')});
 room.replaceChildren();[brain,vision,choice][i]();
}
window.onhashchange=route;window.onpagehide=()=>clearTimeout(timer);
window.addEventListener('pageshow',e=>{if(e.persisted)route()});
route()
})();
