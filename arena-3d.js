// The eight games of the Agaii 3D arena. Graphics are in arena-gfx.js, boards in arena-levels.js.
(()=>{
'use strict';
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,PI=Math.PI;
const hash=s=>{let h=2166136261>>>0;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const mulberry=a=>()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296};
const TEAL=[.16,.82,.76],GOLD=[1,.74,.2],VIOLET=[.66,.46,1],RED=[.95,.27,.22],WHITE=[.93,.96,.97];
const gl=(c,k)=>c.map(v=>v*k);
function hitBox(o,d,c,h){let a=-1e9,b=1e9;for(let k=0;k<3;k++){if(Math.abs(d[k])<1e-6){if(Math.abs(o[k]-c[k])>h)return -1;continue}let p=(c[k]-h-o[k])/d[k],q=(c[k]+h-o[k])/d[k];if(p>q)[p,q]=[q,p];a=Math.max(a,p);b=Math.min(b,q);if(a>b)return -1}return a>0?a:b>0?b:-1}

/* ---------- Solid figures for mental rotation ---------- */
const ROT=[];for(const p of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])for(let s=0;s<8;s++){const g=[s&1?-1:1,s&2?-1:1,s&4?-1:1],par=[[0,1,2],[1,2,0],[2,0,1]].some(x=>x.join()===p.join())?1:-1;if(par*g[0]*g[1]*g[2]===1)ROT.push(c=>[c[p[0]]*g[0],c[p[1]]*g[1],c[p[2]]*g[2]])}
const canon=cells=>{const m=[0,1,2].map(k=>Math.min(...cells.map(c=>c[k])));return cells.map(c=>c.map((v,k)=>v-m[k]).join()).sort().join(' ')};
function figure(rng,n){
 for(let tries=0;tries<400;tries++){
  const cells=[[0,0,0]],has=c=>cells.some(x=>x.join()===c.join());let dir=[[1,0,0],[0,1,0],[0,0,1]][rng()*3|0],ok=true,used=new Set();
  const arms=n>8?4:3,len=Array(arms).fill(1);for(let k=n-1-arms;k>0;k--)len[rng()*arms|0]++;
  for(let a=0;a<arms&&ok;a++){for(let k=0;k<len[a];k++){const c=cells.at(-1).map((v,j)=>v+dir[j]);if(has(c)){ok=false;break}cells.push(c)}
   used.add(dir.findIndex(v=>v));const ax=[0,1,2].filter(k=>!dir[k]),x=ax.filter(k=>!used.has(k)),pick=(x.length?x:ax)[rng()*(x.length||2)|0];dir=[0,0,0];dir[pick]=rng()<.5?-1:1}
  if(!ok)continue;const mirror=cells.map(([x,y,z])=>[-x,y,z]),me=canon(cells);
  if(ROT.some(r=>canon(mirror.map(r))===me))continue; // must differ from its mirror image
  const mid=[0,1,2].map(k=>(Math.min(...cells.map(c=>c[k]))+Math.max(...cells.map(c=>c[k])))/2);
  if(Math.max(...cells.map(c=>Math.hypot(...c.map((v,k)=>v-mid[k]))))>3)continue;
  return cells.map(c=>c.map((v,k)=>v-mid[k]));
 }
 return [[-1,-.5,0],[0,-.5,0],[1,-.5,0],[1,.5,0],[1,.5,1]];
}

window.Arena3D=function(canvas,cb){
 const q=new URLSearchParams(location.search).get('q'),G=window.ArenaGfx?.(canvas,{lock:q===null?undefined:+q});
 if(!G?.ok)return {ok:false};
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let rng=Math.random,calm=false,clock=0,game='matrix3d',sparks=[],shake=0,from=1,log=[];
 const say=(id,s)=>cb.onState?.(id,s.phase==='over'||s.phase==='won'?{...s,log,calm}:s),sfx=(a,b)=>cb.onSfx?.(a,b),draw=G.draw;
 function burst(p,col,n=18){if(reduced)n=4;for(let k=0;k<n;k++){const a=Math.random()*6.283,e=(Math.random()-.3)*3,s=1.6+Math.random()*3.6;sparks.push({p:[...p],v:[Math.cos(a)*Math.cos(e)*s,Math.abs(Math.sin(e))*s+1,Math.sin(a)*Math.cos(e)*s],l:1,col})}}
 function bits(dt){sparks=sparks.filter(s=>{s.l-=dt*1.4;s.v[1]-=6*dt;s.p=s.p.map((v,k)=>v+s.v[k]*dt);if(s.l>0){draw('crystal',s.p,[s.l*5,s.l*7,0],.085*s.l,s.col,{glow:gl(s.col,.9),cast:false});return true}return false})}
 const water=(y=-3,col=[.02,.16,.2])=>draw('box',[0,y-.5,0],[0,0,0],[400,1.001,400],col,{kind:1,rough:.12,cast:false});
 const hills=(y,col,s=1)=>draw('hills',[0,y,0],[0,.6,0],[s,s,s],col,{rough:.95,cast:false});
 const NIGHT={top:[.02,.05,.16],hor:[.14,.4,.5],low:[.02,.07,.12],sun:[.45,.7,.55],sunCol:[1,.92,.78],stars:1};
 const DUSK={top:[.07,.07,.26],hor:[.93,.5,.4],low:[.09,.08,.2],sun:[-.35,.32,-.88],sunCol:[1,.72,.48],stars:.35};
 const DAY={top:[.2,.5,.8],hor:[.82,.92,.95],low:[.16,.4,.45],sun:[.5,.75,.35],sunCol:[1,.96,.86],stars:0};

 /* ---------- Rounds of single questions, shared by three games ---------- */
 const TOP=10; // highest level of the question games
 function quiz(id,total,limit,make){
  const s={phase:'idle',level:1,score:0,n:0,right:0,streak:0,rts:[],t:0,wait:0,top:1,item:null,given:null,ok:false};
  s.report=(phase='play',extra={})=>say(id,{phase,level:s.level,top:s.top,score:s.score,n:s.n,total,right:s.right,streak:s.streak,rt:s.rts.length?s.rts.reduce((a,b)=>a+b,0)/s.rts.length:0,...s.item?.info,...extra});
  s.next=()=>{if(s.n>=total){s.phase='over';s.report('over');return}s.n++;s.item=make(s);s.t=0;s.given=null;s.phase='ask';s.report()};
  s.start=()=>{const l=Math.min(from,TOP);Object.assign(s,{level:l,top:l,score:0,n:0,right:0,streak:0,rts:[]});s.next()};
  s.answer=a=>{
   if(s.phase!=='ask'||s.t<.18)return;s.given=a;s.ok=a===s.item.answer;s.phase='show';s.wait=s.ok?.55:1.7;log.push({ok:s.ok,t:s.t,late:a===null,tag:s.item.tag,half:!!s.item.half});
   if(s.ok){s.right++;s.streak++;s.rts.push(s.t);const quick=calm?0:Math.max(0,Math.round((1-s.t/limit(s.level))*5));s.score+=Math.round((10+quick)*s.level*(s.item.half?.5:1));sfx('match',s.streak);if(s.streak%3===0&&s.level<TOP){s.level++;s.top=Math.max(s.top,s.level);sfx('level')}}
   else{s.streak=0;s.level=Math.max(1,s.level-1);sfx('wrong')}
   s.report('answer',{ok:s.ok,late:a===null,answer:s.item.answer});
  };
  s.tick=dt=>{s.t+=dt;if(s.phase==='ask'&&!calm&&s.t>limit(s.level))s.answer(null);else if(s.phase==='show'&&(s.wait-=dt)<=0)s.next()};
  s.left=()=>calm||s.phase!=='ask'?0:clamp(1-s.t/limit(s.level),0,1);
  return s;
 }
 const timer=(s,p,r=1.2)=>{const f=s.left();if(!f)return;for(let k=0;k<24;k++)if(k/24<f){const a=k/24*2*PI;draw('sphere',[p[0]+Math.cos(a)*r,p[1],p[2]+Math.sin(a)*r],[0,0,0],.05,f<.3?RED:TEAL,{glow:gl(f<.3?RED:TEAL,.7),cast:false})}};

 /* ---------- 1. Cube of memory ---------- */
 const matrix=(()=>{
  const m={phase:'idle',level:1,score:0,lives:3,streak:0,cubes:[],seq:[],at:-1,t:0,i:0,yaw:.62,pitch:.44,ty:.62,tp:.44,lit:{},bad:-1,badT:0,back:false,size:2};
  const build=n=>{m.size=n;m.cubes=[];const g=1.16,o=(n-1)*g/2;for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++)m.cubes.push({id:m.cubes.length,p:[x*g-o,y*g-o,z*g-o],front:x===n-1||y===n-1||z===n-1})};build(2);
  const tell=(phase,x={})=>say('matrix3d',{phase,level:m.level,score:m.score,lives:m.lives,seqLen:m.seq.length,progress:m.i,streak:m.streak,back:m.back,...x});
  function round(){
   build(m.level<3?2:m.level<9?3:4);m.back=m.level>=5&&m.level%2===1;const len=Math.min(m.level<3?2+m.level:1+m.level,11),pool=m.cubes.filter(c=>c.front);m.seq=[];
   while(m.seq.length<len){const c=pool[rng()*pool.length|0].id;if(!m.seq.includes(c)||m.seq.length>=pool.length)m.seq.push(c)}
   m.ty=.62+Math.round((m.yaw-.62)/(2*PI))*2*PI;m.tp=.44;m.at=-1;m.t=.8;m.i=0;m.lit={};m.phase='watch';tell('watch');
  }
  return {s:m,turn(a,b){m.ty+=a;m.tp=clamp(m.tp+b,-.95,1.1)},
   idle(){m.phase='idle';build(3)},
   start(){Object.assign(m,{level:from,score:0,lives:calm?6:3,streak:0});round()},
   tap(x,y){
    if(m.phase!=='recall')return;const r=G.ray(x,y);let id=-1,b=1e9;for(const c of m.cubes){const t=hitBox(r.o,r.d,c.p,.46);if(t>0&&t<b){b=t;id=c.id}}if(id<0)return;
    const want=m.back?m.seq[m.seq.length-1-m.i]:m.seq[m.i],c=m.cubes[id];
    if(id===want){m.lit[id]=1;m.i++;m.streak++;m.score+=10*Math.min(5,1+(m.streak/4|0));burst(c.p,TEAL);sfx('match',m.i);if(m.i>=m.seq.length){log.push({ok:true,tag:m.back?'back':'fwd'});m.phase='between';m.t=1.1;sfx('level');tell('cleared');m.level++}else tell('recall')}
    else{log.push({ok:false,tag:m.back?'back':m.seq.includes(id)?'order':'place'});m.bad=id;m.badT=.6;m.lives--;m.streak=0;shake=.3;sfx('wrong');if(m.lives<=0){m.phase='over';tell('over')}else{m.phase='watch';m.at=-1;m.t=1;m.i=0;m.lit={};m.ty=.62+Math.round((m.yaw-.62)/(2*PI))*2*PI;m.tp=.44;tell('retry')}}
   },
   drag(dx,dy,d){m.ty=d.a-dx*.008;m.tp=clamp(d.b+dy*.006,-.95,1.1)},grab:()=>({a:m.ty,b:m.tp}),
   tick(dt){
    if(m.phase==='idle'&&!reduced)m.ty+=dt*.3;
    if(m.phase==='watch'&&(m.t-=dt)<=0){m.at++;if(m.at>=m.seq.length){m.at=-1;m.phase='recall';let turned=false;if(m.level>=2&&!reduced){m.ty+=(m.level>=6?PI:PI/2)*(m.level%2?1:-1);turned=true}tell('recall',{rotated:turned})}else{m.t=Math.max(calm?.8:.5,(calm?1.15:.95)-m.level*.04);sfx('note',m.at)}}
    if(m.phase==='between'&&(m.t-=dt)<=0)round();
    m.badT=Math.max(0,m.badT-dt);m.yaw=lerp(m.yaw,m.ty,clamp(dt*5,0,1));m.pitch=lerp(m.pitch,m.tp,clamp(dt*6,0,1));
   },
   draw(){
    const z=[0,0,6.6,8.8,11.4][m.size],R=[0,0,1.9,2.9,4][m.size],c=Math.cos(m.pitch),low=-R*.95-.6;
    G.scene({eye:[Math.sin(m.yaw)*c*z,Math.max(low+.5,Math.sin(m.pitch)*z),Math.cos(m.yaw)*c*z],target:[0,-.1,0],fov:46,wide:.4,sky:NIGHT,time:clock,shadow:R+2.6,fog:.012});
    water(low-.4);hills(low-1,[.07,.2,.24]);
    draw('cyl',[0,low,0],[0,0,0],[R*2.3,.3,R*2.3],[.12,.24,.3],{rough:.35,metal:.6});draw('ringRound',[0,low+.17,0],[PI/2,0,0],R*1.1,TEAL,{glow:gl(TEAL,.6),cast:false});
    const now=m.phase==='watch'&&m.at>=0&&m.t>.12?m.seq[m.at]:-1;
    for(const k of m.cubes){const w=k.id===now,l=m.lit[k.id],b=k.id===m.bad&&m.badT>0,wave=m.phase==='idle'?Math.max(0,Math.sin(clock*1.6+k.p[0]*1.3+k.p[1]+k.p[2]*.8)):0;
     const col=w?GOLD:l?TEAL:b?RED:[.2,.42,.55];draw('box',k.p,[0,0,0],w||l?.92:.82,col,{glow:w?gl(GOLD,.95):l?gl(TEAL,.55):b?gl(RED,.8):[0,.12*wave,.14*wave],rough:.18,metal:w||l?.2:.45})}
   }};
 })();

 /* ---------- 2. Focus tunnel ---------- */
 const tunnel=(()=>{
  const X=[-2.5,0,2.5],COL=[TEAL,GOLD,VIOLET],u={phase:'idle',lane:1,x:0,roll:0,speed:13,score:0,lives:3,combo:0,peak:1,passed:0,tries:0,rule:0,not:false,rt:11,waves:[],spawn:0,far:0,base:0,since:9};
  const level=()=>1+((u.passed+u.base)/5|0),mult=()=>Math.min(6,1+(u.combo/3|0));
  const tell=(phase='play',x={})=>say('tunnel3d',{phase,level:level(),score:u.score,lives:u.lives,combo:mult(),peakCombo:u.peak,rule:u.rule,not:u.not,passed:u.passed,attempts:u.tries,...x});
  function wave(){
   const n=level(),cols=n>=3?3:2,safe=rng()*3|0,other=c=>{const o=[0,1,2].slice(0,cols).filter(v=>v!==c);return o[rng()*o.length|0]};
   u.waves.push({z:-64,done:false,shut:n>=6&&rng()<.4,cells:[0,1,2].map(l=>u.not?(l===safe?other(u.rule):rng()<.6?u.rule:-1):(l===safe?u.rule:u.tries+u.waves.length>1&&rng()<.65?other(u.rule):-1)),safe});
  }
  return {s:u,idle(){u.phase='idle';u.waves=[]},
   start(){Object.assign(u,{phase:'play',lane:1,x:0,base:(from-1)*5,since:9,speed:calm?8.5:Math.min(21,13+(from-1)*1.1),score:0,lives:calm?6:3,combo:0,peak:1,passed:0,tries:0,rule:0,not:false,rt:calm?16:11,waves:[],spawn:.4});tell()},
   lane(l){if(u.phase==='play'){const n=clamp(l,0,2);if(n!==u.lane){u.lane=n;sfx('move')}}},move(d){this.lane(u.lane+d)},
   swipe(d){this.move(d)},tapSide(f){this.lane(f<.36?0:f>.64?2:1)},
   tick(dt){
    const v=u.phase==='play'?u.speed:6;u.far=(u.far+v*dt)%6;
    if(u.phase!=='play'){u.x=Math.sin(clock*.7)*1.4;u.roll=-Math.cos(clock*.7)*.25;return}
    const dx=X[u.lane]-u.x;u.x+=dx*clamp(dt*11,0,1);u.roll=lerp(u.roll,clamp(-dx*.3,-.7,.7),clamp(dt*9,0,1));
    if((u.rt-=dt)<=0&&u.waves.every(w=>w.done||w.z>-1)){const n=level(),old=u.rule;u.rule=(old+1+(n>=3?rng()*2|0:0))%(n>=3?3:2);u.not=n>=5&&rng()<.45;u.rt=calm?15:Math.max(6.5,11-n*.5);u.spawn=Math.max(u.spawn,.5);u.since=0;sfx('rule');tell('play',{ruleShift:true})}
    // The colour rule never changes while gates are already on their way
    if((u.spawn-=dt)<=0&&u.rt>0){wave();u.spawn=calm?3:Math.max(1.15,2.3-(u.passed+u.base*.6)*.03)}
    for(const w of u.waves){w.z+=u.speed*dt;if(!w.done&&w.z>=-.4){w.done=true;u.tries++;u.since++;log.push({ok:u.lane===w.safe,tag:u.not?'not':u.since<=2?'shift':'stay'});
      if(u.lane===w.safe){u.passed++;u.combo++;u.peak=Math.max(u.peak,mult());u.score+=20*mult();u.speed=calm?Math.min(11,8.5+u.passed*.08):Math.min(27,13+(from-1)*1.1+u.passed*.38);burst([u.x,0,-1],COL[w.cells[w.safe]],22);sfx('match',u.combo)}
      else{u.lives--;u.combo=0;shake=.4;burst([u.x,0,-1],RED,22);sfx('wrong')}
      if(u.lives<=0||(calm&&u.tries>=40)){u.phase='over';tell('over');return}tell()}}
    u.waves=u.waves.filter(w=>w.z<9);
   },
   draw(){
    G.scene({eye:[u.x*.42,2.1,6.6],target:[u.x*.3,.25,-12],fov:56,wide:.62,sky:DUSK,time:clock,shadow:6,at:[0,0,-2],fog:.0125});
    const c=COL[u.rule];hills(-6,[.2,.14,.3],1);draw('box',[0,-2.6,0],[0,0,0],[300,1.001,300],[.05,.05,.12],{kind:1,rough:.1,cast:false});
    for(let k=0;k<13;k++){const z=6-k*6+u.far;draw('ring',[0,.3,z],[0,0,(reduced?0:clock*.12)+k*.25],[6.2,5.2,1.6],c,{glow:gl(c,.55),rough:.3,cast:false})}
    for(const x of X)draw('box',[x,-1.35,-28],[0,0,0],[.09,.06,76],[.3,.55,.62],{glow:[.05,.2,.24],cast:false});
    for(const w of u.waves)w.cells.forEach((k,l)=>{
     const x=X[l],z=w.z;if(k<0){for(let b=0;b<3;b++)draw('box',[x,-.85+b*.85,z],[0,0,0],[2.1,.7,.42],[.45,.13,.16],{glow:[.16,.02,.02],rough:.5});return}
     const g=COL[k],o={glow:gl(g,.75),rough:.25};draw('box',[x-1,0,z],[0,0,0],[.2,2.5,.3],g,o);draw('box',[x+1,0,z],[0,0,0],[.2,2.5,.3],g,o);draw('box',[x,1.2,z],[0,0,0],[2.2,.2,.3],g,o);
     // a different sign inside each colour, so the game does not depend on seeing colour
     const sign=k===0?'crystal':k===1?'box':'sphere';if(!w.shut||z>-34)draw(sign,[x,.1,z],[reduced?.4:clock*1.4,clock*1.8,0],k===1?.52:.36,g,{glow:gl(g,.5),rough:.15,metal:.3});
    });
    const M=G.trs(u.x,-.35+(reduced?0:Math.sin(clock*4)*.05),.2,-.02,0,u.roll,1,1,1);
    draw('delta',[0,0,0],[0,0,0],[1.05,1,1],WHITE,{m:M,rough:.25,metal:.5});draw('sphere',[0,.12,.02],[0,0,0],[.17,.13,.42],[.06,.2,.3],{m:M,rough:.05,metal:.7});
    for(const s of [-1,1]){draw('cyl',[s*.42,.02,.5],[PI/2,0,0],[.2,.4,.2],[.3,.36,.42],{m:M,metal:.8,rough:.3});draw('sphere',[s*.42,.02,.78],[0,0,0],[.09,.09,.3+Math.sin(clock*30+s)*.06],[.5,1,.95],{m:M,glow:[.5,1,.95],cast:false})}
   }};
 })();

 /* ---------- 3. Labyrinth ---------- */
 const zen=(()=>{
  const L=window.ARENA_LEVELS,z={phase:'idle',level:0,score:0,x:0,z:0,vx:0,vz:0,tx:0,tz:0,ax:0,az:0,got:[],gate:0,falls:0,drop:0},r=.32;
  const tell=(phase,x={})=>say('zen3d',{phase,level:z.level+1,totalLevels:L.length,score:z.score,crystals:z.got.filter(Boolean).length,totalCrystals:z.got.length,falls:z.falls,...x});
  const load=n=>{z.level=n;const l=L[n];Object.assign(z,{x:l.start[0],z:l.start[1],vx:0,vz:0,tx:0,tz:0,ax:0,az:0,drop:0,got:l.crystals.map(()=>false)})};load(0);
  const push=(cx,cz,w,d)=>{const nx=clamp(z.x,cx-w/2,cx+w/2),nz=clamp(z.z,cz-d/2,cz+d/2),dx=z.x-nx,dz=z.z-nz,e=Math.hypot(dx,dz);if(e<r&&e>1e-4){const a=dx/e,b=dz/e;z.x+=a*(r-e);z.z+=b*(r-e);const v=z.vx*a+z.vz*b;if(v<0){z.vx-=1.35*v*a;z.vz-=1.35*v*b}}};
  return {s:z,load,idle(){z.phase='idle';load(0)},start(){z.score=0;z.falls=0;z.phase='play';load(from<=L.length?from-1:0);tell('play')},
   tilt(a,b){z.ax=clamp(a,-.28,.28);z.az=clamp(b,-.28,.28)},drag(dx,dy){this.tilt(dy*.003,dx*.003)},release(){this.tilt(0,0)},
   tick(dt){
    const l=L[z.level];if(l.gate)z.gate=Math.sin(clock*l.gate.spd*(calm?.6:1))*l.gate.amp;
    if(z.phase!=='play'){z.tx=reduced?0:Math.sin(clock*.6)*.07;z.tz=reduced?0:Math.cos(clock*.5)*.07;return}
    if(z.drop>0){if((z.drop-=dt)<=0){Object.assign(z,{x:l.start[0],z:l.start[1],vx:0,vz:0,drop:0})}return}
    z.tx=lerp(z.tx,z.ax,clamp(dt*9,0,1));z.tz=lerp(z.tz,z.az,clamp(dt*9,0,1));const g=calm?13:20;
    for(let k=0;k<3;k++){const h=dt/3;z.vx+=Math.sin(z.tz)*g*h;z.vz+=Math.sin(z.tx)*g*h;const f=Math.exp(-(calm?3.4:2.6)*h);z.vx*=f;z.vz*=f;z.x+=z.vx*h;z.z+=z.vz*h;const B=4.68-r;if(Math.abs(z.x)>B){z.x=Math.sign(z.x)*B;z.vx*=-.35}if(Math.abs(z.z)>B){z.z=Math.sign(z.z)*B;z.vz*=-.35}for(const w of l.walls)push(...w);if(l.gate)push(z.gate,l.gate.z,l.gate.w,l.gate.d)}
    l.crystals.forEach(([a,b],k)=>{if(!z.got[k]&&Math.hypot(z.x-a,z.z-b)<r+.36){z.got[k]=true;z.score+=50;burst([a,.5,b],TEAL);sfx('crystal',k);tell('play')}});
    for(const [a,b] of l.holes)if(Math.hypot(z.x-a,z.z-b)<.4){z.x=a;z.z=b;z.drop=.7;z.falls++;z.score=Math.max(0,z.score-(calm?0:10));sfx('wrong');tell('hole');return}
    if(z.got.every(Boolean)&&Math.hypot(z.x-l.goal[0],z.z-l.goal[1])<.55){z.score+=100*(z.level+1);burst([l.goal[0],.5,l.goal[1]],GOLD,30);sfx('level');if(z.level+1<L.length){load(z.level+1);tell('next')}else{z.phase='won';tell('won')}}
   },
   draw(){
    const l=L[z.level];G.scene({eye:[0,11.4,7.6],target:[0,0,.25],fov:46,wide:.5,sky:DAY,time:clock,shadow:7.4,fog:.006});water(-3.4,[.03,.34,.4]);
    G.pre(G.trs(0,0,0,z.tx,0,-z.tz,1,1,1));const wood=[.52,.31,.16],w2=[.72,.5,.28];
    draw('box',[0,-.3,0],[0,0,0],[10.3,.6,10.3],[.86,.82,.74],{rough:.55});
    for(const s of [-1,1]){draw('box',[0,.12,s*4.95],[0,0,0],[10.4,1.1,.5],wood,{rough:.38});draw('box',[s*4.95,.12,0],[0,0,0],[.5,1.1,10.4],wood,{rough:.38})}
    for(const [x,y,w,d] of l.walls)draw('box',[x,.3,y],[0,0,0],[w,.66,d],w2,{rough:.4});
    if(l.gate)draw('box',[z.gate,.3,l.gate.z],[0,0,0],[l.gate.w,.6,l.gate.d],RED,{rough:.3,glow:[.12,.01,.01]});
    for(const [x,y] of l.holes){draw('cyl',[x,.0,y],[0,0,0],[.86,.03,.86],[.015,.02,.03],{rough:1,cast:false});draw('ringRound',[x,.015,y],[PI/2,0,0],.45,[.7,.2,.16],{rough:.3,cast:false})}
    const open=z.got.every(Boolean);draw('cyl',[l.goal[0],.01,l.goal[1]],[0,0,0],[1,.04,1],open?GOLD:[.45,.52,.56],{glow:open?gl(GOLD,.6):[0,0,0],cast:false});draw('ringRound',[l.goal[0],.06,l.goal[1]],[PI/2,0,0],[.58,.58,1.4],open?GOLD:[.5,.58,.62],{glow:open?gl(GOLD,.8):[0,0,0],metal:.8,rough:.2});
    l.crystals.forEach(([x,y],k)=>{if(!z.got[k])draw('crystal',[x,.55+(reduced?0:Math.sin(clock*2.6+k)*.08),y],[0,clock*1.8+k,0],[.24,.38,.24],TEAL,{glow:gl(TEAL,.42),rough:.08,metal:.2})});
    const s=z.drop>0?z.drop/.7:1;draw('sphere',[z.x,r*s-(1-s)*.35,z.z],[0,0,0],r*Math.max(.05,s),[.82,.88,.92],{metal:1,rough:.1});
   }};
 })();

 /* ---------- 4. Flock: follow the bird in the middle ---------- */
 const birds=(()=>{
  const DIR=[0,PI/2,PI,-PI/2]; // up, left, down, right on the screen
  const s=quiz('birds3d',24,l=>3.4-l*.24,s=>{
   const l=s.level,four=l>=3,a=four?rng()*4|0:rng()<.5?1:3,opts=(four?[0,1,2,3]:[1,3]).filter(v=>v!==a),clash=rng()<.68,b=clash?opts[rng()*opts.length|0]:a;
   const row=k=>Array.from({length:k},(_,i)=>[(i-(k-1)/2)*2.1,0]),pos=l<2?row(3):l<4?row(5):l===4?[[0,0],[-2.1,0],[2.1,0],[0,-2.1],[0,2.1]]:[-1,0,1].flatMap(x=>[-1,0,1].map(y=>[x*2.1,y*2.1]));
   const anti=l>=7&&rng()<.35;
   return {answer:anti?(a+2)%4:a,tag:anti?'anti':clash?'clash':'same',birds:pos.map(p=>{const mid=!p[0]&&!p[1];return {p,d:mid?a:l>=7&&clash?opts[rng()*opts.length|0]:b,mid,gold:mid?anti:l>=7&&rng()<.3,f:Math.random()*6}}),hide:l>=6?Math.max(.45,.95-l*.07)*(calm?2:1):0,info:{four,anti}};
  });
  function bird(p,h,f,col,sc=1){
   const M=G.trs(p[0],p[1],p[2],0,h,0,sc,sc,sc),w=reduced?.12:Math.sin(clock*7+f)*.42+.1,o={m:M,rough:.6};
   draw('sphere',[0,0,.02],[0,0,0],[.23,.19,.62],col,o);draw('sphere',[0,.07,-.56],[0,0,0],[.19,.18,.22],col,o);draw('cone',[0,.06,-.88],[-PI/2,0,0],[.17,.34,.17],[1,.55,.1],o);
   draw('wing',[.1,.04,-.02],[0,0,w],[1,1,1.1],col,o);draw('wing',[-.1,.04,-.02],[0,0,-w],[-1,1,1.1],col,o);draw('cone',[0,.03,.78],[-PI/2,0,0],[.6,.55,.07],[.25,.38,.48],o);
  }
  return {s,idle(){s.phase='idle'},start:s.start,act:s.answer,tick:s.tick,
   draw(){
    G.scene({eye:[0,12,5.4],target:[0,0,.1],fov:46,wide:.46,sky:{...DAY,hor:[1,.86,.72],top:[.3,.55,.82],sun:[-.55,.62,-.5],sunCol:[1,.85,.62]},time:clock,shadow:9,fog:.004});
    water(-4,[.02,.3,.38]);[[-9,-9,2.3],[10,-6,1.7],[-10,6,1.5],[8,9,2]].forEach(([x,y,r],k)=>{draw('sphere',[x,-4.1,y],[0,0,0],[r,.5,r],[.9,.8,.58],{rough:.9});draw('sphere',[x,-3.9,y],[0,0,0],[r*.7,.8,r*.65],[.24,.5,.28],{rough:.95});for(let n=0;n<4;n++)draw('cone',[x+Math.cos(n*1.7+k)*r*.35,-2.9,y+Math.sin(n*1.7+k)*r*.35],[0,0,0],[.7,1.5,.7],[.12,.4,.26],{rough:.9})});
    if(s.phase==='idle'||!s.item){for(let k=-2;k<3;k++)bird([k*2.1-(clock*.0),0,Math.abs(k)*1.1-1],0,k,WHITE);return}
    const it=s.item,intro=clamp(s.t/.22,0,1),gone=s.phase==='show'?(s.ok?s.wait<.55?.55-s.wait:0:0):0,hid=s.phase==='ask'&&it.hide&&s.t>it.hide;
    for(const b of it.birds){const h=DIR[b.d],e=gone*gone*22,x=b.p[0]-Math.sin(h)*e,y=b.p[1]-Math.cos(h)*e,k=hid?0:s.phase==='ask'?.5+.5*intro:1;
     if(k>.01)bird([x,0,y],h,b.f,s.phase==='show'&&b.mid?(s.ok?[.35,.95,.7]:[1,.72,.3]):b.gold?[1,.7,.12]:WHITE,k*.94);else draw('sphere',[x,0,y],[0,0,0],[.75,.3,.6],[1,1,1],{rough:1});
     if(b.mid&&(s.level<2||s.phase==='show'))draw('ringRound',[b.p[0],-.4,b.p[1]],[PI/2,0,0],1.05,s.phase==='show'&&!s.ok?GOLD:TEAL,{glow:gl(s.phase==='show'&&!s.ok?GOLD:TEAL,.6),cast:false})}
    timer(s,[0,-.6,0],G.aspect<.9?3.6:5.6);
   }};
 })();

 /* ---------- 5. Twist: same figure or its mirror image? ---------- */
 const twist=(()=>{
  let yaw=0,spin=0;
  const s=quiz('twist3d',16,l=>20-l*1.2,s=>{
   yaw=spin=0;const l=s.level,cells=figure(rng,Math.min(10,5+(l+1>>1))),same=rng()<.5,a=(l<3?.7+rng()*.8:1.1+rng()*1.7)*(rng()<.5?-1:1),view=[.5,.5+rng()*.4,0];
   const R=l<3?[0,a,0]:l<5?[a*.55,a,0]:[a*.8,a,(rng()-.5)*2.2];return {answer:same,tag:same?'same':'mirror',cells,other:same?cells:cells.map(([x,y,z])=>[-x,y,z]),view,R,info:{}};
  });
  function fig(cells,c,rots,col,glow){let M=G.trs(...c,0,0,0,.8,.8,.8);for(const r of rots)M=G.mul(M,G.trs(0,0,0,...r,1,1,1));for(const p of cells)draw('box',p,[0,0,0],.985,col,{m:M,rough:.28,metal:.1,glow})}
  return {s,idle(){s.phase='idle';s.item=null},start:s.start,act:s.answer,tick(dt){s.tick(dt);spin+=(yaw-spin)*clamp(dt*8,0,1)},
   drag(dx,dy,d){if(s.phase==='ask'){yaw=d.a+dx*.012;if(Math.abs(dx)>12)s.item.half=true}},grab:()=>({a:yaw}),turn(a){if(s.phase==='ask'){yaw+=a;s.item.half=true}},
   draw(){
    const tall=G.aspect<.95,A=tall?[0,2.15,0]:[-2.9,.1,0],B=tall?[0,-2.15,0]:[2.9,.1,0];
    G.scene({eye:[0,tall?.6:1.7,tall?13:10.5],target:[0,tall?0:-.1,0],fov:46,wide:tall?.27:.66,sky:{...NIGHT,hor:[.42,.3,.6],top:[.07,.05,.2],low:[.06,.05,.14],sunCol:[1,.86,.8],sun:[.4,.75,.75]},time:clock,shadow:6.5,fog:.006});
    water(tall?-5.6:-3.6,[.1,.08,.22]);hills(tall?-6:-4,[.2,.15,.36]);
    for(const p of tall?[B]:[A,B])draw('cyl',[p[0],p[1]-(tall?2.05:2.75),0],[0,0,0],[3,.14,3],[.24,.2,.42],{rough:.25,metal:.5});
    if(!s.item){const c=[[-1,-.5,-.5],[0,-.5,-.5],[1,-.5,-.5],[1,.5,-.5],[1,.5,.5]];fig(c,A,[[.4,clock*.5,0]],TEAL);fig(c.map(([x,y,z])=>[-x,y,z]),B,[[.4,-clock*.5,0]],GOLD);return}
    const it=s.item,show=s.phase==='show',g=show?(s.ok?gl(TEAL,.25):gl(RED,.22)):[0,0,0],back=show&&!s.ok?clamp(1.6-s.wait*1.4,0,1):0;
    fig(it.cells,A,[it.view],[.2,.68,.72],g);fig(it.other,B,[it.view,[0,spin*(1-back),0],it.R.map(v=>v*(1-back))],[.96,.66,.26],g);timer(s,tall?[0,-4.05,0]:[0,-2.2,0],tall?1.8:.6);
   }};
 })();

 /* ---------- 6. Sorting: the rule keeps changing ---------- */
 const sort=(()=>{
  let rule=0,left=4,flip=false;
  const s=quiz('sort3d',30,l=>3.6-l*.24,s=>{
   if(s.n===1){rule=0;left=4;flip=false}let shift=false;if(left--<=0){const n=s.level>=4?3:2;rule=(rule+1+(n>2?rng()*2|0:0))%n;left=Math.max(1,5-(s.level>>1))-(rng()<.4?1:0);shift=true;flip=s.level>=7&&rng()<.4;sfx('rule')}
   const v=[rng()<.5?0:1,rng()<.5?0:1,rng()<.5?0:1];return {answer:flip?1-v[rule]:v[rule],tag:flip?'flip':shift?'shift':'stay',v,rule,info:{rule,shift,flip}};
  });
  function thing(v,p,o={}){const k=(v[2]?1.35:.72)*(o.k||1),c=v[0]?GOLD:TEAL,r=reduced?.5:clock*.9;if(v[1])draw('sphere',p,[0,r,0],.46*k,c,{rough:.2,metal:.25,...o});else draw('box',p,[.3,r,0],.78*k,c,{rough:.2,metal:.25,...o})}
  return {s,idle(){s.phase='idle';s.item=null},start:s.start,act:s.answer,tick:s.tick,
   draw(){
    G.scene({eye:[0,4.3,8.4],target:[0,.4,-1],fov:46,wide:.5,sky:{...NIGHT,hor:[.24,.5,.62],top:[.05,.12,.3]},time:clock,shadow:6.5,fog:.013});
    draw('box',[0,-1.5,0],[0,0,0],[300,1.001,300],[.1,.18,.24],{kind:2,rough:.3,cast:false});hills(-2,[.09,.22,.3]);
    draw('box',[0,-.72,-8],[0,0,0],[1.8,.35,18],[.16,.2,.26],{rough:.4,metal:.6});for(let k=0;k<14;k++)draw('box',[0,-.52,-16+((k*1.3+(reduced?0:clock*1.4))%18)],[0,0,0],[1.6,.06,.5],[.3,.36,.42],{rough:.5});
    for(const x of [-.98,.98])draw('box',[x,-.45,-8],[0,0,0],[.12,.2,18],TEAL,{glow:[.04,.3,.28]});
    const it=s.item,R=it?it.rule:0,W=G.aspect<.9?1.95:3;
    for(const k of [0,1]){const x=k?W:-W,c=R===0?(k?GOLD:TEAL):[.82,.88,.95],hit=s.phase==='show'&&it.answer===k;
     draw('ringRound',[x,.75,.2],[0,0,0],[1.15,1.15,2.2],c,{glow:gl(c,hit?1:.5),rough:.2,metal:.5});draw('cyl',[x,-.75,.2],[0,0,0],[1,.7,1],[.2,.26,.34],{rough:.35,metal:.6});
     const h={cast:false,glow:gl(c,.3)};if(R===0)draw('crystal',[x,.75,.2],[0,clock,0],[.32,.5,.32],c,h);else if(R===1)k?draw('sphere',[x,.75,.2],[0,0,0],.5,c,h):draw('box',[x,.75,.2],[.3,clock*.6,0],.8,c,h);else draw('crystal',[x,.75,.2],[0,clock,0],k?[.6,.9,.6]:[.2,.32,.2],c,h)}
    if(!it){thing([0,0,1],[0,.35,1]);return}
    let p=[0,.35,lerp(-9,1.4,1-Math.pow(1-clamp(s.t/.45,0,1),3))];if(s.phase==='show'&&s.given!==null){const e=clamp(1-(s.wait-(s.ok?.1:.8))/.45,0,1),x=s.given?W:-W;p=[lerp(0,x,e),.35+Math.sin(e*PI)*1.1+.4*e,lerp(1.4,.2,e)];if(e>=1&&s.ok)return}
    thing(it.v,p,s.phase==='show'&&!s.ok?{glow:gl(RED,.5)}:{});timer(s,[0,-.4,1.4],1.2);
   }};
 })();

 /* ---------- 7. N-back on nine pillars ---------- */
 const back=(()=>{
  const s={phase:'idle',n:1,seq:[],i:-1,t:0,score:0,hit:0,miss:0,fa:0,block:0,said:false,flash:0,ok:false,top:1,right:0,total:0},gap=()=>calm?3.4:Math.max(2,2.7-s.block*.12),B=4;
  const tell=(phase='play',x={})=>say('nback3d',{phase,level:s.n,top:s.top,score:s.score,n:Math.max(0,s.i+1),total:s.seq.length,block:s.block,blocks:B,right:s.right,all:s.total,...x});
  function block(){s.block++;const len=12+s.n,q=[];for(let k=0;k<len;k++){let v;if(k>=s.n&&rng()<.34)v=q[k-s.n];else do v=rng()*9|0;while(k>=s.n&&v===q[k-s.n]);q.push(v)}for(let k=s.n,c=0;k<len;k++){if(q[k]===q[k-s.n])c++;if(k===len-1&&c<2){q[s.n+2]=q[2];q[len-1]=q[len-1-s.n]}}
   Object.assign(s,{seq:q,i:-1,t:1.6,hit:0,miss:0,fa:0,phase:'ready'});tell('ready')}
  const target=()=>s.i>=s.n&&s.seq[s.i]===s.seq[s.i-s.n];
  function close(){if(s.i<0)return;s.total++;if(s.said||target())log.push({ok:s.said&&target(),tag:target()?'hit':'fa'});if(target()&&!s.said){s.miss++;s.ok=false;s.flash=.4;sfx('move');tell('missed')}else if(!target()&&!s.said)s.right++}
  return {s,idle(){s.phase='idle'},start(){const n=Math.min(from,5);Object.assign(s,{n,top:n,score:0,block:0,right:0,total:0});block()},
   act(){if(s.phase!=='play'||s.said||s.i<0)return;s.said=true;s.ok=target();s.flash=.5;if(s.ok){s.hit++;s.right++;s.score+=20*s.n;sfx('match',s.hit);burst(pos(s.seq[s.i],1.4),TEAL)}else{s.fa++;s.score=Math.max(0,s.score-5);shake=.15;sfx('wrong')}tell('play',{ok:s.ok})},
   tap(){this.act()},
   tick(dt){
    s.flash=Math.max(0,s.flash-dt);if(s.phase!=='play'&&s.phase!=='ready')return;if((s.t-=dt)>0)return;
    if(s.phase==='ready')s.phase='play';else close();s.i++;s.said=false;
    if(s.i>=s.seq.length){const hits=s.hit+s.miss,rate=hits?(s.hit-s.fa)/hits:0;const was=s.n;if(rate>=.75)s.n=Math.min(5,s.n+1);else if(rate<.35)s.n=Math.max(1,s.n-1);s.top=Math.max(s.top,was);if(s.n>was)sfx('level');if(s.block>=B){s.phase='over';tell('over')}else block();return}
    s.t=gap();sfx('note',s.seq[s.i]);tell();
   },
   draw(){
    G.scene({eye:[0,7.4,8.6],target:[0,.1,.2],fov:46,wide:.43,sky:{top:[.16,.26,.5],hor:[.95,.78,.72],low:[.2,.24,.4],sun:[-.5,.6,-.35],sunCol:[1,.86,.7],stars:.2},time:clock,shadow:6.5,fog:.009});water(-1.5,[.06,.22,.34]);hills(-2.5,[.34,.34,.52]);
    const on=s.phase==='play'&&s.i>=0&&gap()-s.t<(calm?1.6:1.05)?s.seq[s.i]:-1,demo=s.phase==='idle'?(clock*.8|0)*4%9:-1;
    for(let k=0;k<9;k++){const p=pos(k,0),a=k===on||k===demo,c=a?(s.flash>0&&s.said?(s.ok?TEAL:RED):GOLD):[.62,.68,.76];draw('pillar',[p[0],.2,p[2]],[0,0,0],[1.15,1.6,1.15],[.8,.78,.8],{rough:.7});draw('cyl',[p[0],.24,p[2]],[0,0,0],[1.2,.1,1.2],c,{glow:a?gl(c,.8):[0,0,0],rough:.3});if(a){draw('crystal',[p[0],1.15+Math.sin(clock*3)*.06,p[2]],[0,clock*2,0],[.42,.68,.42],c,{glow:gl(c,.6),rough:.08})}}
   }};
  function pos(k,y){return [(k%3-1)*2.15,y,((k/3|0)-1)*2.15]}
 })();

 /* ---------- 8. Garden: go or stop ---------- */
 const garden=(()=>{
  const total=40,F=[[-2.2,.55,.2],[0,.95,-.7],[2.2,.5,.3]],s={phase:'idle',level:1,top:1,score:0,n:0,right:0,streak:0,rts:[],kind:0,at:0,t:0,said:false,flash:0,ok:false,bad:0,fa:0,miss:0};
  const show=()=>calm?2.1:Math.max(.72,1.5-s.level*.11),gap=()=>calm?.9:Math.max(.35,.8-s.level*.05),strict=()=>s.level>=4;
  const tell=(phase='play',x={})=>say('garden3d',{phase,level:s.level,top:s.top,score:s.score,n:s.n,total,right:s.right,fa:s.fa,miss:s.miss,strict:strict(),rt:s.rts.length?s.rts.reduce((a,b)=>a+b,0)/s.rts.length:0,...x});
  // kind: 0 blue butterfly (go) · 1 bee (stop) · 2 orange butterfly (go, but stop from level 4)
  const isGo=()=>s.kind===0||(s.kind===2&&!strict());
  function next(){if(s.n>=total){s.phase='over';tell('over');return}s.n++;const r=rng();s.kind=strict()?(r<.66?0:r<.84?1:2):(r<.45?0:r<.72?2:1);let a;do a=rng()*3|0;while(a===s.at&&rng()<.8);s.at=a;s.t=0;s.said=false;s.phase='on';tell()}
  function mark(ok){log.push({ok,t:s.t,tag:isGo()?'go':'stop'});s.ok=ok;s.flash=.45;if(ok){s.right++;s.streak++;if(s.streak%5===0&&s.level<9){s.level++;s.top=Math.max(s.top,s.level);s.streak=0;sfx('level')}}else{s.streak=0;if(++s.bad%2===0&&s.level>1)s.level--;sfx('wrong')}}
  function flower(p,c,k){draw('cyl',[p[0],p[1]/2-1,p[2]],[0,0,0],[.09,p[1]+2-.1,.09],[.2,.5,.24],{rough:.8});for(let n=0;n<9;n++){const a=n/9*2*PI+k;draw('sphere',[p[0]+Math.cos(a)*.56,p[1]+.02,p[2]+Math.sin(a)*.56],[0,-a,0],[.36,.07,.2],c,{rough:.55})}draw('sphere',[p[0],p[1]+.05,p[2]],[0,0,0],[.33,.17,.33],[1,.78,.25],{rough:.8})}
  function fly(p,kind,k){
   const M=G.trs(p[0],p[1],p[2],.35,.35,0,k,k,k),o={m:M,rough:.5};
   if(kind===1){for(let n=0;n<4;n++)draw('sphere',[0,0,-.3+n*.2],[0,0,0],[.25-Math.abs(n-1.4)*.03,.24-Math.abs(n-1.4)*.03,.15],n%2?[.1,.08,.06]:[1,.76,.1],o);draw('sphere',[0,.02,-.5],[0,0,0],.17,[.12,.1,.08],o);const w=reduced?.4:.4+Math.sin(clock*60)*.35;for(const q of [-1,1])draw('sphere',[q*.34,.28,-.08],[0,0,q*w],[.34,.02,.17],[.85,.93,1],{...o,rough:.1})}
   else{const c=kind?[1,.5,.12]:[.16,.5,1],w=reduced?.5:.35+Math.abs(Math.sin(clock*8))*.8;draw('sphere',[0,0,0],[0,0,0],[.07,.07,.42],[.12,.1,.14],o);draw('sphere',[0,.03,-.42],[0,0,0],.09,[.12,.1,.14],o);draw('petal',[.04,0,0],[0,0,w],1.05,c,{...o,glow:gl(c,.12)});draw('petal',[-.04,0,0],[0,0,-w],[-1.05,1.05,1.05],c,{...o,glow:gl(c,.12)})}
  }
  return {s,idle(){s.phase='idle'},start(){const l=Math.min(from,9);Object.assign(s,{level:l,top:l,score:0,n:0,right:0,streak:0,rts:[],bad:0,fa:0,miss:0,flash:0});next()},
   act(){if(s.phase!=='on'||s.said)return;s.said=true;const g=isGo();if(g){s.rts.push(s.t);s.score+=10*s.level+(calm?0:Math.max(0,Math.round((1-s.t/show())*8)));burst([F[s.at][0],F[s.at][1]+.7,F[s.at][2]],s.kind?[1,.6,.2]:[.4,.7,1]);sfx('match',s.streak)}else{s.fa++;shake=.25}mark(g);tell('play',{ok:g,bee:!g})},
   tap(){this.act()},
   tick(dt){s.flash=Math.max(0,s.flash-dt);if(s.phase==='on'){s.t+=dt;if(s.t>show()){if(!s.said){const g=isGo();if(g)s.miss++;else s.score+=10*s.level;mark(!g);tell('play',{ok:!g,held:!g})}s.phase='off';s.t=0}}else if(s.phase==='off'&&(s.t+=dt)>gap())next()},
   draw(){
    G.scene({eye:[0,3.6,7.6],target:[0,.75,0],fov:46,wide:.46,sky:{...DAY,hor:[.98,.9,.78],top:[.32,.62,.86],sun:[.5,.7,.5]},time:clock,shadow:6,fog:.008});
    draw('sphere',[0,-41,0],[0,0,0],[60,40,60],[.32,.58,.28],{rough:.95});hills(-5,[.36,.6,.5]);
    for(let k=0;k<44;k++){const a=k*2.4,r=2.2+k*.17,x=Math.cos(a)*r*1.4,z=Math.sin(a)*r-1.6;draw('cone',[x,-.85-r*.018,z],[Math.sin(clock+k)*.06,a,.1],[.09,.55+(k%4)*.12,.09],k%3?[.24,.52,.22]:[.4,.64,.26],{rough:.9})}
    for(let k=0;k<9;k++){const a=k*1.9+.6,r=4+k*.35;draw('sphere',[Math.cos(a)*r*1.3,-.75,Math.sin(a)*r-3],[0,0,0],.13,[[1,.8,.85],[1,1,.9],[.85,.75,1]][k%3],{rough:.7})}
    F.forEach((p,k)=>flower(p,[[.96,.5,.66],[.98,.95,.9],[.7,.52,.95]][k],k));
    if(s.phase==='idle'){fly([-2.2+Math.sin(clock)*.2,1.35,.3],0,1);fly([2.2,1.3+Math.sin(clock*2)*.1,.4],1,1);return}
    if(s.phase==='on'){const p=F[s.at],k=clamp(s.t/.14,0,1);let y=p[1]+.62;if(s.said){y+=(1-s.flash/.45)*2.4}fly([p[0],y+(1-k)*1.2,p[2]+.1],s.kind,.45+.6*k)}
    if(s.flash>0){const p=F[s.at],c=s.ok?TEAL:RED;draw('ringRound',[p[0],p[1]+.2,p[2]],[PI/2,0,0],1.1+(1-s.flash/.45)*.7,c,{glow:gl(c,1),cast:false})}
   }};
 })();

 const games={matrix3d:matrix,tunnel3d:tunnel,zen3d:zen,birds3d:birds,twist3d:twist,sort3d:sort,nback3d:back,garden3d:garden},now=()=>games[game];

 /* ---------- Loop and touch ---------- */
 let last=performance.now(),raf=0;
 function step(dt){clock+=dt;now().tick(dt);now().draw();bits(dt);if(shake>0)shake=Math.max(0,shake-dt);G.flush()}
 function frame(t){raf=requestAnimationFrame(frame);if(G.lost||document.hidden){last=t;return}const ms=t-last;last=t;G.pace(ms);step(clamp(ms/1000,.001,.05))}
 raf=requestAnimationFrame(frame);
 let d=null;const at=e=>{const b=canvas.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top,b.width]};
 canvas.addEventListener('pointerdown',e=>{try{canvas.setPointerCapture(e.pointerId)}catch{}d={x:e.clientX,y:e.clientY,moved:false,...now().grab?.()};if(game==='garden3d'||game==='nback3d'){now().tap();d=null}});
 canvas.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y,g=now();if(Math.hypot(dx,dy)>8)d.moved=true;if(!d.moved)return;if(g.swipe){if(!d.done&&Math.abs(dx)>28){d.done=true;g.swipe(dx>0?1:-1)}}else g.drag?.(dx,dy,d)});
 canvas.addEventListener('pointerup',e=>{const g=now(),[x,y,w]=at(e);if(d&&!d.moved){if(g.tapSide)g.tapSide(x/w);else g.tap?.(x,y)}else if(d&&d.moved&&!g.drag&&!g.swipe&&!g.tap&&g.act){const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>28)cb.onSwipe?.(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'))}g.release?.();d=null});
 canvas.addEventListener('pointercancel',()=>{now().release?.();d=null});
 return {ok:true,step,games,get game(){return game},
  setGame(id){game=id;sparks=[];now().idle()},
  start(seed,quiet,level=1){calm=!!quiet;from=clamp(level|0,1,20);log=[];rng=seed?mulberry(hash(String(seed))):Math.random;sparks=[];now().start()},
  act(a){now().act?.(a)},turn(a,b){now().turn?.(a,b)},lane(l){now().lane?.(l)},move(n){now().move?.(n)},tilt(a,b){now().tilt?.(a,b)}};
};
})();
