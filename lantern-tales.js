/* Night of Lanterns: the rules of places 2 to 6. Like lantern-night.js there is no drawing and no sound here, so a robot can play every place in a test.
   tale() is the shared part: breath, flame, lamps, fog, wind, people, one line of speech at a time, and a question with answers.
   A wrong answer costs nothing: it gets a kind reason, and the question stays. */
(()=>{
'use strict';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
const COMMON=window.LanternNight.LINES;
/* spec: {W, loop, lines, asks, lamps:[{id,at,reach,tune,need(s),wait:'line',by:'self'}], people:[…], banks:[{z,size}], flame, script(api,p,dt), limit(s), goal(s), ends(s)} */
function tale(spec){
 const {W,loop,asks={},banks=[]}=spec,RULES=loop.RULES,LINES={...COMMON,...spec.lines},mid=W.mid;
 const LAMPS=spec.lamps.map(l=>({reach:1.8,...l,lit:false,power:0,flare:0,age:0,charge:0})),people=(spec.people||[]).map(p=>({heading:0,scale:1,want:[0,0],face:p.heading||0,hide:false,...p})),person=id=>people.find(p=>p.id===id);
 const s={time:0,flame:spec.flame??.4,rules:{...loop.start(0),flame:spec.flame??.4,fog:banks.length?banks[0].size:0},breath:{phase:'ready',t:0},lamps:LAMPS,bank:{z:banks[0]?.z??999,y:banks[0]?.y??1,size:0,r:0,i:0},gust:0,wind:0,calmWind:0,windows:[1,0,0,0,0,0,0,0,0],door:0,raise:0,near:null,done:false,ended:false,said:new Set(),line:null,lineT:0,lineAge:0,queue:[],wait:0,events:[],ask:null,answers:{},x:0,z:0,dawn:0,...spec.state};
 const tell=(type,data)=>s.events.push({type,...data}),say=(k,again)=>{if(!k||s.said.has(k)&&!again)return;s.said.add(k);if(!s.queue.includes(k))s.queue.push(k)};
 const speak=()=>{if(!s.queue.length||s.line&&s.lineAge<2.6)return;const k=s.line=s.queue.shift();if(!LINES[k])throw Error('no line '+k);s.lineAge=0;s.lineT=Math.max(3.4,LINES[k].split('|')[2].length*.085);tell('say',{k})};
 const lamp=id=>LAMPS.find(l=>l.id===id),light=id=>{const l=lamp(id);if(!l.lit){l.lit=true;l.charge=0;tell('lit',{id,at:l.at})}};
 const ask=id=>{if(s.ask||id in s.answers)return;s.ask={id,tried:[]};tell('ask',{id})};
 function answer(i){if(!s.ask)return false;const {id}=s.ask,A=asks[id],right=A.right==null||A.right===i;if(right){s.answers[id]=i;s.ask=null;say(Array.isArray(A.yes)?A.yes[i]:A.yes,true);tell('right',{id,i})}else{if(!s.ask.tried.includes(i))s.ask.tried.push(i);say(Array.isArray(A.no)?A.no[i]:A.no,true);tell('other',{id,i})}return right}
 const gust=()=>{if(!(s.gust>0)){s.gust=.001;tell('gust')}};
 const foggy=()=>!!banks.length&&s.bank.i<banks.length;
 const limit=()=>Math.max(foggy()&&s.rules.fog>RULES.clear?s.bank.z+s.bank.r*(.15+.75*Math.min(1,s.rules.fog)):-999,spec.limit?.(s)??-999);
 const go=(p,x,z,pace=.5)=>{const dx=x-p.x,dz=z-p.z,l=Math.hypot(dx,dz);if(l<.2){p.want=[0,0];return true}p.want=[dx/l*pace,dz/l*pace];p.face=null;return false},stand=(p,face)=>{p.want=[0,0];p.face=face},toward=(p,x,z)=>Math.atan2(x-p.x,-(z-p.z));
 const api={s,say,lamp,light,ask,gust,tell,go,stand,toward,person,people};
 function step(p,dt){
  s.time+=dt;s.x=p.x;s.z=p.z;s.events.length=0;s.lineAge+=dt;if(s.lineT>0&&(s.lineT-=dt)<=0)s.line=null;
  const b=s.breath;b.t+=dt;if(b.phase==='ready'&&p.holding){b.phase='out';b.t=0;tell('out')}else if(b.phase==='out'&&(!p.holding||b.t>6)){b.need=clamp(b.t*.45,.7,2.6);b.phase='in';b.t=0;tell('in')}else if(b.phase==='in'&&b.t>b.need){b.phase='ready';b.t=0}
  const exhale=b.phase==='out'&&b.t>.12,still=p.speed<.12;
  let near=false,away=false;const on=foggy(),was=s.rules.fog;
  if(on){const gap=Math.hypot(p.z-s.bank.z,(p.x-mid(s.bank.z))*.5);near=gap<s.bank.r+1.5;away=!near&&gap<s.bank.r+5&&p.z>(s.lastZ??p.z)+1e-4}s.lastZ=p.z;
  s.rules=loop.step(s.rules,{speed:p.speed,exhale,near:near&&p.speed<.4,away},dt);
  if(on){const B=banks[s.bank.i];if(near&&!B.seen){B.seen=true;say(B.say)}if(B.seen&&away&&s.rules.fog>1.1)say('flee');if(s.rules.fog<=RULES.clear){say(B.clear);tell('clear');s.bank.i++;s.bank.size=0;if(foggy()){s.bank.z=banks[s.bank.i].z;s.bank.y=banks[s.bank.i].y??1;s.rules.fog=banks[s.bank.i].size}else s.rules.fog=0}
   if(foggy()){const to=Math.max(0,Math.min(1.3,s.rules.fog)-.03);s.bank.size+=(to-s.bank.size)*(1-Math.exp(-dt*2.5));s.bank.r=1.5+1.25*Math.sqrt(Math.max(0,to))}}else s.bank.size=0;
  if(s.gust>0){s.gust+=dt;const g=s.gust;s.wind=Math.max(s.calmWind,g<1.6?g/1.6:Math.max(0,1-(g-1.6)/2.6));if(g<1.9)s.rules.flame=Math.min(s.rules.flame,mix(s.rules.flame,RULES.floor,1-Math.exp(-dt*3.2)));if(g>4.3)s.gust=0}else s.wind+=(s.calmWind-s.wind)*(1-Math.exp(-dt));
  s.flame=s.rules.flame;
  let at=null;for(const l of LAMPS)if(!l.lit&&l.by!=='self'&&Math.hypot(p.x-l.at[0],p.z-l.at[2])<l.reach)at=l;
  if(at&&at.need&&!at.need(s)){say(at.wait);at=null}s.near=at?.id||null;if(at)say(at.say);
  const ready=at&&still&&loop.canLight(s.rules)&&!(s.gust>0);
  for(const l of LAMPS){if(l===at&&ready){if(!l.charge)tell('spark',{id:l.id});l.charge+=dt/(exhale?1.5:2.2);if(l.charge>=1){light(l.id);say(l.then)}}else if(!l.lit)l.charge=Math.max(0,l.charge-dt*1.5);if(l.lit){l.age+=dt;l.power=Math.min(1,l.age/2.2);l.flare=Math.exp(-l.age*1.6)*.7*Math.min(1,l.age*6)}}
  s.raise+=((at?1:0)-s.raise)*(1-Math.exp(-dt*3));
  s.wait=at&&!ready&&!(s.gust>0)&&!s.ask?s.wait+dt:0;if(s.wait>(s.said.has('breathe')?7:2.5)&&!loop.canLight(s.rules)&&!s.queue.length){say(s.said.has('breathe')&&p.speed>.12?'still':'breathe',true);s.wait=0}
  const c={x:p.x,z:p.z,still,speed:p.speed,dist:q=>Math.hypot(q.x-p.x,q.z-p.z)};spec.script(api,c,dt);
  const last=LAMPS.at(-1);if(last.lit&&!s.doneAt)s.doneAt=s.time;if(s.doneAt&&!s.ended&&s.time-s.doneAt>(spec.after??5.5)&&!s.queue.length){s.ended=s.done=true;say('over');tell('end')}
  speak();return s;
 }
 function hold(p,r=.3){let q=W.hold(p,r);if(r<.2)return q;for(const o of people)if(!o.hide&&!o.soft){const dx=q.x-o.x,dz=q.z-o.z,d=Math.hypot(dx,dz);if(d<.5&&d>1e-4)q={x:o.x+dx/d*.5,z:o.z+dz/d*.5}}q=W.hold(q,r);return {x:q.x,z:Math.max(q.z,limit())}}
 function guide(b,pace=.55){if(s.ask)return [0,0];const g=spec.goal?.(s)||(()=>{const l=LAMPS.find(l=>!l.lit&&l.by!=='self');return l&&{x:l.at[0],z:l.at[2],r:l.reach*.8}})();if(!g)return [0,0];const ex=g.x-b.x,ez=g.z-b.z,d=Math.hypot(ex,ez);if(d<g.r)return [0,0];if(Math.abs(ez)<1.1)return [ex/d*pace,ez/d*pace];const z=b.z+(ez>0?1:-1)*1.1,a=W.hold({x:mid(z),z}),dx=a.x-b.x,dz=a.z-b.z||-.01,q=Math.hypot(dx,dz)||1;return [dx/q*pace,dz/q*pace]}
 return {s,step,limit,people,lamp,say,hold,guide,answer,asks,lines:LINES};
}
const ease=(s,k,v,dt,r=.8)=>s.windows[k]+=(v-s.windows[k])*(1-Math.exp(-dt*r));
window.LanternTale={tale,ease};
})();
