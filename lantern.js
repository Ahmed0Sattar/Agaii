/* Night of Lanterns, stage 4: the alley can be played. Left side of the picture walks, right side looks, one button breathes. */
(()=>{
'use strict';
const i=Math.max(0,['ckb','ar','en'].indexOf(new URL(location.href).searchParams.get('lang'))),t=s=>s.split('|')[i],$=s=>document.querySelector(s);
document.documentElement.lang=['ckb','ar','en'][i];document.documentElement.dir=i===2?'ltr':'rtl';
const words={title:'شەوی چراکان|ليلة الفوانيس|Night of Lanterns',intro:'چوار چرای کۆڵانەکە دابگیرسێنە، تا خەڵک ڕێگای ماڵەوە بدۆزنەوە.|أشعل فوانيس الزقاق الأربعة ليجد الناس طريق بيوتهم.|Light the alley’s four lamps, so people can find their way home.',
 labTitle:'چی وێنەکە ڕاستەقینە دەکات؟|ما الذي يجعل الصورة واقعية؟|What makes the picture look real?',labText:'هەر دوگمەیەک بکوژێنەرەوە و جیاوازییەکە ببینە.|أطفئ أي زر وشاهد الفرق.|Switch one off and see the difference.',
 state:'لە قۆناغی دروستکردندایە: قۆناغی ٤ لە ٦. یەکەم شوێن ئامادەیە بۆ یاری؛ پێنجەکەی تر هێشتا نا.|قيد الإنشاء: المرحلة ٤ من ٦. المكان الأول جاهز للعب، والخمسة الباقية لم تُبنَ بعد.|In development: stage 4 of 6. The first place can be played; the other five are not built yet.'};
for(const k in words)$('#'+k).textContent=t(words[k]);document.title=t(words.title)+' · Agaii';
const canvas=$('#view'),note=$('#note'),play=$('#play'),big=$('#big'),breathe=$('#breathe'),sayBox=$('#say'),veil=$('#veil'),hold=$('#hold'),ear=$('#ear'),stick=$('#stick'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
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
 if(!G?.ok){note.textContent=t('ئەم ئامێرە ناتوانێت کۆڵانەکە بە سێ ڕەهەندی پیشان بدات. ئەمە وێنەیەکیەتی.|هذا الجهاز لا يعرض الزقاق بثلاثة أبعاد. هذه صورة منه.|This device can’t show the alley in 3D. This is a still picture of it.');$('#lab').hidden=true;$('#bar').hidden=$('#top').hidden=veil.hidden=sayBox.hidden=breathe.hidden=true;canvas.hidden=true;$('#stage').style.background='#060b11 url(lantern.webp) center/cover';return}
 const W=window.LanternWorld,K=window.LanternWalker,L=window.LanternLoop,street=W.alley(G),look=window.LanternLevels[0].look;
 const N=window.LanternNight;let night=N.night({W,loop:L}),snd=null,mode='start',quiet=true;
 const AT=[W.mid(4.2),4.2],me=K.body({ground:W.ground,hold:(p,r)=>night.hold(p,r),at:AT}),s=me.s,person=K.figure(s),cloth=G.add(person.mesh),own=G.add({name:'my lantern',...W.lantern(.8,false)}),cam=K.camera(s,W);
 // Townspeople use the same body and the same walk, only dressed differently. A smaller body is the same body, scaled.
 const LOOKS={mother:{coat:[.3,.13,.16],scarf:[.55,.5,.42]},child:{coat:[.2,.33,.3],scarf:[.7,.42,.1],head:1.3},hemin:{coat:[.34,.27,.2],scarf:[.62,.6,.56]}};
 const crowd=night.people.map((p,k)=>{const q=p.scale,b=K.body({ground:(x,z)=>W.ground(x*q,z*q)/q,hold:(o,r)=>{const h=W.people({x:o.x*q,z:o.z*q},(r??.3)*q);return {x:h.x/q,z:h.z/q}},at:[p.x/q,p.z/q],heading:p.heading,carry:false}),f=K.figure(b.s,LOOKS[p.id]),m=G.add(f.mesh);f.pose();G.update(m);m.m=new Float32Array([q,0,0,0,0,q,0,0,0,0,q,0,0,0,0,1]);b.s.onStep=(o,foot,v)=>snd?.step(o[0]*q,o[2]*q,v,0,.5);return {k,b,f,m,q}});
 let auto=false,last=0,time=3,seen=true,walked=false,turnOf=0,steps=new Float32Array(16).fill(9),stepAt=0,holding=false,holdTo=0;
 s.onStep=(p,foot,speed)=>{const wet=p[1]<.05;if(wet){steps.set([p[0],p[2],0,.35+.35*Math.min(1.6,speed)],stepAt*4);stepAt=(stepAt+1)%4}snd?.step(p[0],p[2],speed,wet?.6:.15)};
 function again(){night=N.night({W,loop:L});me.place(...AT,0);cam.snap();crowd.forEach(c=>{const p=night.people[c.k];c.b.place(p.x/c.q,p.z/c.q,p.heading);c.m.hide=false});sayBox.textContent='';shown=null;auto=false;label()}
 for(const [id,name,why] of SW){const b=document.createElement('button');b.type='button';b.textContent=t(name);b.setAttribute('aria-pressed','true');b.onclick=()=>{G.show[id]=G.show[id]?0:1;b.setAttribute('aria-pressed',String(!!G.show[id]));$('#why').textContent=t(why);draw()};$('#switches').append(b)}
 const label=()=>{play.textContent=auto?'❚❚':t('بڕۆ|امشِ|Walk');play.setAttribute('aria-label',auto?t('بوەستێنە|أوقف|Stop'):t('بە خۆکاری بڕۆ|امشِ تلقائياً|Walk by itself'))};label();play.onclick=()=>{auto=!auto;walked=true;label();note.textContent=''};
 /* Breathe: hold the button or the space bar. A short tap does one whole breath by itself, for hands that can't hold. */
 const TXT={go:t('هەناسە|النفَس|Breathe'),out:t('هەناسە بدەرەوە|أخرج الهواء|Breathe out'),in:t('هەناسە وەربگرە|خذ نفَساً|Breathe in')};let shown=null,downAt=0;
 const press=()=>{holding=true;downAt=performance.now()},release=()=>{if(!holding)return;holding=false;holdTo=performance.now()-downAt<300?time2+4:0};let time2=0;
 breathe.onpointerdown=e=>{e.preventDefault();try{breathe.setPointerCapture(e.pointerId)}catch{}press()};breathe.onpointerup=breathe.onpointercancel=release;breathe.oncontextmenu=e=>e.preventDefault();
 breathe.onkeydown=e=>{if((e.code==='Space'||e.code==='Enter')&&!e.repeat){e.preventDefault();press()}};breathe.onkeyup=e=>{if(e.code==='Space'||e.code==='Enter')release()};breathe.onblur=release;breathe.onclick=e=>{if(e.detail===0&&!holding&&time2>holdTo)holdTo=time2+4};
 /* Start, pause and ending share one quiet panel. Nothing moves behind it except the rain. */
 const WORDS={start:['کۆڵانەکە تاریکە.|الزقاق مظلم.|The alley is dark.',['چرا کاتێک دادەگیرسێت کە گڕی فانۆسەکەت ئارام بێت. دوگمەی «هەناسە» ڕابگرە کاتێک هەناسە دەدەیتەوە.|يشتعل الفانوس حين تهدأ شعلتك. اضغط زر «النفَس» وأنت تُخرج الهواء.|A lamp lights when your own flame is calm. Hold “Breathe” while you breathe out.','ئەگەر سەرت سووڕا یان ناڕەحەت بوویت، وازی لێ بهێنە. تەنها وەستانیش چراکان دادەگیرسێنێت.|إن شعرت بدوخة أو ضيق فاترك الزر. الوقوف وحده يشعل الفوانيس أيضاً.|If you feel dizzy or uneasy, leave it. Just standing still lights the lamps too.']],
  pause:['وەستاوە|توقّفت اللعبة|Paused',['کۆڵانەکە چاوەڕێت دەکات. پەلە نییە.|الزقاق ينتظرك. لا داعي للعجلة.|The alley will wait. There is no hurry.']],
  end:['کۆڵانەکە ڕووناکە.|أضاء الزقاق.|The alley is lit.',['لە ژیانیشدا: کاتێک دڵەڕاوکێ دێت، چەند جارێک بە هێواشی هەناسە بدەرەوە، یان تەنها بوەستە.|وفي الحياة أيضاً: حين يأتي القلق، أخرج نفَسك ببطء بضع مرات، أو توقّف قليلاً فقط.|In life too: when worry comes, breathe out slowly a few times, or simply stop for a moment.','ئەمە ڕاهێنانە، چارەسەر نییە.|هذا تمرين وليس علاجاً.|This is practice, not treatment.']]};
 const B={sound:['بە دەنگەوە|مع الصوت|With sound',()=>{sound(true);go()}],mute:['بەبێ دەنگ|بلا صوت|Without sound',()=>{sound(false);go()}],on:['بەردەوام بە|تابع|Continue',()=>go()],anew:['لە سەرەتاوە|من البداية|Start again',()=>{again();go()}]};
 function panel(kind,...buttons){mode=kind;veil.replaceChildren();const [h,ps]=WORDS[kind],e=document.createElement('h2');e.textContent=t(h);e.tabIndex=-1;veil.append(e);for(const p of ps){const q=document.createElement('p');q.textContent=t(p);veil.append(q)}const row=document.createElement('div');for(const k of buttons){const b=document.createElement('button');b.type='button';b.textContent=t(B[k][0]);b.onclick=B[k][1];row.append(b)}veil.append(row);veil.hidden=false;$('#stage').classList.add('veiled');if(kind!=='start')e.focus({preventScroll:true});keys.clear();fingers.clear();move.x=move.y=0;stick.hidden=true;holding=false;holdTo=0;snd?.mute(kind==='pause')}
 function go(){mode='play';veil.hidden=true;$('#stage').classList.remove('veiled');canvas.focus({preventScroll:true});snd?.ctx.resume();snd?.mute(quiet);last=performance.now()}
 function sound(on){quiet=!on;if(on&&!snd){try{const C=window.AudioContext||window.webkitAudioContext;snd=window.LanternSound(new C());snd.ctx.resume();snd.warm();snd.start()}catch(e){console.warn(e);snd=null;quiet=true}}snd?.mute(quiet);ear.textContent=quiet?'🔇':'🔊';ear.setAttribute('aria-label',t('دەنگ|الصوت|Sound'));ear.setAttribute('aria-pressed',String(!quiet))}
 ear.onclick=()=>sound(quiet);hold.textContent='❚❚';hold.setAttribute('aria-label',t('وەستان|إيقاف مؤقت|Pause'));hold.onclick=()=>mode==='play'&&panel('pause','on','anew');sound(false);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(mode==='play')panel('pause','on','anew');snd?.ctx.suspend()}});
 // The bar at the top of the page is hidden in full screen, so its two safety buttons come along
 for(const [id,cls,x] of [['#sos','.help53','یارمەتی خێرا|مساعدة عاجلة|Urgent help'],['#out','.exit53','✕ دەرچوون|✕ خروج|✕ Exit']]){const b=$(id);b.textContent=t(x);b.onclick=()=>{const f=()=>{if(mode==='play')panel('pause','on','anew');document.querySelector(cls)?.click()};if(id==='#out')f();else document.exitFullscreen().then(f,f)}}
 /* Input: every finger has one job, decided by where it first touches */
 const keys=new Set(),fingers=new Map(),move={x:0,y:0};const R=58;
 canvas.onpointerdown=e=>{e.preventDefault();if(mode!=='play')return;canvas.focus({preventScroll:true});const b=canvas.getBoundingClientRect(),left=e.pointerType!=='mouse'&&e.clientX-b.left<b.width*.5&&![...fingers.values()].some(f=>f.walk);fingers.set(e.pointerId,{walk:left,x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);if(left){stick.hidden=false;stick.style.left=e.clientX-b.left+'px';stick.style.top=e.clientY-b.top+'px';stick.firstElementChild.style.transform='';auto=false;label()}};
 canvas.onpointermove=e=>{const f=fingers.get(e.pointerId);if(!f)return;if(f.walk){let x=(e.clientX-f.x)/R,y=(e.clientY-f.y)/R;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}move.x=x;move.y=y;stick.firstElementChild.style.transform=`translate(${x*R*.62}px,${y*R*.62}px)`;stick.classList.toggle('fast',Math.hypot(x,y)>.78)}else{cam.drag((e.clientX-f.x)*.0052,-(e.clientY-f.y)*.0038);f.x=e.clientX;f.y=e.clientY}};
 const up=e=>{const f=fingers.get(e.pointerId);fingers.delete(e.pointerId);if(f?.walk){move.x=move.y=0;stick.hidden=true}};canvas.onpointerup=canvas.onpointercancel=up;
 const MAP={ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ShiftLeft:'run',ShiftRight:'run'};
 canvas.onkeydown=e=>{if(e.code==='Space'){e.preventDefault();if(!e.repeat)press();return}if(e.code==='Escape'&&mode==='play'){panel('pause','on','anew');return}const k=MAP[e.code];if(!k||e.ctrlKey||e.metaKey)return;if(k!=='run')e.preventDefault();keys.add(k);if(auto&&k!=='run'){auto=false;label()}};canvas.onkeyup=e=>{if(e.code==='Space')release();keys.delete(MAP[e.code])};canvas.onblur=()=>{keys.clear()};
 function want(){
  let x=move.x,y=-move.y;if(keys.size){x=(keys.has('r')?1:0)-(keys.has('l')?1:0);y=(keys.has('u')?1:0)-(keys.has('d')?1:0);const l=Math.hypot(x,y)||1,g=keys.has('run')?1:.58;x=x/l*g;y=y/l*g}
  if(auto)return night.guide(s,.58);
  if(Math.hypot(x,y)>.06&&!walked){walked=true;note.textContent=''}
  const f=K.fwd(cam.c.yaw),r=K.right(cam.c.yaw);return [r[0]*x+f[0]*y,r[2]*x+f[2]*y];
 }
 const matrix=(top,at)=>{const u=[0,1,2].map(k=>top[k]-at[k]),l=Math.hypot(...u)||1,y=u.map(v=>v/l),f=K.fwd(s.heading);let x=[y[1]*f[2]-y[2]*f[1],y[2]*f[0]-y[0]*f[2],y[0]*f[1]-y[1]*f[0]];const m=Math.hypot(...x)||1;x=x.map(v=>v/m);const z=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];return new Float32Array([...x,0,...y,0,...z,0,...at,1])};
 const BLANK=[0,0];
 function sim(dt){
  const n=Math.max(1,Math.ceil(dt/.0167)),w=want();time2+=dt;for(let k=0;k<n;k++)me.tick(w,dt/n);
  const S=night.step({x:s.x,z:s.z,speed:Math.min(1,s.speed/K.PACE.hurry),holding:holding||time2<holdTo},dt);s.raise=S.raise;
  for(const c of crowd){const p=night.people[c.k];if((c.m.hide=!!p.hide))continue;if(p.want!==BLANK&&(p.want[0]||p.want[1]||c.b.s.speed>.01||Math.hypot(p.x-s.x,p.z-s.z)<12)){c.b.s.face=p.face;for(let k=0;k<n;k++)c.b.tick(p.want,dt/n);p.x=c.b.s.x*c.q;p.z=c.b.s.z*c.q}}
  for(const e of S.events){if(e.type==='say')caption(e.k);else if(e.type==='lit'){const l=night.lamp(e.id);snd?.lit(e.id,l.at[0],l.at[2])}else if(e.type==='spark'){const l=night.lamp(e.id);snd?.spark(l.at[0],l.at[2])}else if(e.type==='end')finish=time2+4.5}
  if(S.door>.02&&!doorHeard){doorHeard=true;snd?.door(W.DOOR.x,W.DOOR.z)}if(S.door===0)doorHeard=false;
  if(!S.line&&shown){shown=null;sayBox.textContent=''}if(finish&&time2>finish){finish=0;snd?.quiet();panel('end','anew')}
  for(let k=0;k<4;k++)steps[k*4+2]+=dt;if(!still)time+=dt;
 }
 let doorHeard=false,finish=0,phase='';const caption=k=>{shown=k;sayBox.textContent=t(N.LINES[k])};
 function meter(){const b=night.s.breath,q=b.phase;breathe.style.setProperty('--k',q==='out'?Math.min(1,b.t/6).toFixed(3):q==='in'?Math.max(0,1-b.t/b.need).toFixed(3):'0');if(q!==phase){phase=q;breathe.firstElementChild.textContent=TXT[q==='ready'?'go':q];breathe.classList.toggle('on',q!=='ready')}breathe.classList.toggle('near',!!night.s.near)}
 let view=cam.tick(.001,still);
 function draw(){
  person.pose();G.update(cloth);own.m=matrix(s.hand,s.bob);
  // One townsperson is redrawn per picture, and only when close enough to be seen
  for(let j=0;j<crowd.length;j++){const c=crowd[turnOf=(turnOf+1)%crowd.length];if(!c.m.hide&&Math.hypot(c.b.s.x*c.q-view.eye[0],c.b.s.z*c.q-view.eye[2])<13){c.f.pose();G.update(c.m);break}}
  const S=night.s,l=street.light(time,still,night),fl=(still?1:1+(.07+.2*S.wind)*Math.sin(time*11.3)+(.05+.12*S.wind)*Math.sin(time*17.9+1)+.03*Math.sin(time*29))*(.3+1.05*S.flame),p=s.bob;l.lights.push({p,r:8.5,c:[1,.56,.235].map(x=>x*1.9*fl)});l.flames.push({at:[p[0],p[1]-.072,p[2]],size:.024+.036*S.flame,seed:3,power:11*Math.min(1,.4+S.flame*.7)});
  const b=S.bank,k=b.size;G.frame({eye:view.eye,at:view.at,fov:look.fov,...l,air:[.0115,.0195,.0305],fog:look.density,skyTop:[.02,.036,.062],skyLow:[.02,.03,.044],wet:1,rain:1,time,focus:view.focus,exposure:1.75,cap:s.cap,steps,windows:S.windows,
   bank:k>.01?{at:[W.mid(b.z),b.y+.35,b.z],k:1.9*Math.min(1,k*1.4),r:[2.5,1.1+1.15*Math.sqrt(k),b.r+.5]}:null,hole:[p[0],p[1]+.2,p[2],.9+.9*S.flame]});
  meter();
 }
 const running=()=>seen&&!document.hidden;
 function hear(dt){if(snd&&!quiet&&mode!=='pause'){const S=night.s;snd.frame({x:s.x,z:s.z,yaw:cam.c.yaw,wind:S.wind,flame:S.flame,out:mode==='play'&&S.breath.phase==='out',inn:mode==='play'&&S.breath.phase==='in',lamps:S.lamps,dt})}}
 function tick(now){requestAnimationFrame(tick);const ms=now-last;last=now;if(!running())return;const dt=Math.min(.05,ms/1000);if(dt<=0)return;if(mode==='play')sim(dt);else if(!still)time+=dt;view=cam.tick(dt,still);hear(dt);draw();G.pace(ms)}
 new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(canvas);
 window.lanternDev={from(e,a){view={eye:e,at:a,focus:Math.hypot(e[0]-a[0],e[2]-a[2])};for(let k=0;k<4;k++)draw()},get night(){return night},get mode(){return mode},get snd(){return snd},set snd(v){snd=v;quiet=!v},hear,sim,set seen(v){seen=v},go,again,crowd,hold(v){holding=v},G,s,me,cam,K,W,run(w,sec,yaw){const a=want;want=()=>w;if(yaw!==undefined)cam.c.yaw=yaw;for(let k=0;k<sec*60;k++){sim(1/60);view=cam.tick(1/60,still)}want=a;draw()},step(dt){view=cam.tick(dt,still);draw()},runq(w,dt){const a=want;want=()=>w;sim(dt);want=a},put(x,z,h=0){me.place(W.mid(z)+x,z,h);cam.snap();view=cam.tick(.001,still);draw()},draw,stop(){seen=false}};
 note.textContent=matchMedia('(pointer:coarse)').matches?t('لای چەپ: بڕۆ، لای ڕاست: سەیر بکە|يسار الشاشة: امشِ، ويمينها: انظر|Left side: walk · Right side: look'):t('تیرەکان یان WASD: بڕۆ · Space: هەناسە · ماوس: سەیر بکە|الأسهم أو WASD: امشِ · Space: النفَس · الفأرة: انظر|Arrows or WASD: walk · Space: breathe · Mouse: look · Shift: hurry');
 panel('start','sound','mute');draw();requestAnimationFrame(tick);
},60);
})();
