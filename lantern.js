/* Night of Lanterns, stage 3: you walk. Left side of the picture moves, right side looks; keys work too. */
(()=>{
'use strict';
const i=Math.max(0,['ckb','ar','en'].indexOf(new URL(location.href).searchParams.get('lang'))),t=s=>s.split('|')[i],$=s=>document.querySelector(s);
document.documentElement.lang=['ckb','ar','en'][i];document.documentElement.dir=i===2?'ltr':'rtl';
const words={title:'شەوی چراکان|ليلة الفوانيس|Night of Lanterns',intro:'چراکە هەڵبگرە و بە کۆڵانەکەدا بڕۆ، تا سەرەوەی پلیکانەکان.|احمل الفانوس وامشِ في الزقاق حتى أعلى الدرج.|Carry the lantern down the alley, to the top of the stairs.',
 labTitle:'چی وێنەکە ڕاستەقینە دەکات؟|ما الذي يجعل الصورة واقعية؟|What makes the picture look real?',labText:'هەر دوگمەیەک بکوژێنەرەوە و جیاوازییەکە ببینە.|أطفئ أي زر وشاهد الفرق.|Switch one off and see the difference.',
 state:'لە قۆناغی دروستکردندایە: قۆناغی ٣ لە ٦. دەتوانیت بڕۆیت؛ هێشتا دەنگ و ئەرکی تێدا نییە.|قيد الإنشاء: المرحلة ٣ من ٦. يمكنك المشي، ولا صوت أو مهام بعد.|In development: stage 3 of 6. You can walk; there is no sound or task yet.'};
for(const k in words)$('#'+k).textContent=t(words[k]);document.title=t(words.title)+' · Agaii';
const canvas=$('#view'),note=$('#note'),play=$('#play'),big=$('#big'),stick=$('#stick'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
canvas.setAttribute('aria-label',t('کۆڵانێکی بەردین لە شەودا. بە تیرەکان یان WASD بڕۆ.|زقاق حجري ليلاً. امشِ بالأسهم أو WASD.|A stone alley at night. Walk with the arrow keys or WASD.'));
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
 const W=window.LanternWorld,K=window.LanternWalker,L=window.LanternLoop,street=W.alley(G),look=window.LanternLevels[0].look;
 const me=K.body({ground:W.ground,hold:W.hold,at:[W.mid(4.2),4.2]}),s=me.s,person=K.figure(s),cloth=G.add(person.mesh),own=G.add({name:'my lantern',...W.lantern(.8,false)}),cam=K.camera(s,W);
 let rules=L.start(0),auto=false,last=0,time=3,seen=true,walked=false,steps=new Float32Array(16).fill(9),stepAt=0;
 s.onStep=(p,foot,speed)=>{if(p[1]<.05){steps.set([p[0],p[2],0,.35+.35*Math.min(1.6,speed)],stepAt*4);stepAt=(stepAt+1)%4}};
 for(const [id,name,why] of SW){const b=document.createElement('button');b.type='button';b.textContent=t(name);b.setAttribute('aria-pressed','true');b.onclick=()=>{G.show[id]=G.show[id]?0:1;b.setAttribute('aria-pressed',String(!!G.show[id]));$('#why').textContent=t(why);draw()};$('#switches').append(b)}
 const label=()=>{play.textContent=auto?'❚❚':t('بڕۆ|امشِ|Walk');play.setAttribute('aria-label',auto?t('بوەستێنە|أوقف|Stop'):t('بە خۆکاری بڕۆ|امشِ تلقائياً|Walk by itself'))};label();play.onclick=()=>{auto=!auto;walked=true;label();note.textContent=''};
 /* Input: every finger has one job, decided by where it first touches */
 const keys=new Set(),fingers=new Map(),move={x:0,y:0};const R=58;
 canvas.onpointerdown=e=>{e.preventDefault();canvas.focus({preventScroll:true});const b=canvas.getBoundingClientRect(),left=e.pointerType!=='mouse'&&e.clientX-b.left<b.width*.5&&![...fingers.values()].some(f=>f.walk);fingers.set(e.pointerId,{walk:left,x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);if(left){stick.hidden=false;stick.style.left=e.clientX-b.left+'px';stick.style.top=e.clientY-b.top+'px';stick.firstElementChild.style.transform='';auto=false;label()}};
 canvas.onpointermove=e=>{const f=fingers.get(e.pointerId);if(!f)return;if(f.walk){let x=(e.clientX-f.x)/R,y=(e.clientY-f.y)/R;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}move.x=x;move.y=y;stick.firstElementChild.style.transform=`translate(${x*R*.62}px,${y*R*.62}px)`;stick.classList.toggle('fast',Math.hypot(x,y)>.78)}else{cam.drag((e.clientX-f.x)*.0052,-(e.clientY-f.y)*.0038);f.x=e.clientX;f.y=e.clientY}};
 const up=e=>{const f=fingers.get(e.pointerId);fingers.delete(e.pointerId);if(f?.walk){move.x=move.y=0;stick.hidden=true}};canvas.onpointerup=canvas.onpointercancel=up;
 const MAP={ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ShiftLeft:'run',ShiftRight:'run'};
 canvas.onkeydown=e=>{const k=MAP[e.code];if(!k||e.ctrlKey||e.metaKey)return;if(k!=='run')e.preventDefault();keys.add(k);if(auto&&k!=='run'){auto=false;label()}};canvas.onkeyup=e=>keys.delete(MAP[e.code]);canvas.onblur=()=>keys.clear();
 function want(){
  let x=move.x,y=-move.y;if(keys.size){x=(keys.has('r')?1:0)-(keys.has('l')?1:0);y=(keys.has('u')?1:0)-(keys.has('d')?1:0);const l=Math.hypot(x,y)||1,g=keys.has('run')?1:.58;x=x/l*g;y=y/l*g}
  if(auto){if(s.z<-26.2){auto=false;label();return [0,0]}const z=s.z-1.3,a=W.hold({x:W.mid(z),z}),dx=a.x-s.x,dz=a.z-s.z,l=Math.hypot(dx,dz)||1;return [dx/l*.58,dz/l*.58]}
  if(Math.hypot(x,y)>.06&&!walked){walked=true;note.textContent=''}
  const f=K.fwd(cam.c.yaw),r=K.right(cam.c.yaw);return [r[0]*x+f[0]*y,r[2]*x+f[2]*y];
 }
 const matrix=(top,at)=>{const u=[0,1,2].map(k=>top[k]-at[k]),l=Math.hypot(...u)||1,y=u.map(v=>v/l),f=K.fwd(s.heading);let x=[y[1]*f[2]-y[2]*f[1],y[2]*f[0]-y[0]*f[2],y[0]*f[1]-y[1]*f[0]];const m=Math.hypot(...x)||1;x=x.map(v=>v/m);const z=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];return new Float32Array([...x,0,...y,0,...z,0,...at,1])};
 function sim(dt){const n=Math.max(1,Math.ceil(dt/.0167)),w=want();for(let k=0;k<n;k++)me.tick(w,dt/n);rules=L.step(rules,{speed:Math.min(1,s.speed/K.PACE.hurry)},dt);for(let k=0;k<4;k++)steps[k*4+2]+=dt;if(!still)time+=dt}
 let view=cam.tick(.001,still);
 function draw(){
  person.pose();G.update(cloth);own.m=matrix(s.hand,s.bob);
  const l=street.light(time,still),fl=(still?1:1+.07*Math.sin(time*11.3)+.05*Math.sin(time*17.9+1)+.03*Math.sin(time*29))*(.45+.75*rules.flame),p=s.bob;l.lights.push({p,r:7.5,c:[1,.56,.235].map(x=>x*1.55*fl)});l.flames.push({at:[p[0],p[1]-.072,p[2]],size:.034+.02*rules.flame,seed:3,power:11*Math.min(1,.5+rules.flame*.6)});
  G.frame({eye:view.eye,at:view.at,fov:look.fov,...l,air:[.0115,.0195,.0305],fog:look.density,skyTop:[.02,.036,.062],skyLow:[.02,.03,.044],wet:1,rain:1,time,focus:view.focus,exposure:1.75,cap:s.cap,steps});
 }
 const running=()=>seen&&!document.hidden;
 function tick(now){requestAnimationFrame(tick);const ms=now-last;last=now;if(!running())return;const dt=Math.min(.05,ms/1000);if(dt<=0)return;sim(dt);view=cam.tick(dt,still);draw();G.pace(ms)}
 new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(canvas);
 window.lanternDev={G,s,me,cam,K,W,run(w,sec,yaw){const a=want;want=()=>w;if(yaw!==undefined)cam.c.yaw=yaw;for(let k=0;k<sec*60;k++){sim(1/60);view=cam.tick(1/60,still)}want=a;draw()},put(x,z,h=0){me.place(W.mid(z)+x,z,h);cam.snap();view=cam.tick(.001,still);draw()},draw,stop(){seen=false}};
 note.textContent=matchMedia('(pointer:coarse)').matches?t('لای چەپ: بڕۆ · لای ڕاست: سەیر بکە|يسار الشاشة: امشِ · يمينها: انظر|Left side: walk · Right side: look'):t('تیرەکان یان WASD: بڕۆ · Shift: خێرا · ماوس: سەیر بکە|الأسهم أو WASD: امشِ · Shift: أسرع · الفأرة: انظر|Arrows or WASD: walk · Shift: hurry · Mouse: look');
 draw();requestAnimationFrame(tick);
},60);
})();
