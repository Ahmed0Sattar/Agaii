// Plays the walker without a screen: weight, planted feet, legs that reach, walls, stairs, the hanging lantern.   node tests/lantern-walk.mjs
import fs from 'node:fs';
globalThis.window={};for(const f of ['lantern-world.js','lantern-walker.js'])new Function(fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'))();
const W=window.LanternWorld,K=window.LanternWalker;W.alley({add:m=>m});let bad=0;const ok=(n,v,...x)=>{if(!v){bad++;console.log('PROBLEM',n,...x)}};
const make=(x=0,z=4,h=0)=>K.body({ground:W.ground,hold:W.hold,at:[W.mid(z)+x,z],heading:h}),DT=1/60,leg=K.SIZE.thigh+K.SIZE.shin;
function play(b,want,sec,name,watch){const s=b.s;let was=s.feet.map(f=>({p:f.p.slice(),swing:f.swing})),slip=0,over=0,most=0,cord=0,wall=0,both=0;
 for(let k=0;k<sec*60;k++){const w=typeof want==='function'?want(s,k*DT):want;b.tick(w,DT);most=Math.max(most,s.speed);
  s.feet.forEach((f,i)=>{if(!f.swing&&!was[i].swing)slip=Math.max(slip,Math.hypot(f.p[0]-was[i].p[0],f.p[1]-was[i].p[1],f.p[2]-was[i].p[2]));if(!f.swing){const r=K.right(s.heading),h=[s.x+r[0]*(i?1:-1)*K.SIZE.hipWide,s.hipY.x-.02,s.z+r[2]*(i?1:-1)*K.SIZE.hipWide],q=Math.hypot(h[0]-f.p[0],h[1]-f.p[1]-K.SIZE.ankle,h[2]-f.p[2]);over=Math.max(over,q-leg)}});
  if(s.feet[0].swing&&s.feet[1].swing)both++;was=s.feet.map(f=>({p:f.p.slice(),swing:f.swing}));cord=Math.max(cord,Math.abs(Math.hypot(...s.bob.map((x,j)=>x-s.hand[j]))-K.SIZE.cord));const c=W.hold({x:s.x,z:s.z});wall=Math.max(wall,Math.hypot(c.x-s.x,c.z-s.z));
  if([s.x,s.z,s.hipY.x,...s.bob,...s.feet.flatMap(f=>f.p)].some(x=>!Number.isFinite(x))){ok(name+': a number broke',false);return s}watch?.(s,k*DT)}
 ok(name+': planted feet do not slide',slip<1e-9,slip);ok(name+': legs are long enough (a raised heel gives up to 14 cm)',over<.14,over.toFixed(3));ok(name+': never both feet in the air',both===0,both);ok(name+': the cord keeps its length',cord<1e-6,cord);ok(name+': stays out of walls',wall<.02,wall);return Object.assign(s,{most})}
let b=make(),t90=0,s=play(b,[0,-.58],4,'walk',(s,t)=>{if(!t90&&s.speed>1.1)t90=t});ok('walking pace',Math.abs(s.speed-K.PACE.walk)<.12,s.speed);ok('a body needs time to start',t90>.2&&t90<.9,t90);ok('steps per second',s.steps/4>1.3&&s.steps/4<2.3,s.steps/4);
const z0=s.z;let t0=0;play(b,[0,0],3,'stop',(s,t)=>{if(!t0&&s.speed<.05)t0=t});ok('and time to stop',t0>.15&&t0<1&&z0-b.s.z>.1,t0,z0-b.s.z);ok('stands with both feet down',b.s.feet.every(f=>!f.swing));const n=b.s.steps;play(b,[0,0],5,'stand');ok('standing still takes no steps',b.s.steps===n);
ok('the lantern comes to rest',Math.hypot(...b.s.bobV)<.05,Math.hypot(...b.s.bobV));
s=play(make(),[0,-1],3,'hurry');ok('hurrying is faster',s.most>2.1,s.most);
b=make();play(b,[0,-.58],2,'before turning');let sw=0;play(b,[0,.58],2.5,'turn round',s=>{const d=s.bob.map((x,j)=>x-s.hand[j]);sw=Math.max(sw,Math.hypot(d[0],d[2]))});ok('faces the other way',Math.abs(K.turn(b.s.heading-Math.PI))<.15,b.s.heading);ok('the turn swings the lantern, but not wildly',sw>.02&&sw<.2,sw);
for(const d of [[1,0],[-1,0],[.7,-.7],[-.7,.7]])play(make(),d.map(x=>x*.9),6,'into the wall '+d);
b=make(0,-17.5);play(b,(s)=>{const a=W.mid(s.z-1);return [Math.max(-.4,Math.min(.4,a-s.x)),-.55]},14,'stairs');ok('reaches the top',b.s.z<-26&&b.s.feet.every(f=>f.p[1]>2.2),b.s.z,b.s.feet[0].p[1]);play(b,(s)=>[Math.max(-.4,Math.min(.4,W.mid(s.z+1)-s.x)),.55],14,'down the stairs');ok('comes down again',b.s.hipY.x<1,b.s.hipY.x);
let r=5;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;b=make();let w=[0,0],nx=0;play(b,(s,t)=>{if(t>nx){nx=t+.1+rnd()*1.2;const a=rnd()*6.3,m=rnd()<.25?0:rnd();w=[Math.cos(a)*m,Math.sin(a)*m]}return w},120,'two minutes of wild input');
// A slow phone must give nearly the same walk
const slow=make(),fast=make();for(let k=0;k<4*20;k++)slow.tick([0,-.58],.05);for(let k=0;k<4*120;k++)fast.tick([0,-.58],1/120);ok('same walk at 20 and 120 frames',Math.abs(slow.s.z-fast.s.z)<.25,slow.s.z-fast.s.z);
console.log(bad?bad+' problems':'The walker is right: weight, feet, walls, stairs and lantern.');process.exit(bad?1:0);
