// One review box for the memory games. A set is saved only when the player presses "Save".
// Each set comes back after 1, 3, 7, 21 and 60 days; a weak review brings it back sooner.
(()=>{
'use strict';
const KEY='agaii.review.v1',OLD='agaii.palace.v1',WAIT=[1,3,7,21,60],MAX=30,KINDS=['palace','story','pegs','faces'];
const today=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5};
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}};
const good=s=>s&&Number.isInteger(s.id)&&KINDS.includes(s.kind)&&Array.isArray(s.data)&&s.data.length>0&&s.data.length<=100&&Number.isInteger(s.step)&&s.step>=0&&s.step<=WAIT.length&&Number.isInteger(s.due);
function all(){const a=read(KEY);return Array.isArray(a?.sets)?a.sets.filter(good).slice(0,MAX):[]}
function write(sets){try{if(sets.length)localStorage.setItem(KEY,JSON.stringify({v:1,sets}));else localStorage.removeItem(KEY);return true}catch{return false}}
// The palace used to keep one list of its own
(()=>{const o=read(OLD);if(!o||!Array.isArray(o.run)||!o.run.length)return;const s=all();if(write([...s,{id:Date.now(),kind:'palace',data:o.run.slice(0,100),step:0,due:(Number.isInteger(o.day)?o.day:today())+1,last:null}]))try{localStorage.removeItem(OLD)}catch{}})();
const box={
 WAIT,MAX,today,all,
 due:()=>all().filter(s=>s.due<=today()).sort((a,b)=>a.due-b.due),
 get:id=>all().find(s=>s.id===id),
 // Returns the id, or 0 when it could not be saved
 add(kind,data){const s=all();if(s.length>=MAX)return 0;let id=Date.now();while(s.some(x=>x.id===id))id++;const x={id,kind,data,step:0,due:today()+1,last:null};return good(x)&&write([...s,x])?id:0},
 // share: 0 to 1 of what was remembered. From 80% the wait grows, from 60% it stays, below that it starts again
 grade(id,share){const s=all(),x=s.find(y=>y.id===id);if(!x)return null;
  x.last=Math.round(share*100);
  // Practice before the day it is due is welcome, but it does not stretch the wait
  if(x.due<=today()){x.step=share>=.8?Math.min(WAIT.length-1,x.step+1):share>=.6?x.step:0;x.due=today()+WAIT[x.step]}
  write(s);return {days:x.due-today(),set:x}},
 remove:id=>write(all().filter(s=>s.id!==id)),
 bazaar(){const b=read('agaii.bazaar.v1');return b&&Number.isInteger(b.due)&&Number.isInteger(b.seed)?{due:b.due}:null},
 cards(){const c=read('agaii.study.v1');return Array.isArray(c?.items)?c.items.filter(x=>Number.isInteger(x?.due)&&x.due<=today()&&x.last!==today()).length:0}
};
window.RecallBox=box;
})();
