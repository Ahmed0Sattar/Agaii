// Checks the arena coach: text in three languages, the right finding for a kind of mistake, starting levels and the daily plan.   node tests/arena.mjs
import fs from 'node:fs';
globalThis.window={};new Function(fs.readFileSync(new URL('../arena-coach.js',import.meta.url),'utf8'))();
const C=window.ArenaCoach;let bad=0;const eq=(n,a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b)){bad++;console.log('PROBLEM',n,a,'wanted',b)}};
for(const [k,v] of Object.entries(C.T))for(const s of v)if(s.split('|').length!==3||s.split('|').some(x=>!x.trim())){bad++;console.log('PROBLEM text',k)}
const L=(...x)=>x.flatMap(([n,ok,tag,t=1,late])=>Array.from({length:n},()=>({ok,tag,t,late})));
eq('flankers',C.finding('birds3d',{log:L([10,true,'same',.8],[7,true,'clash',1.3],[5,false,'clash',1])}),'clash');
eq('gold bird',C.finding('birds3d',{log:L([10,true,'same',.8],[7,true,'clash',.8],[4,false,'anti',1])}),'anti');
eq('switch',C.finding('sort3d',{log:L([16,true,'stay',.8],[5,true,'shift',1.4],[2,false,'shift',1])}),'shift');
eq('late',C.finding('sort3d',{log:L([10,true,'stay',.8],[6,false,'stay',3,true])}),'late');
eq('order',C.finding('matrix3d',{log:L([5,true,'fwd'],[2,false,'order'],[1,false,'place'])}),'order');
eq('false alarms',C.finding('nback3d',{log:L([9,true,'hit'],[5,false,'fa'],[1,false,'hit'])}),'fa');
eq('stop',C.finding('garden3d',{log:L([28,true,'go'],[7,false,'stop'],[5,true,'stop'])}),'stop');
eq('short',C.finding('sort3d',{log:L([2,true,'stay'])}),'few');
eq('clean',C.finding('garden3d',{log:L([39,true,'go'],[1,false,'go'])}),'clean');
eq('no comparison in calm mode',C.compare('birds3d',{calm:true,log:L([9,true,'same'],[9,true,'clash'])}),null);
for(const id of Object.values(C.SKILL).flat())for(let l=1;l<14;l++){const n=C.nextLevel(id,{level:l,top:l});if(!(n>=1&&n<=l)){bad++;console.log('PROBLEM level',id,l,n)}}
for(let day=0;day<30;day++){const p=C.plan({},day);if(p.length!==3||new Set(p).size!==3){bad++;console.log('PROBLEM plan',day,p)}}
eq('longest ago',C.plan({matrix3d:[[9,2]],nback3d:[[5,1]]},1)[0],'nback3d');
console.log(bad?bad+' problems':'The arena coach is right.');process.exit(bad?1:0);
