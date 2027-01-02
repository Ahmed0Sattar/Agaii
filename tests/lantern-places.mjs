// A robot plays places 2 to 6 in several ways, checks the walls, the texts and the safety rules.   node tests/lantern-places.mjs
import fs from 'node:fs';
globalThis.window={};for(const f of ['lantern-levels.js','lantern-loop.js','lantern-world.js','lantern-walker.js','lantern-night.js','lantern-tales.js','lantern-places.js','lantern-stories.js'])new Function(fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'))();
const K=window.LanternWalker,L=window.LanternLoop,S=window.LanternStories,PL=window.LanternPlaces.list;let bad=0;const ok=(n,v,...x)=>{if(!v&&bad<30){bad++;console.log('PROBLEM',n,...x)}};
const text=(n,v)=>{const p=String(v).split('|');ok('text '+n,p.length===3&&p.every(x=>x.trim())&&!/[ێۆڕڵەڤگچپ]/.test(p[1])&&!/[يكى]/.test(p[0])&&!/[\u0600-\u06ff]/.test(p[2])&&!/بکەوە(?!ر)|بدەوە/.test(p[0]),v)};
ok('same order as the levels',PL.map(p=>p.id).join()===window.LanternLevels.map(l=>l.id).join());for(const [id,w] of Object.entries(S.WORDS))for(const k in w)text(id+' '+k,w[k]);
function play(W,name,style,most=600){
 const n=S.make[W.id]({loop:L}),s=n.s,me=K.body({ground:W.ground,hold:n.hold,at:W.start}),b=me.s,log=[],T=1/30;let t=0,said=-9,low=1,jump=0,px=b.x,pz=b.z;
 const crowd=n.people.map(p=>{const k=p.scale;return {p,k,f:K.body({ground:(x,z)=>W.ground(x*k,z*k)/k,hold:(q,r)=>{const h=W.people({x:q.x*k,z:q.z*k},(r??.3)*k);return {x:h.x/k,z:h.z/k}},at:[p.x/k,p.z/k],heading:p.heading,carry:!!p.carry})}});
 while(!s.ended&&t<most){const a=style(s,b,n,t);for(let j=0;j<2;j++)me.tick(a.want,T/2);jump=Math.max(jump,Math.hypot(b.x-px,b.z-pz));px=b.x;pz=b.z;n.step({x:b.x,z:b.z,speed:Math.min(1,b.speed/K.PACE.hurry),holding:!!a.hold},T);
  for(const c of crowd)if(!c.p.hide){if(c.was!==true){c.f.place(c.p.x/c.k,c.p.z/c.k,c.p.heading);c.was=true}c.f.s.face=c.p.face;c.f.tick(c.p.want,T);c.p.x=c.f.s.x*c.k;c.p.z=c.f.s.z*c.k}
  for(const e of s.events){log.push([+t.toFixed(1),e.type,e.id||e.k||e.kind||'']);if(e.type==='say'){ok(W.id+' '+name+' line long enough',t-said>=2.5,e.k);said=t}}low=Math.min(low,s.flame);
  const v=[s.flame,s.rules.fog,b.x,b.z,b.hipY.x,...n.people.flatMap(p=>[p.x,p.z])];if(!v.every(Number.isFinite)){ok(W.id+' '+name+' numbers',false);return {t,log,s}}t+=T}
 const X=W.id+' '+name;ok(X+': reaches the end',s.ended,'t',t.toFixed(0),'x',b.x.toFixed(1),'z',b.z.toFixed(1),'ask',s.ask?.id,'flame',s.flame.toFixed(2),'fog',s.rules.fog.toFixed(2),'near',s.near,JSON.stringify(log.slice(-4)));ok(X+': every lamp',s.lamps.every(l=>l.lit));ok(X+': flame stays',low>=L.RULES.floor-1e-9);ok(X+': nobody is thrown through a wall',jump<.35,jump);
 return {t,log,s,n,b};
}
const say=(s,n,i,slow,t)=>{if(s.ask&&(s.askAt??=t,t-s.askAt>(slow||2))){n.answer(i(s));delete s.askAt}if(!s.ask)delete s.askAt},right=n=>s=>n.asks[s.ask.id].right??0;
const out=[];
for(const W of PL.slice(1)){
 for(const k of Object.values(S.make[W.id]({loop:L}).lines))text(W.id,k);const A=S.make[W.id]({loop:L}).asks;for(const [id,a] of Object.entries(A)){text(id,a.q);a.o.forEach(o=>text(id,o));const lines=S.make[W.id]({loop:L}).lines;for(const r of [a.yes,a.no].flat())if(r)ok('line '+r,lines[r])
  a.o.forEach((_,i)=>{if(a.right!=null&&i!==a.right)ok(id+': a kind reason for every other answer',Array.isArray(a.no)?a.no[i]:a.no)})}
 const calm=play(W,'breathing',(s,b,n,t)=>{say(s,n,right(n),2,t);return {want:n.guide(b,.55),hold:s.near||s.rules.fog>.05}});
 const quiet=play(W,'never presses the button',(s,b,n,t)=>{say(s,n,right(n),2,t);return {want:n.guide(b,.55),hold:false}});
 const other=play(W,'tries every answer, hurries',(s,b,n,t)=>{say(s,n,s=>{const a=n.asks[s.ask.id];return s.ask.tried.length<a.o.length-1&&a.right!=null?[...a.o.keys()].find(i=>i!==a.right&&!s.ask.tried.includes(i)):a.right??a.o.length-1},1,t);return {want:n.guide(b,1),hold:s.near&&t%9<7}});
 const wander=play(W,'wanders',(s,b,n,t)=>{say(s,n,right(n),5,t);return {want:t%14<4?[Math.sin(t*3)*.9,Math.cos(t*2)*.9]:n.guide(b,.6),hold:t%5<2.5}},900);
 const line=r=>r.log.filter(e=>e[1]==='lit').map(e=>e[2]);ok(W.id+': answers other than the right one cost nothing',other.s?.ended);out.push(`${W.id} ${[calm,quiet,other,wander].map(r=>Math.round(r.t)).join('/')} s`);if(process.argv[2]===W.id)console.log(calm.log.filter(e=>!/^(out|in|sound|spark)$/.test(e[1])).map(e=>e.join(' ')).join('\n'),line(calm));
 // walls: a body pushed anywhere, in any direction, stays inside
 const n=S.make[W.id]({loop:L});let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;const q=K.body({ground:W.ground,hold:W.hold,at:W.start});let w=[0,0],nx=0,out2=0;for(let k=0;k<60*90;k++){if(k>nx){nx=k+10+rnd()*80;const a=rnd()*6.3;w=[Math.cos(a),Math.sin(a)-.35]}q.tick(w,1/60);const h=W.hold({x:q.s.x,z:q.s.z});out2=Math.max(out2,Math.hypot(h.x-q.s.x,h.z-q.s.z))}ok(W.id+': stays out of walls',out2<.12,out2);ok(W.id+': feet reach',Number.isFinite(q.s.hipY.x));
}
console.log(bad?bad+' problems':'All five places can be finished: '+out.join(', ')+'.');process.exit(bad?1:0);
