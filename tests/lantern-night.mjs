// A robot plays the whole alley in several ways, and every way must reach the end.   node tests/lantern-night.mjs
import fs from 'node:fs';
globalThis.window={};for(const f of ['lantern-loop.js','lantern-world.js','lantern-walker.js','lantern-night.js'])new Function(fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'))();
const W=window.LanternWorld,K=window.LanternWalker,L=window.LanternLoop,Q=window.LanternNight;W.alley({add:m=>m});let bad=0;const ok=(n,v,...x)=>{if(!v){bad++;console.log('PROBLEM',n,...x)}};
for(const [k,v] of Object.entries(Q.LINES)){const p=v.split('|');ok('line '+k,p.length===3&&p.every(x=>x.trim())&&!/[ێۆڕڵەڤ]/.test(p[1])&&!/بکەوە(?!ر)|بدەوە/.test(p[0]))}
function play(name,style,most=420){
 const n=Q.night({W,loop:L}),s=n.s,me=K.body({ground:W.ground,hold:n.hold,at:[W.mid(4.2),4.2]}),b=me.s,log=[],low={flame:1},T=1/30;let t=0,mother=n.people[0];
 const crowd=n.people.map(p=>{const k=p.scale,f=K.body({ground:(x,z)=>W.ground(x*k,z*k)/k,hold:(q,r)=>{const h=W.people({x:q.x*k,z:q.z*k},(r??.3)*k);return {x:h.x/k,z:h.z/k}},at:[p.x/k,p.z/k],heading:p.heading,carry:false});return {p,f,k}});
 while(!s.ended&&t<most){const a=style(s,b,n,t);for(let j=0;j<2;j++)me.tick(a.want,T/2);n.step({x:b.x,z:b.z,speed:Math.min(1,b.speed/K.PACE.hurry),holding:!!a.hold},T);
  for(const c of crowd)if(!c.p.hide){c.f.s.face=c.p.face;c.f.tick(c.p.want,T);c.p.x=c.f.s.x*c.k;c.p.z=c.f.s.z*c.k}
  s.events.forEach(e=>log.push([+t.toFixed(1),e.type,e.id||e.k||'']));low.flame=Math.min(low.flame,s.flame);ok(name+': nothing breaks',[s.flame,s.rules.fog,b.x,b.z,...n.people.flatMap(p=>[p.x,p.z])].every(Number.isFinite));if(s.events.some(e=>e.type==='say')){ok(name+': a line stays long enough to read',t-(low.say??-9)>=2.5,t-low.say);low.say=t}if(bad>5)return;t+=T}
 ok(name+': reaches the end',s.ended,'time',t.toFixed(0),'z',b.z.toFixed(1),'fog',s.rules.fog.toFixed(2),JSON.stringify(log.slice(-4)));ok(name+': flame never out',low.flame>=L.RULES.floor);ok(name+': four lamps',n.s.lamps.every(l=>l.lit));ok(name+': mother and child are home',n.people[0].gone&&n.people[1].gone,mother.leg,mother.x,mother.z);ok(name+': the gust came once',log.filter(e=>e[1]==='gust').length===1);
 return {t,log,s};
}
const goal=(s,b,n,pace)=>n.guide(b,pace);
const calm=play('breathing player',(s,b,n)=>({want:goal(s,b,n,.55),hold:s.near||s.seenFog&&s.rules.fog>.05}));
const quiet=play('player who never presses the button',(s,b,n)=>({want:goal(s,b,n,.55),hold:false}));
const hasty=play('hasty player',(s,b,n,t)=>({want:goal(s,b,n,1),hold:s.near&&t%9<7}));
const wander=play('wandering player',(s,b,n,t)=>({want:t%14<4?[Math.sin(t*3)*.9,Math.cos(t*2)*.9]:goal(s,b,n,.6),hold:t%5<2.5}),600);
ok('the order of the night',calm.log.filter(e=>e[1]==='lit').map(e=>e[2]).join()==='first,arch,stairs,great');ok('breathing is quicker than waiting',calm.t<quiet.t,calm.t,quiet.t);
// Running from the fog makes it grow, staying makes it thin
{const n=Q.night({W,loop:L});for(let k=0;k<60;k++)n.step({x:0,z:-12+.0*k,speed:0,holding:false},.05);const a=n.s.rules.fog;let z=-10.5;for(let k=0;k<60;k++)n.step({x:0,z:z+=.08,speed:1,holding:false},.05);ok('staying thins it',a<1,a);ok('running grows it',n.s.rules.fog>a,a,n.s.rules.fog)}
// The breath never asks for more than six seconds
{const n=Q.night({W,loop:L});let out=0,most=0;for(let k=0;k<600;k++){n.step({x:0,z:4,speed:0,holding:true},.05);if(n.s.breath.phase==='out'){out+=.05;most=Math.max(most,out)}else out=0}ok('six seconds at most, then air',most<6.3&&most>5,most)}
console.log(bad?bad+' problems':`The alley can be finished four ways: ${[calm,quiet,hasty,wander].map(x=>Math.round(x.t)+' s').join(', ')}.`);process.exit(bad?1:0);
