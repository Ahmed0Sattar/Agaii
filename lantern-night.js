/* Night of Lanterns: what happens in the alley. No drawing and no sound here, only rules, so a robot can play it in a test.
   One button: breathe out. A calm flame (55%) lights a lamp; standing still gets there too, more slowly. Nothing here can hurt or stop the player. */
(()=>{
'use strict';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
/* A small behaviour tree. A step answers 0 (no), 1 (done) or 2 (still busy). `first` takes the first branch that isn't 0, `all` goes on while steps are done. */
const first=(...f)=>c=>{for(const g of f){const r=g(c);if(r)return r}return 0},all=(...f)=>c=>{for(const g of f){const r=g(c);if(r!==1)return r}return 1},when=f=>c=>f(c)?1:0,act=f=>c=>f(c)??2;
const LINES={
 hemin:'هێمن: «تەنها پێویستە یەک چرا لەپێش خۆیانەوە ببینن.»|هيمن: «يكفيهم أن يروا ضوءاً واحداً أمامهم.»|Hemin: “They only need to see one light ahead of them.”',
 breathe:'دوگمەی هەناسە ڕابگرە و بە هێواشی هەناسە بدەرەوە.|اضغط مطوّلاً على زر النفَس وأخرج الهواء ببطء.|Hold the breath button and breathe out slowly.',
 still:'بوەستە. با گڕەکە ئارام بێتەوە.|توقّف. دع الشعلة تهدأ.|Stand still. Let the flame settle.',
 lit1:'کۆڵانەکە دیارە.|ظهر الزقاق.|Now you can see the alley.',
 mother:'دایک: «ماڵمان لێرەیە، بەڵام لەم تاریکییەدا دەرگاکە نابینین.»|الأم: «بيتنا هنا، لكننا لا نرى الباب في هذا الظلام.»|Mother: “We live right here, but we can’t find the door in this dark.”',
 home:'دایک: «وا دیارە! سوپاس.»|الأم: «ها هو! شكراً لك.»|Mother: “There it is! Thank you.”',
 gust:'[با بەهێز دەبێت]|[تشتد الريح]|[The wind rises]',
 remains:'گڕەکە بچووک بووەوە، بەڵام نەکوژایەوە.|صغرت الشعلة، لكنها لم تنطفئ.|The flame is small, but it is not out.',
 fog:'پەلە مەکە. لێی نزیک ببەرەوە و بوەستە.|لا تستعجل. اقترب منه وابقَ.|Don’t hurry. Come close to it, and stay.',
 flee:'کاتێک ڕادەکەیت، تەمەکە گەورەتر دەبێت.|حين تهرب يكبر الضباب.|When you run from it, the fog grows.',
 clear:'تەمەکە تەنک بوو. ڕێگاکە هەر لەوێ بوو.|خفّ الضباب. كان الطريق هناك دائماً.|The fog has thinned. The way was there all along.',
 behind:'هێشتا چرایەک لە دواتەوە تاریکە.|ما زال خلفك فانوس مطفأ.|One lamp behind you is still dark.',
 great:'ئەمە گەورەترین چرای کۆڵانەکەیە.|هذا أكبر فوانيس الزقاق.|This is the alley’s biggest lamp.',
 end:'کۆڵانەکە ڕووناکە. کەسێک دەتوانێت بگەڕێتەوە ماڵەوە.|أضاء الزقاق. صار بإمكان أحدهم أن يعود إلى بيته.|The alley is lit. Someone can find their way home.'};
const BANK={z:-15.3,y:.95};

function night({W,loop}){
 const mid=W.mid,LAMPS=[['first',[mid(-4.2)+.05,3,-4.2],1.9],['arch',[mid(-10.2)-1.18,2.55,-10.45],1.75],['stairs',[mid(-18.3)+1.2,2.7,-18.3],1.85],['great',[mid(-27)+0,4.75,-26.95],2.1]].map(([id,at,reach])=>({id,at,reach,lit:false,power:0,age:0,charge:0}));
 const s={time:0,flame:.36,rules:{...loop.start(0),flame:.36},breath:{phase:'ready',t:0},lamps:LAMPS,bank:{z:BANK.z,y:BANK.y,size:1,r:2.6},gust:0,wind:0,windows:[1,0,0,0,0,0,0,0,0],door:0,raise:0,near:null,done:false,ended:false,said:new Set(),line:null,lineT:0,lineAge:0,queue:[],wait:0,calmT:0,events:[]};
 const tell=(type,data)=>s.events.push({type,...data}),say=(k,again)=>{if(s.said.has(k)&&!again)return;s.said.add(k);if(!s.queue.includes(k))s.queue.push(k)},
  // One line at a time, each long enough to read. A waiting line may shorten the one before it, never below 2.6 seconds.
  speak=()=>{if(!s.queue.length||s.line&&s.lineAge<2.6)return;const k=s.line=s.queue.shift();s.lineAge=0;s.lineT=Math.max(3.4,LINES[k].split('|')[2].length*.085);tell('say',{k})};
 const lamp=id=>LAMPS.find(l=>l.id===id);
 // The fog is a place you can't push through. It gives way as it thins.
 const limit=()=>s.rules.fog<=loop.RULES.clear?-99:s.bank.z+s.bank.r*(.15+.75*Math.min(1,s.rules.fog));

 /* ---- People ---- */
 const people=[];
 const go=(p,x,z,pace=.5)=>{const dx=x-p.x,dz=z-p.z,l=Math.hypot(dx,dz);if(l<.16){p.want=[0,0];return 1}p.want=[dx/l*pace,dz/l*pace];p.face=null;return 2},stand=(p,face)=>{p.want=[0,0];p.face=face;return 2},toward=(p,x,z)=>Math.atan2(x-p.x,-(z-p.z));
 const dz=-6.62,doorX=mix(mid(-2.6),mid(-8.3),.706)-1.62,path=[[mid(-8)-.1,-7.95],[mid(-6.9)-.35,-6.75],[doorX+.35,dz],[doorX-1.1,dz]];
 const mother={id:'mother',x:mid(-9.1)-.62,z:-9.25,heading:.9,scale:.95,want:[0,0],face:.9,leg:0,hide:false},child={id:'child',x:mid(-9.3)-.95,z:-9.7,heading:1,scale:.64,want:[0,0],face:1,leg:0,hide:false},hemin={id:'hemin',x:mid(4.5)-.98,z:4.45,heading:1.3,scale:1,want:[0,0],face:1.3,hide:false};
 const along=p=>act(()=>{if(go(p,...path[p.leg],p===child?.62:.5)===1){p.leg++;if(p.leg>=path.length){p.hide=true;p.gone=true}}return 2});
 mother.think=first(
  when(()=>mother.gone),
  all(when(()=>lamp('arch').power>.6),act(()=>{if(!mother.seen){mother.seen=s.time;say('home')}return s.time-mother.seen<1.1?stand(mother,toward(mother,doorX,dz)):1}),along(mother)),
  all(when(c=>c.dist(mother)<3.4),act(c=>{say('mother');return stand(mother,toward(mother,c.x,c.z))})),
  act(()=>stand(mother,lamp('first').lit?.35:1.2+.25*Math.sin(s.time*.4))));
 child.think=first(
  when(()=>child.gone),
  all(when(()=>mother.leg>0||mother.gone),along(child)),                      // follows a little behind
  all(when(c=>c.dist(child)<3.4),act(c=>stand(child,toward(child,c.x,c.z)))),  // curious about the lantern
  act(()=>stand(child,toward(child,mother.x,mother.z))));
 hemin.think=first(all(when(c=>c.dist(hemin)<9),act(c=>stand(hemin,toward(hemin,c.x,c.z)))),act(()=>stand(hemin,0)));
 people.push(mother,child,hemin);

 /* p = {x,z,speed 0-1,holding} */
 function step(p,dt){
  s.time+=dt;s.events.length=0;s.lineAge+=dt;if(s.lineT>0&&(s.lineT-=dt)<=0)s.line=null;
  // Breath: out while the button is held, six seconds at most, then the body takes air by itself
  const b=s.breath;b.t+=dt;if(b.phase==='ready'&&p.holding){b.phase='out';b.t=0;tell('out')}else if(b.phase==='out'&&(!p.holding||b.t>6)){b.need=clamp(b.t*.45,.7,2.6);b.phase='in';b.t=0;tell('in')}else if(b.phase==='in'&&b.t>b.need){b.phase='ready';b.t=0}
  const exhale=b.phase==='out'&&b.t>.12,still=p.speed<.12;
  // Fog
  const gap=Math.hypot(p.z-s.bank.z,(p.x-mid(s.bank.z))*.5),foggy=s.rules.fog>loop.RULES.clear,near=foggy&&gap<s.bank.r+1.5,away=foggy&&!near&&gap<s.bank.r+5&&p.z>(s.lastZ??p.z)+1e-4;s.lastZ=p.z;
  const was=s.rules.fog;s.rules=loop.step(s.rules,{speed:p.speed,exhale,near:near&&p.speed<.4,away},dt);if(foggy&&near&&p.speed<.4&&s.seenFog)s.calmT+=dt;
  if(near&&!s.seenFog){s.seenFog=true;say('fog')}if(s.seenFog&&s.rules.fog>1.1&&was<=1.1)say('flee');if(was>loop.RULES.clear&&s.rules.fog<=loop.RULES.clear){say('clear');tell('clear')}
  s.bank.size=Math.max(0,Math.min(1.3,s.rules.fog)-.03)/1;s.bank.r=1.5+1.25*Math.sqrt(s.bank.size);
  // One gust, after the arch. It swells and passes; it never makes the flame go out.
  if(!s.gusted&&p.z<-11.9){s.gusted=true;s.gust=.001;tell('gust');say('gust')}
  if(s.gust>0){s.gust+=dt;const g=s.gust;s.wind=g<1.6?g/1.6:Math.max(0,1-(g-1.6)/2.6);if(g<1.9)s.rules.flame=Math.min(s.rules.flame,mix(s.rules.flame,loop.RULES.floor,1-Math.exp(-dt*3.2)));if(g>2.6)say('remains');if(g>4.3){s.gust=0;s.wind=0}}
  s.flame=s.rules.flame;
  // Lamps
  let at=null;for(const l of LAMPS){if(!l.lit&&Math.hypot(p.x-l.at[0],p.z-l.at[2])<l.reach)at=l}
  if(at?.id==='great'&&LAMPS.some(l=>l!==at&&!l.lit)){say('behind');at=null}s.near=at?.id||null;if(at?.id==='great')say('great');
  const ready=at&&still&&loop.canLight(s.rules)&&!(s.gust>0);for(const l of LAMPS){if(l===at&&ready){if(!l.charge)tell('spark',{id:l.id});l.charge+=dt/(exhale?1.5:2.2);if(l.charge>=1){l.lit=true;l.charge=0;tell('lit',{id:l.id,at:l.at});if(l.id==='first')say('lit1');if(l.id==='great')s.doneAt=s.time}}else if(!l.lit)l.charge=Math.max(0,l.charge-dt*1.5);
   if(l.lit){l.age+=dt;l.power=Math.min(1,l.age/2.2);l.flare=Math.exp(-l.age*1.6)*.7*Math.min(1,l.age*6)}}
  s.raise+=((at?1:0)-s.raise)*(1-Math.exp(-dt*3));
  const w=s.windows,ease=(k,v,r=.7)=>w[k]+=(v-w[k])*(1-Math.exp(-dt*r));LAMPS.forEach((l,k)=>ease(k+1,l.age>1.4+k*.2?1:0));
  s.door+=((mother.leg>=1&&!(child.gone)?1:0)-s.door)*(1-Math.exp(-dt*2.4));if(child.gone&&s.door<.03)s.door=0;ease(5,mother.leg>=1?1:0,4);
  // Help only for someone who seems to need it
  s.wait=at&&!ready&&!(s.gust>0)?s.wait+dt:0;if(s.wait>(s.said.has('breathe')?7:.8)&&!loop.canLight(s.rules)&&!s.queue.length){say(s.said.has('breathe')&&p.speed>.12?'still':'breathe',true);s.wait=0}
  if(s.time>.8)say('hemin');
  if(s.doneAt&&!s.ended&&s.time-s.doneAt>5.5&&!s.queue.length){s.ended=s.done=true;say('end');tell('end')}
  const c={x:p.x,z:p.z,dist:q=>Math.hypot(q.x-p.x,q.z-p.z)};for(const q of people)q.think(c);speak();
  return s;
 }
 // Walls, fog and people, for the player; r=.1 is a foot, which only feels walls
 function hold(p,r=.3){let q=W.hold(p,r);if(r<.2)return q;for(const o of people)if(!o.hide){const dx=q.x-o.x,dz=q.z-o.z,d=Math.hypot(dx,dz);if(d<.5&&d>1e-4){q={x:o.x+dx/d*.5,z:o.z+dz/d*.5}}}q=W.hold(q,r);return {x:q.x,z:Math.max(q.z,limit())}}
 // Walks by itself to the next dark lamp, for anyone who can't or doesn't want to steer
 function guide(b,pace=.55){const l=LAMPS.find(l=>!l.lit);if(!l)return [0,0];const ex=l.at[0]-b.x,ez=l.at[2]-b.z,d=Math.hypot(ex,ez);if(d<l.reach*.8)return [0,0];if(Math.abs(ez)<1)return [ex/d*pace,ez/d*pace];const z=b.z+(ez>1?1.2:-1.2),a=W.hold({x:mid(z),z}),dx=a.x-b.x,dz=a.z-b.z,q=Math.hypot(dx,dz)||1;return [dx/q*pace,dz/q*pace]}
 return {s,step,limit,people,lamp,say,hold,guide};
}
window.LanternNight={night,LINES,BANK,first,all,when,act};
})();
