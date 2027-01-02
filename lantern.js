/* Night of Lanterns, stage 2: a slow walk through the alley, with a switch for each part of the picture. */
(()=>{
'use strict';
const i=Math.max(0,['ckb','ar','en'].indexOf(new URL(location.href).searchParams.get('lang'))),t=s=>s.split('|')[i],$=s=>document.querySelector(s);
document.documentElement.lang=['ckb','ar','en'][i];document.documentElement.dir=i===2?'ltr':'rtl';
const words={title:'شەوی چراکان|ليلة الفوانيس|Night of Lanterns',intro:'کۆڵانەکە، لە شەوێکی باراناویدا. پەنجەت ڕابکێشە بۆ سەیرکردنی دەوروبەر.|الزقاق في ليلة ماطرة. اسحب بإصبعك لتنظر حولك.|The alley on a rainy night. Drag to look around.',
 labTitle:'چی وێنەکە ڕاستەقینە دەکات؟|ما الذي يجعل الصورة واقعية؟|What makes the picture look real?',labText:'هەر دوگمەیەک بکوژێنەرەوە و جیاوازییەکە ببینە.|أطفئ أي زر وشاهد الفرق.|Switch one off and see the difference.',
 state:'لە قۆناغی دروستکردندایە: قۆناغی ٢ لە ٦. هێشتا یاری نییە؛ تەنها وێنە و ڕووناکییە.|قيد الإنشاء: المرحلة ٢ من ٦. ليست لعبة بعد، بل صورة وإضاءة فقط.|In development: stage 2 of 6. Not a game yet, only picture and light.'};
for(const k in words)$('#'+k).textContent=t(words[k]);document.title=t(words.title)+' · Agaii';
const canvas=$('#view'),note=$('#note'),play=$('#play'),where=$('#where'),big=$('#big'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
canvas.setAttribute('aria-label',t('کۆڵانێکی بەردین لە شەودا، بە چرا و باران|زقاق حجري ليلاً مع فوانيس ومطر|A stone alley at night with lanterns and rain'));where.setAttribute('aria-label',t('شوێن لە کۆڵانەکەدا|الموضع في الزقاق|Place in the alley'));
big.textContent='⛶';big.setAttribute('aria-label',t('پڕ بە شاشە|ملء الشاشة|Full screen'));if(document.fullscreenEnabled)big.onclick=()=>document.fullscreenElement?document.exitFullscreen():$('#stage').requestFullscreen();else big.hidden=true;
note.textContent=t('بەردەکان وێنە دەکێشرێن…|تُرسم الحجارة…|Painting the stones…');
const SW=[['mirror','ڕەنگدانەوە|الانعكاس|Reflections','زەویی تەڕ وەک ئاوێنەیە: هەر چرایەک دوو جار دەبینرێت. شەو بەم شێوەیە ڕووناکتر دەبێت بەبێ چرای زیاتر.|الأرض المبللة مرآة: ترى كل فانوس مرتين، فيضيء الليل بلا مصابيح إضافية.|Wet ground is a mirror: you see each lamp twice, so the night brightens without extra lamps.'],
 ['shadow','سێبەر|الظلال|Shadows','چراکە دەجوڵێت و سێبەرەکانیش لەگەڵیدا. سێبەر شتەکان بە زەوییەوە دەبەستێتەوە.|الفانوس يتأرجح والظلال معه. الظل يربط الأشياء بالأرض.|The lamp sways and its shadows sway too. Shadows fix things to the ground.'],
 ['fog','تەم|الضباب|Fog','تەم ڕووناکی لە هەوادا دەگرێت و دوورییەکان دەشارێتەوە، بۆیە شارەکە گەورەتر دەردەکەوێت.|الضباب يمسك الضوء في الهواء ويخفي البعيد، فتبدو المدينة أكبر.|Fog catches light in the air and hides the distance, so the town feels larger.'],
 ['glow','درەوشانەوە|التوهّج|Glow','چاو و کامێرا لە دەوری ڕووناکیی بەهێز تیشک دەبینن. ئەمە دەڵێت: چراکە بەڕاستی گەشە.|العين والكاميرا تريان هالة حول الضوء القوي. هذا يقول: الفانوس ساطع فعلاً.|Eyes and cameras see a halo round strong light. It tells you the lamp is truly bright.'],
 ['rain','باران|المطر|Rain','دڵۆپەکان تەنها لە نزیک چرا دەبینرێن، هەروەک لە ژیانی ڕاستەقینەدا.|القطرات تُرى قرب الفانوس فقط، كما في الواقع.|Drops show only near a lamp, just as in life.'],
 ['film','ڕەنگی فیلم|ألوان السينما|Film colour','ڕووناکیی زۆر بە نەرمی دەگاتە سپی، سێبەر کەمێک شین دەبێت و دوور کەمێک تەڵخ دەبێت.|الضوء القوي يصل إلى الأبيض بنعومة، والظل يميل للأزرق، والبعيد يخفت قليلاً.|Strong light rolls softly to white, shadows lean blue, and the distance softens a little.']];
setTimeout(()=>{
 const G=window.LanternGfx?.(canvas,{quality:/[?&]q=([012])/.test(location.search)?+RegExp.$1:undefined});
 if(!G?.ok){note.textContent=t('ئەم ئامێرە ناتوانێت کۆڵانەکە بە سێ ڕەهەندی پیشان بدات. ئەمە وێنەیەکیەتی.|هذا الجهاز لا يعرض الزقاق بثلاثة أبعاد. هذه صورة منه.|This device can’t show the alley in 3D. This is a still picture of it.');$('#lab').hidden=true;$('#bar').hidden=true;canvas.hidden=true;$('#stage').style.background='#060b11 url(lantern.webp) center/cover';return}
 const W=window.LanternWorld,street=W.alley(G),look=window.LanternLevels[0].look,A=6,Z=-16.2;let at=0,yaw=0,pitch=0,go=!still,last=0,time=3,seen=true,drag=null,fov=look.fov;
 for(const [id,name,why] of SW){const b=document.createElement('button');b.type='button';b.textContent=t(name);b.setAttribute('aria-pressed','true');b.onclick=()=>{G.show[id]=G.show[id]?0:1;b.setAttribute('aria-pressed',String(!!G.show[id]));$('#why').textContent=t(why);draw(0)};$('#switches').append(b)}
 const label=()=>{play.textContent=go?'❚❚':'▶';play.setAttribute('aria-label',go?t('بوەستێنە|أوقف|Pause'):t('بڕۆ|امشِ|Walk'))};label();play.onclick=()=>{go=!go;if(go&&at>=.999)at=0;label()};
 where.oninput=()=>{at=where.value/1000;draw(0)};
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,pitch];canvas.setPointerCapture(e.pointerId)};canvas.onpointermove=e=>{if(!drag)return;yaw=drag[2]-(e.clientX-drag[0])*.005;pitch=Math.max(-.7,Math.min(.8,drag[3]+(e.clientY-drag[1])*.004));if(!running())draw(0)};canvas.onpointerup=canvas.onpointercancel=()=>drag=null;
 canvas.onkeydown=e=>{const k={ArrowLeft:[.08,0],ArrowRight:[-.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05]}[e.key];if(k){e.preventDefault();yaw+=k[0];pitch=Math.max(-.7,Math.min(.8,pitch+k[1]));draw(0)}};
 function draw(dt){
  const z=A+(Z-A)*at,walk=(A-z)*3.1,b=go&&!still?1:0,ahead=4.5,eye=[W.mid(z)+.12+Math.sin(walk*.5)*.018*b,1.52+Math.abs(Math.sin(walk*.5))*.022*b,z],tx=W.mid(z-ahead)+.02,dx=tx-eye[0],a=Math.atan2(dx,ahead)-yaw,p=-.055+pitch;
  const l=street.light(time,still),own=[eye[0]+.32,1.0,z-.75];l.lights.push({p:own,r:6.5,c:[1,.56,.24].map(x=>x*.9)});
  G.frame({eye,at:[eye[0]+Math.sin(a)*Math.cos(p),eye[1]+Math.sin(p),eye[2]-Math.cos(a)*Math.cos(p)],fov,...l,air:[.0115,.0195,.0305],fog:look.density,skyTop:[.02,.036,.062],skyLow:[.02,.03,.044],wet:1,rain:1,time,focus:4.6,exposure:1.75});
  if(window.lanternTest)window.lanternTest.frames++;
 }
 const running=()=>seen&&!document.hidden;
 function tick(now){requestAnimationFrame(tick);const ms=now-last;last=now;if(!running())return;const dt=Math.min(.05,ms/1000);if(!still)time+=dt;if(go){at=Math.min(1,at+dt*.55/(A-Z));where.value=at*1000;if(at>=1){go=false;label()}}if(!still||go||drag){draw(dt);G.pace(ms)}}
 new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(canvas);new ResizeObserver(()=>draw(0)).observe(canvas);
 window.lanternAt=(s,y=0,p=0,T)=>{go=false;label();at=s;yaw=y;pitch=p;if(T)time=T;draw(0)};window.lanternG=G;
 note.textContent='';draw(0);requestAnimationFrame(tick);
},60);
})();
