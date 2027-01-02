/* Night of Lanterns: the film camera. Each shot moves from a to b: [eye x, y, z, looked-at x, y, z], x measured from the middle of the path.
   line = words under it; light = a soft moon for dark places [x, y, z, strength]. Every film can be skipped, and nothing is ever told only here. */
(()=>{
'use strict';
const open={
 alley:[{sec:5.2,a:[.2,4.1,5.2,0,3.2,-6],b:[0,2.7,2.6,0,2.5,-8],light:[.6,7.5,-1,3.4],line:'هەموو شەوێک کەسێک چراکانی شار دادەگیرسێنێت.|كل ليلة يشعل أحدهم فوانيس المدينة.|Every night, someone lights the lamps of the town.'},
  {sec:4.6,a:[.5,1.62,2.9,-.95,1.4,4.5],b:[.22,1.56,3.2,-.97,1.46,4.45],light:[1.1,3.2,2.6,.42],line:'ئەمشەو دەستەکانی هێمن ماندوون.|الليلة يدا هيمن متعبتان.|Tonight, Hemin’s hands are tired.'},
  {sec:3.6,a:[.78,1.12,3.12,.3,.93,3.9],b:[.66,1.08,3.22,.3,.93,3.9],line:'ئەمشەو نۆرەی تۆیە.|الليلة دورك أنت.|Tonight it is your turn.'}],
 bazaar:[{sec:5.4,a:[-.3,3.3,-27.2,0,4.6,-34],b:[.2,2.5,-29.4,0,4.9,-34],light:[.5,9.5,-33,4.6]}],
 stairs:[{sec:5.4,a:[.9,2.2,1.2,-.1,4,-12],b:[.5,1.9,-.6,0,4.8,-14],light:[1,6,-4,1.5]}],
 bridge:[{sec:5.6,a:[-8.6,2.4,-2.5,0,2.3,-13],b:[-6.9,1.5,-4.6,.2,2.5,-14],light:[-3,6,-9,2.6]}],
 house:[{sec:5,a:[2.1,1.75,-9.7,-1.2,1.3,-12.6],b:[1.4,1.62,-10.3,-1.3,1.32,-12.6],light:[-2.5,2.3,-10.4,.42]}],
 tower:[{sec:5.8,a:[-7,7.5,-10.5,0,6.6,-29],b:[-4.2,6.2,-13.5,0,7,-29],light:[-4,10,-22,3.2]}]};
const end={
 alley:[{sec:8,a:[.35,4.35,-22.6,0,4.1,-28],b:[-.1,5.2,-20.2,0,3.9,-28]}],
 bazaar:[{sec:8,a:[.5,1.5,-31.2,0,3.3,-34.2],b:[-.5,2.5,-29.6,0,3.1,-34.4]}],
 stairs:[{sec:11,a:[.7,9,-32.2,.6,8.2,-50],b:[-.3,10.6,-34.2,0,7.6,-54]}],
 bridge:[{sec:8.5,a:[-6.4,2.7,-20.5,1.2,2.8,-29.6],b:[-8.8,3.3,-18.2,.4,2.6,-29]}],
 house:[{sec:9.5,a:[1.1,1.55,-18.3,0,1.45,-22.4],b:[.5,1.5,-19.6,0,1.5,-24]}],
 tower:[{sec:7.5,a:[3.9,7.3,-25.2,-.2,6.6,-29.3],b:[3.9,8.2,-32.3,-.1,6.5,-28.8]},{sec:11,a:[-8.4,8.6,-18.4,.6,6.6,-31],b:[-12.4,12.4,-14.6,2,6.4,-36]}]};
const ease=x=>x*x*(3-2*x),mix=(a,b,t)=>a.map((x,k)=>x+(b[k]-x)*t);
/* player(mid) -> {start(list, done, stay), tick(dt, calm), skip, on, shade 0-1 black at the cuts, view, line, light} */
function player(mid){
 let list=null,i=0,t=0,done,stay;const o={on:false,shade:0,view:null,line:null,light:null};
 const world=p=>({eye:[mid(p[2])+p[0],p[1],p[2]],at:[mid(p[5])+p[3],p[4],p[5]]});
 const set=calm=>{const s=list[i],k=calm?1:ease(Math.min(1,t/s.sec)),w=world(mix(s.a,s.b,k));o.view={...w,focus:Math.max(1.2,Math.hypot(...w.eye.map((x,j)=>x-w.at[j])))};o.line=s.line||null;o.light=s.light?[mid(s.light[2])+s.light[0],...s.light.slice(1)]:null};
 const finish=()=>{const f=done;list=null;o.on=false;o.view=o.line=o.light=null;o.shade=0;f?.()};
 return Object.assign(o,{start(l,f,s){list=l;i=t=0;done=f;stay=s;o.on=true;o.shade=s?0:1;set(true)},skip(){if(list)finish()},
  tick(dt,calm){if(!list)return;t+=dt;const s=list[i];if(t>=s.sec){if(i+1<list.length){i++;t=0}else if(!stay)return finish()}set(calm);
   const q=list[i],cut=.45,out=stay&&i===list.length-1?0:Math.max(0,1-(q.sec-t)/cut),inn=stay&&i===0?0:Math.max(0,1-t/cut);o.shade=calm?0:Math.min(1,Math.max(out,inn))}});
}
window.LanternFilm={open,end,player};
})();
