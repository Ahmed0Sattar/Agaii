// Every crystal and exit must be reachable without touching a hole or a wall.
import fs from 'node:fs';
globalThis.self=globalThis;(0,eval)(fs.readFileSync(new URL('../arena-levels.js',import.meta.url),'utf8'));
const S=.1,N=94,at=k=>-4.65+k*S;let bad=0;
ARENA_LEVELS.forEach((L,n)=>{
 const free=(x,z)=>Math.abs(x)<=4.36&&Math.abs(z)<=4.36&&L.walls.every(([a,b,w,d])=>Math.hypot(Math.max(0,Math.abs(x-a)-w/2),Math.max(0,Math.abs(z-b)-d/2))>.36)&&L.holes.every(([a,b])=>Math.hypot(x-a,z-b)>.56);
 const id=(x,z)=>[Math.round((x+4.65)/S),Math.round((z+4.65)/S)],seen=new Set(),q=[id(...L.start)];seen.add(q[0].join());
 if(!free(...L.start)){bad++;console.log('level',n+1,'start blocked')}
 while(q.length){const [i,j]=q.pop();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=[i+a,j+b];if(k.some(v=>v<0||v>=N)||seen.has(k.join())||!free(at(k[0]),at(k[1])))continue;seen.add(k.join());q.push(k)}}
 const reach=([x,z],r)=>[...seen].some(s=>{const [a,b]=s.split(',').map(Number);return Math.hypot(at(a)-x,at(b)-z)<r});
 L.crystals.forEach((c,k)=>{if(!reach(c,.5)){bad++;console.log('level',n+1,'crystal',k+1,'unreachable',c)}});
 if(!reach(L.goal,.45)){bad++;console.log('level',n+1,'exit unreachable')}
});
if(bad)process.exit(1);console.log('All',ARENA_LEVELS.length,'labyrinths can be finished.');
