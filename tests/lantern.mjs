// Checks the rules and levels of Night of Lanterns.   node tests/lantern.mjs
import fs from 'node:fs';
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');let bad=0;const ok=(n,v)=>{if(!v){bad++;console.log('PROBLEM',n)}};
const mem=new Map();globalThis.localStorage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)};globalThis.window={};
for(const f of ['lantern-levels.js','lantern-loop.js'])new Function(read(f))();
const L=window.LanternLevels,G=window.LanternLoop;ok('six levels',L.length===6);ok('six different skills',new Set(L.map(x=>x.skill)).size===6);
for(const x of L){for(const k of ['name','goal','lesson']){const p=x[k].split('|');ok(x.id+' '+k,p.length===3&&p.every(y=>y.trim())&&!/[ێۆڕڵەڤ]/.test(p[1]))}
 ok(x.id+' beats',x.beats.map(b=>b.split(':')[0]).join()==='arrive,learn,use,twist,light,rest');
 ok(x.id+' look',/^#[0-9a-f]{6}$/.test(x.look.key)&&/^#[0-9a-f]{6}$/.test(x.look.air)&&x.look.rain>=0&&x.look.rain<=1&&x.look.fov>=35&&x.look.fov<=55)}
const run=(s,i,sec)=>{for(let k=0;k<sec*20;k++)s=G.step(s,i,.05);return s};
let s=G.start();ok('running never puts the flame out',run(s,{speed:1},600).flame===G.RULES.floor);
ok('breathing out brings it back within 8 seconds',G.canLight(run({...s,flame:G.RULES.floor},{exhale:true},8)));
ok('standing still also recovers, more slowly',G.canLight(run({...s,flame:G.RULES.floor},{},25)));
const stay=run(s,{near:true,speed:.3},15),flee=run(s,{away:true,speed:1},15);ok('staying clears the fog',G.clear(stay));ok('running from it makes it grow',flee.fog>1&&flee.fog<=G.RULES.most);
ok('the worst fog can still be cleared',G.clear(run({...flee,fog:G.RULES.most},{near:true},25)));
ok('a lamp waits for a calm flame',G.next({...s,beat:4,flame:.3},L).beat===4);
s=G.start();let n=0;while(!s.done&&n++<100)s=G.next(run(s,{exhale:true},6),L);ok('the whole night can be finished with six lamps',s.done&&s.lamps===6&&n===36);
ok('nothing saved by itself',mem.size===0);G.save(3);ok('saved level',G.load()===3);mem.set('agaii.lantern.v1','{"v":1,"level":9}');ok('broken save',G.load()===null);G.forget();ok('forgotten',mem.size===0);
console.log(bad?bad+' problems':'Night of Lanterns: rules and six levels are right.');process.exit(bad?1:0);
