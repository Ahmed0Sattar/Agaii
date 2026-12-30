// Checks the review box: when a saved list comes back, and that broken data does no harm.   node tests/recall.mjs
import fs from 'node:fs';
const src=fs.readFileSync(new URL('../recall-box.js',import.meta.url),'utf8');let bad=0;const eq=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b)){bad++;console.log('PROBLEM',n,a,'wanted',b)}};
const start=Date.UTC(2027,0,10,12);let shift=0;const Real=Date;globalThis.Date=class extends Real{constructor(...a){a.length?super(...a):super(start+shift*864e5)}static now(){return start+shift*864e5}};
const load=m=>{globalThis.localStorage={getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)};globalThis.window={};new Function(src)();return window.RecallBox};
let m=new Map(),B=load(m);const id=B.add('story',[1,2,3]);eq('saved',!!id,true);eq('not due at once',B.due().length,0);
const gaps=[];for(let k=0;k<6;k++){shift+=B.get(id).due-B.today();eq('due '+k,B.due().length,1);gaps.push(B.grade(id,1).days)}eq('gaps grow',gaps,[3,7,21,60,60,60]);
eq('early practice does not stretch it',[B.grade(id,1).days,B.get(id).step],[60,4]);
shift+=60;eq('a weak review starts again',B.grade(id,.4).days,1);shift+=1;B.grade(id,.9);shift+=3;eq('a middling one stays',B.grade(id,.7).days,3);
eq('late review',(shift+=30,B.due().length),1);B.remove(id);eq('deleted without a trace',m.size,0);
for(let k=0;k<30;k++)B.add('pegs',[k]);eq('thirty lists at most',[B.add('pegs',[1]),B.all().length,new Set(B.all().map(x=>x.id)).size],[0,30,30]);
m=new Map([['agaii.palace.v1',JSON.stringify({run:[{s:0,w:4},{s:1,o:'a'}],day:20000,right:2})]]);B=load(m);eq('the old palace moves over',[B.all().length,B.all()[0].kind,B.all()[0].data.length,m.has('agaii.palace.v1')],[1,'palace',2,false]);
for(const x of ['{','null','[]','{"sets":5}','{"sets":[{"id":1,"kind":"x","data":[1],"step":0,"due":1},{"id":2,"kind":"story","data":[],"step":0,"due":1},null]}']){B=load(new Map([['agaii.review.v1',x]]));eq('broken '+x,B.all(),[])}
globalThis.localStorage={getItem(){throw 1},setItem(){throw 1},removeItem(){throw 1}};globalThis.window={};new Function(src)();eq('blocked storage',[window.RecallBox.all(),window.RecallBox.add('story',[1])],[[],0]);
console.log(bad?bad+' problems':'The review box is right.');process.exit(bad?1:0);
