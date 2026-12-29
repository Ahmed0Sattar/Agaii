// The covered bazaar in 3D: ten kinds of shop, people and landmarks. Uses arena-gfx.js.
(()=>{
'use strict';
const PI=Math.PI,LEN=6,WOOD=[.47,.28,.15],DARK=[.27,.16,.1],GOLD=[.93,.68,.22],BRICK=[.76,.56,.38],CREAM=[.95,.89,.77],INK=[.1,.11,.13],COPPER=[.82,.42,.22],GREEN=[.25,.55,.27],RED=[.78,.2,.16],TEAL=[.08,.5,.5],BLUE=[.18,.36,.68],LAMP=[1,.82,.5];
const lit=(c,k)=>c.map(v=>v*k),lerp=(a,b,t)=>a+(b-a)*t,Z=[0,0,0];

window.Bazaar3D=function(canvas){
 const q=new URLSearchParams(location.search).get('q'),G=window.ArenaGfx?.(canvas,{lock:q===null?undefined:+q});if(!G?.ok)return {ok:false};
 const D=G.draw,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const C=(p,s,c,o)=>D('cube',p,Z,s,c,o),B=(p,s,c,o)=>D('box',p,Z,s,c,o),S=(p,s,c,o)=>D('sphere',p,Z,s,c,o),Y=(p,s,c,o)=>D('cyl',p,Z,s,c,o);

 /* ---------- Goods on each kind of counter ---------- */
 const goods={
  spice(){[[-1.9,[.85,.45,.12]],[-1.15,[.93,.72,.15]],[-.4,[.68,.16,.12]],[.35,[.42,.5,.2]],[1.1,[.5,.28,.14]],[1.85,[.9,.85,.7]]].forEach(([x,c],k)=>{for(const z of [.35,-.25]){Y([x,1.06,z],[.6,.34,.5],[.82,.72,.52],{rough:.9});D('cone',[x,1.36,z],Z,[.52,.34,.44],z<0?lit(c,.75):c,{rough:.95})}})},
  sweet(){for(let k=0;k<7;k++){const x=-1.9+k*.63;Y([x,1.14,.3],[.4,.5,.4],[.95,.62,.12],{rough:.08});Y([x,1.42,.3],[.42,.08,.42],RED,{rough:.4})}for(let k=0;k<5;k++){Y([-1.6+k*.8,.95,-.3],[.7,.06,.6],GOLD,{metal:1,rough:.3});for(let j=0;j<5;j++)S([-1.75+k*.8+(j%3)*.16,1.05,-.42+(j/3|0)*.2],[.09,.07,.08],[[.36,.17,.08],[.93,.8,.6],[.55,.3,.12]][k%3],{rough:.4})}},
  cloth(){const c=[RED,TEAL,GOLD,BLUE,[.5,.25,.55],[.9,.5,.55],GREEN];for(let k=0;k<7;k++)for(let j=0;j<3;j++)D('cyl',[-1.9+k*.63,1.06+j*.27,.2],[PI/2,0,0],[.28,1,.28],c[(k+j*2)%7],{rough:.85});for(let k=0;k<6;k++)D('box',[-2.1+k*.84,2.45,-.2],[.05,0,0],[.6,1.1,.05],c[(k*3+1)%7],{rough:.9})},
  copper(){for(let k=0;k<5;k++){const x=-1.8+k*.9;D('bowl',[x,1.14,.25],Z,[.3,.45,.3],k%2?GOLD:COPPER,{metal:1,rough:.22});S([x,1.24,-.35],[.24,.26,.24],k%2?COPPER:GOLD,{metal:1,rough:.2});D('cone',[x,1.58,-.35],Z,[.16,.24,.16],k%2?COPPER:GOLD,{metal:1,rough:.2})}for(let k=0;k<5;k++)D('cyl',[-1.8+k*.9,2.35,-.1],[PI/2,0,0],[.62,.05,.62],k%2?COPPER:GOLD,{metal:1,rough:.18})},
  fruit(){[[RED,.13],[[.95,.8,.2],.11],[[.45,.18,.5],.09],[[.72,.12,.2],.14],[[.45,.68,.2],.12]].forEach(([c,r],k)=>{const x=-1.8+k*.9;B([x,.98,.05],[.82,.16,.95],DARK);for(let j=0;j<13;j++)S([x-.27+(j%4)*.18+(j>8?.09:0),1.12+(j>8?.15:0),-.25+(j>8?(j-9)*.17:(j/4|0)*.24)],r,c,{rough:.3})})},
  bread(){for(let k=0;k<6;k++)for(let j=0;j<4;j++)D('cyl',[-1.8+k*.72,.98+j*.07,.2+(j%2)*.06],[0,0,.05*(j%2)],[.6,.06,.6],j%2?[.88,.66,.38]:[.82,.56,.28],{rough:.85});for(let k=0;k<7;k++)S([-1.8+k*.6,1.06,-.35],[.26,.12,.12],[.8,.52,.24],{rough:.75})},
  soap(){for(let k=0;k<4;k++)for(let y=0;y<4;y++)for(let x=0;x<4-y;x++)B([-1.8+k*1.2+(x-(3-y)/2)*.2,1+y*.13,.15],[.18,.12,.32],[[.72,.78,.45],[.92,.86,.72],[.85,.6,.62],[.6,.75,.8]][k],{rough:.4});for(let k=0;k<8;k++){Y([-1.9+k*.54,1.12,-.4],[.16,.4,.16],[[.4,.7,.8],[.9,.7,.4],[.8,.5,.7]][k%3],{rough:.06});S([-1.9+k*.54,1.38,-.4],.07,GOLD,{metal:1,rough:.2})}},
  book(){const c=[RED,TEAL,GOLD,BLUE,CREAM,GREEN];for(let k=0;k<6;k++)for(let j=0;j<4+k%3;j++)D('box',[-1.8+k*.72,.96+j*.09,.2],[0,(j*7%5-2)*.07,0],[.46,.08,.6],c[(k+j)%6],{rough:.7});for(let k=0;k<22;k++)B([-2.1+k*.2,2.25,-.6],[.14,.5+(k*7%5)*.04,.4],c[k*5%6],{rough:.7})},
  shoe(){for(let k=0;k<5;k++)for(const z of [.3,-.25])for(const d of [-.1,.1]){const x=-1.8+k*.9+d,c=[[.95,.94,.9],[.4,.22,.12],INK,RED,[.95,.94,.9]][(k+(z<0?2:0))%5];S([x,1.02,z+.1],[.085,.08,.2],c,{rough:.5});B([x,1.04,z-.08],[.15,.14,.18],c,{rough:.5})}for(let k=0;k<5;k++){B([-1.7+k*.85,2.3,-.2],[.55,.42,.16],[[.5,.28,.14],RED,TEAL,INK,[.8,.55,.3]][k],{rough:.45});D('ringRound',[-1.7+k*.85,2.55,-.2],Z,[.15,.2,.4],DARK)}},
  toy(){for(let k=0;k<6;k++)S([-1.8+k*.72,1.12,.3],.19,[RED,BLUE,GOLD,GREEN,WHITE,[.8,.4,.7]][k],{rough:.2});for(let k=0;k<4;k++){B([-1.5+k*1,1.04,-.3],[.5,.18,.26],[RED,BLUE,GOLD,TEAL][k],{rough:.25});B([-1.5+k*1,1.18,-.3],[.26,.14,.22],CREAM);for(const d of [-.15,.15])D('cyl',[-1.5+k*1+d,.96,-.16],[PI/2,0,0],[.13,.05,.13],INK)}for(let k=0;k<4;k++)D('box',[-1.6+k*1.07,2.45,-.1],[0,0,PI/4],[.6,.6,.03],[RED,TEAL,GOLD,BLUE][k])},
  shut(){for(let k=0;k<13;k++)C([0,.25+k*.24,.12],[5,.2,.06],k%2?[.32,.45,.46]:[.36,.5,.5],{rough:.5,metal:.4});B([0,.5,.18],[.5,.12,.06],INK)}
 };
 const WHITE=[.95,.96,.96],CLOTHS={spice:[[.72,.3,.14],CREAM],sweet:[[.85,.55,.15],CREAM],cloth:[[.5,.2,.45],[.92,.7,.35]],copper:[[.45,.2,.13],GOLD],fruit:[[.2,.48,.25],CREAM],bread:[[.75,.5,.25],WHITE],soap:[TEAL,WHITE],book:[[.17,.3,.55],CREAM],shoe:[[.36,.2,.13],[.85,.65,.4]],toy:[RED,[.96,.8,.25]],shut:[[.4,.4,.38],[.6,.58,.5]]};
 function shop(kind){return G.bake(()=>{
  const [a,b]=CLOTHS[kind];
  for(const x of [-2.72,2.72]){for(let k=0;k<9;k++)B([x,.2+k*.36,0],[.52,.34,.6],k%2?BRICK:lit(BRICK,.9),{rough:.95});}
  for(let k=0;k<13;k++){const t=k/12*PI;D('box',[Math.cos(t)*2.62,3.05+Math.sin(t)*.82,0],[0,0,t+PI/2],[.72,.32,.58],k%2?BRICK:lit(BRICK,.84),{rough:.95})}
  C([0,4.6,-.08],[6,1.5,.4],lit(BRICK,.94),{rough:.95});
  if(kind!=='shut'){
   C([0,1.9,-2.3],[5.6,3.8,.1],lit(a,.75),{rough:.9});for(const x of [-2.75,2.75])C([x,1.9,-1.2],[.1,3.8,2.2],lit(a,.6),{rough:.9});C([0,3.8,-1.2],[5.6,.1,2.3],DARK);
   for(const y of [1.95,2.75]){B([0,y,-2],[5,.07,.5],WOOD);for(let k=0;k<11;k++)B([-2.2+k*.44,y+.2,-2],[.26,.28+(k*5%3)*.05,.3],[a,b,GOLD,TEAL,RED][k%5],{rough:.6})}
   B([0,.45,.05],[4.7,.9,1.15],WOOD,{rough:.5});for(let k=0;k<5;k++)B([-1.84+k*.92,.45,.64],[.8,.66,.04],lit(WOOD,.8),{rough:.5});B([0,.91,.05],[4.9,.07,1.3],lit(WOOD,1.2),{rough:.35});
   for(let k=0;k<9;k++)D('box',[-2.2+k*.55,3.02,.72],[.5,0,0],[.55,.05,1.25],k%2?b:a,{rough:.85});
   for(const x of [-1.3,1.3]){Y([x,3.3,-.6],[.03,.6,.03],INK);S([x,2.95,-.6],[.17,.2,.17],LAMP,{glow:lit(LAMP,.75),cast:false})}
   goods[kind]();
  }else goods.shut();
  B([0,3.92,.28],[2.6,.5,.08],a,{rough:.5});B([0,3.92,.33],[2.3,.32,.04],b,{rough:.5});
 })}
 const alley=()=>G.bake(()=>{
  // Vaulted roof with openings that let the light in
  for(let k=0;k<11;k++){const t=(k+.5)/11*PI,x=Math.cos(t)*3.35,y=4.7+Math.sin(t)*2.1;if(k===5){for(const z of [-2.4,2.4])D('cube',[x,y,z],[0,0,t+PI/2],[.98,.16,1.2],lit(BRICK,.8),{rough:.95,cast:false});D('cube',[x,y+.1,0],[0,0,0],[.95,.05,3.6],[1,.97,.9],{glow:[.75,.72,.62],cast:false})}else D('cube',[x,y,0],[0,0,t+PI/2],[k===4||k===6?.98:1.02,.16,LEN],lit(BRICK,k%2?.78:.86),{rough:.95,cast:false})}
  for(let k=0;k<15;k++){const t=(k+.5)/15*PI;D('box',[Math.cos(t)*3.2,4.65+Math.sin(t)*1.98,LEN/2],[0,0,t+PI/2],[.72,.26,.42],k%2?CREAM:lit(BRICK,.95),{rough:.9,cast:false})}
  // Paving
  for(let x=0;x<5;x++)for(let z=0;z<6;z++){const h=(x*7+z*5+x*z)%5*.02;C([-2.56+x*1.28,-.06,-2.5+z],[1.25,.12,.97],[.62+h,.55+h,.46+h],{rough:.55})}C([0,-.13,0],[6.6,.1,LEN],[.3,.26,.22]);
  Y([0,5.7,-2.6],[.03,1.2,.03],INK);D('sphere',[0,5,-2.6],Z,[.24,.3,.24],LAMP,{glow:lit(LAMP,.7),cast:false});D('ringRound',[0,5,-2.6],[PI/2,0,0],[.27,.27,.6],GOLD,{metal:1,rough:.2,cast:false});
 });

 /* ---------- Landmarks ---------- */
 const marks={
  clock(){B([0,.2,0],[1,.4,.8],DARK);B([0,1.4,0],[.7,2.1,.55],WOOD,{rough:.35});B([0,2.75,0],[1.05,.95,.65],DARK,{rough:.35});D('cone',[0,3.42,0],Z,[1.1,.45,.8],WOOD);D('cyl',[0,2.75,.33],[PI/2,0,0],[.78,.05,.78],CREAM);D('ringRound',[0,2.75,.36],Z,.4,GOLD,{metal:1,rough:.2});D('box',[0,2.87,.38],Z,[.04,.27,.02],INK);D('box',[.09,2.75,.38],Z,[.2,.04,.02],INK);B([0,1.4,.29],[.44,1.6,.03],[.12,.08,.06]);Y([0,1.5,.32],[.03,1,.03],GOLD,{metal:1});D('cyl',[0,1,.33],[PI/2,0,0],[.26,.05,.26],GOLD,{metal:1,rough:.2})},
  fountain(){Y([0,.25,0],[1.9,.5,1.9],CREAM);Y([0,.5,0],[1.65,.04,1.65],[.2,.6,.75],{rough:.06});Y([0,.8,0],[.24,.8,.24],CREAM);D('bowl',[0,1.35,0],Z,[.55,.4,.55],CREAM);Y([0,1.47,0],[.95,.04,.95],[.2,.6,.75],{rough:.06});for(let k=0;k<8;k++)S([Math.cos(k*PI/4)*.34,1.6,Math.sin(k*PI/4)*.34],[.03,.2,.03],[.75,.92,1],{glow:[.1,.16,.2],rough:.05});S([0,1.85,0],[.06,.3,.06],[.8,.95,1],{glow:[.1,.16,.2]})},
  door(){for(const x of [-1,1])B([x,1.5,0],[.3,3,.4],CREAM);B([0,3.1,0],[2.4,.35,.5],CREAM);for(const x of [-.43,.43]){B([x,1.45,0],[.82,2.85,.12],[.1,.5,.25],{rough:.35});for(const y of [.7,2.1])B([x,y,.07],[.56,1,.05],[.07,.4,.2],{rough:.35});for(let k=0;k<3;k++)S([x,.35+k*1.1,.12],.05,GOLD,{metal:1,rough:.2})}for(const x of [-.1,.1])D('ringRound',[x*1.6,1.45,.12],Z,.11,GOLD,{metal:1,rough:.2})},
  tree(){D('bowl',[0,.4,0],Z,[.7,.9,.7],[.75,.4,.25]);Y([0,.72,0],[1.15,.08,1.15],[.25,.17,.1]);Y([0,1.4,0],[.2,1.4,.2],DARK);[[0,2.6,0,.75],[-.5,2.2,.1,.5],[.5,2.25,0,.52],[.1,2.2,.45,.48]].forEach(([x,y,z,r])=>S([x,y,z],r,GREEN,{rough:.9}));for(let k=0;k<9;k++)S([Math.cos(k*2.1)*.62,2.1+(k%4)*.25,.35+Math.sin(k*2.1)*.35],.1,[1,.55,.1],{rough:.35})},
  tea(){B([0,.4,0],[1.7,.09,1.1],WOOD);for(const x of [-.7,.7])for(const z of [-.4,.4])Y([x,.2,z],[.08,.4,.08],DARK);Y([-.3,.6,0],[.5,.25,.5],GOLD,{metal:1,rough:.2});S([-.3,1,0],[.32,.42,.32],GOLD,{metal:1,rough:.16});Y([-.3,1.4,0],[.3,.1,.3],GOLD,{metal:1,rough:.2});S([-.3,1.6,0],[.18,.15,.18],WHITE,{rough:.15});for(const x of [.2,.45,.7]){Y([x,.49,.25],[.2,.03,.2],WHITE);Y([x,.58,.25],[.1,.16,.1],[.75,.28,.08],{rough:.05})}for(const x of [-1.3,1.3]){B([x,.3,.1],[.5,.1,.5],RED);Y([x,.13,.1],[.1,.3,.1],DARK)}},
  cage(){Y([0,.6,0],[.1,1.2,.1],DARK);Y([0,.06,0],[.9,.12,.9],DARK);Y([0,1.22,0],[.95,.08,.95],GOLD,{metal:1,rough:.25});for(let k=0;k<14;k++)Y([Math.cos(k*T14)*.44,1.75,Math.sin(k*T14)*.44],[.025,1.05,.025],GOLD,{metal:1,rough:.25});D('cone',[0,2.45,0],Z,[.95,.4,.95],GOLD,{metal:1,rough:.25});D('ringRound',[0,2.75,0],Z,.1,GOLD,{metal:1});for(const [x,y,c] of [[-.15,1.55,[1,.82,.15]],[.17,1.75,[.25,.65,.9]]]){S([x,y,0],[.1,.12,.15],c);S([x,y+.14,.08],.08,c);D('cone',[x,y+.13,.18],[PI/2,0,0],[.05,.08,.05],[1,.5,.1])}}
 };
 const T14=2*PI/14;
 function cat(M,t){const o={m:M,rough:.85},c=[.93,.58,.24];S([0,.28,-.05],[.17,.2,.3],c,o);S([0,.56,.2],[.17,.16,.15],c,o);for(const x of [-.1,.1]){D('cone',[x,.74,.2],[0,0,-x*2],[.12,.15,.08],c,o);S([x*.6,.59,.33],.028,INK,o);S([x,.08,.2],[.06,.08,.08],WHITE,o)}S([0,.53,.34],[.05,.035,.03],WHITE,o);D('cyl',[.12,.35,-.38],[-.6,0,Math.sin(t*2)*.25],[.07,.55,.07],c,o)}

 /* ---------- People ---------- */
 function person(L,p,ry,t,o2={}){
  const k=L.tall||1,sway=still?0:Math.sin(t*1.6+(L.id||0))*.02,step=o2.walk&&!still?Math.sin(t*5+(L.id||0)*2):0,M=G.trs(p[0],p[1],p[2],0,ry,sway,k,k,k),o={m:M,rough:.75,...(o2.far?{cast:false}:{})},sk={...o,rough:.55},A=(s,q,r,z,c,x)=>D(s,q,r,z,c,x||o);
  const c=L.cloth,d=lit(c,.8);
  if(L.f){A('cone',[0,.62,0],Z,[.82,1.6,.72],c);A('cyl',[0,.04,0],Z,[.8,.07,.7],GOLD,{...o,metal:.8,rough:.3});A('sphere',[0,1.12,0],Z,[.24,.3,.17],L.vest);A('ringRound',[0,.98,0],[PI/2,0,0],[.22,.17,1],GOLD,{...o,metal:1,rough:.3});for(let n=-2;n<3;n++)A('sphere',[n*.05,1.3-Math.abs(n)*-.02,.15],Z,.025,GOLD,{...o,metal:1,rough:.2})}
  else{for(const s of [-1,1]){A('sphere',[s*.13,.46,step*s*.08],Z,[.18,.4,.2],c);A('cyl',[s*.13,.14,step*s*.14],Z,[.17,.2,.17],d);A('sphere',[s*.13,.05,.06+step*s*.16],Z,[.08,.06,.15],[.93,.92,.88])}A('box',[0,1.13,0],Z,[.46,.56,.27],c);for(let n=0;n<4;n++)A('cyl',[0,.82+n*.05,0],[0,0,(n%2-.5)*.06],[.45,.06,.33],n%2?L.sash:lit(L.sash,.8));A('box',[0,1.2,.13],Z,[.13,.4,.03],CREAM)}
  for(const s of [-1,1]){const w=o2.wave&&s>0?2.4+Math.sin(t*5)*.25:.16;A('sphere',[s*(.3+(w>1?.1:0)),w>1?1.42:1.1,step*-s*.08],[0,0,s*(w>1?-.5:.16)],[.085,.29,.09],L.f?c:c);A('sphere',[s*(.35+(w>1?.09:0)),w>1?1.72:.82,.03-step*s*.1],Z,.07,L.skin,sk)}
  A('cyl',[0,1.44,0],Z,[.13,.14,.13],L.skin,sk);A('sphere',[0,1.63,0],Z,[.165,.2,.175],L.skin,sk);A('sphere',[0,1.61,.175],Z,[.028,.04,.03],lit(L.skin,.92),sk);
  const blink=!still&&(t*.4+(L.id||0)*.37)%1<.03?.15:1;for(const s of [-1,1]){A('sphere',[s*.062,1.66,.152],Z,[.03,.024*blink,.016],WHITE,{...o,cast:false});A('sphere',[s*.062,1.66,.166],Z,[.015,.017*blink,.01],INK,{...o,cast:false});A('box',[s*.064,1.71,.158],[0,0,-s*.1],[.07,.014,.02],L.hair,{...o,cast:false});A('sphere',[s*.165,1.63,0],Z,[.025,.045,.03],L.skin,sk);if(L.glasses)A('ringRound',[s*.064,1.66,.175],Z,[.045,.045,.12],INK,{...o,cast:false})}
  if(L.glasses)A('box',[0,1.665,.18],Z,[.05,.01,.01],INK,{...o,cast:false});
  A('sphere',[0,1.545,.155],Z,[.045,.013+(o2.talk&&!still?Math.abs(Math.sin(t*9))*.014:0),.014],[.7,.3,.28],{...o,cast:false});
  if(L.beard){A('box',[0,1.578,.168],Z,[.12,.03,.03],L.hair);if(L.beard>1)A('sphere',[0,1.52,.06],Z,[.14,.1,.12],L.hair)}
  if(L.head==='jamana'){A('sphere',[0,1.79,-.02],Z,[.185,.11,.19],WHITE);for(let n=0;n<3;n++)A('ringRound',[0,1.765+n*.04,-.02],[PI/2+(n-1)*.14,0,0],[.185,.19,1.5],n%2?L.sash:WHITE)}
  else if(L.head==='cap'){A('cyl',[0,1.79,-.01],Z,[.32,.13,.33],L.sash);A('ringRound',[0,1.74,-.01],[PI/2,0,0],[.165,.17,.6],GOLD)}
  else if(L.head==='scarf'){A('sphere',[0,1.68,-.05],Z,[.2,.22,.19],L.scarf);A('sphere',[0,1.38,-.1],Z,[.19,.24,.12],L.scarf)}
  else if(L.head==='long'){A('sphere',[0,1.7,-.045],Z,[.19,.18,.185],L.hair);A('sphere',[0,1.42,-.11],Z,[.19,.32,.1],L.hair);if(L.flower)A('sphere',[.16,1.76,.07],Z,.05,L.flower)}
  else{A('sphere',[0,1.72,-.03],Z,[.175,.14,.18],L.hair)}
 }

 /* ---------- State ---------- */
 let shops={},vault,mk={},day=null,cam={e:[0,1.6,4],t:[0,1.5,0]},path=null,now=0,view={kind:'gate'},balloons=[],face=null;
 function build(){shops={};for(const k in goods)shops[k]=shop(k);vault=alley();mk={};for(const k in marks)mk[k]=G.bake(marks[k])}build();canvas.addEventListener('gfxrestored',build);
 const zOf=k=>-LEN*(k+1),place=(M,x,z,ry)=>G.trs(x,0,z,0,ry,0,1,1,1);
 const sellers=[0,1,2,3,4].map(k=>({id:k+20,skin:[[.86,.66,.5],[.74,.53,.38],[.9,.72,.57]][k%3],cloth:[[.4,.42,.36],[.3,.35,.45],[.55,.45,.33],[.25,.3,.28],[.5,.38,.3]][k],sash:[[.75,.2,.15],[.2,.4,.55],[.85,.65,.25],[.5,.2,.4],[.2,.5,.35]][k],hair:[[.12,.1,.09],[.5,.48,.46],[.2,.13,.08]][k%3],beard:k%3,head:k%2?'cap':'jamana'}));
 const MOTHER={id:9,f:1,skin:[.88,.69,.54],cloth:[.55,.18,.32],vest:[.2,.13,.25],hair:[.4,.38,.36],head:'scarf',scarf:[.94,.9,.84]};
 function aim(k){
  if(k<0)return {e:[0,1.55,2.5],t:[0,1.42,0]};const s=day.stops[k],z=zOf(k);
  if(s.kind==='shop')return {e:[-s.side*1.7,1.72,z],t:[s.side*3.2,1.5,z]};
  if(s.kind==='person')return {e:[0,1.62,z+2.1],t:[0,1.42,z-.2]};
  if(s.kind==='mark')return {e:[-s.side*1,1.65,z+3.1],t:[s.side*1.35,1.35,z-.4]};
  return {e:[0,1.6,z+3],t:[0,2.2,z-3]};
 }
 function go(k,instant,done){
  const b=aim(k);view={k};face=null;balloons=[];if(instant||still){cam=b;path=null;done?.();return}
  const a=cam,mid=(a.e[2]+b.e[2])/2;path={a,b,t:0,len:Math.max(1.5,Math.min(3.2,Math.abs(a.e[2]-b.e[2])*.42)),m:{e:[0,1.65,mid],t:[0,1.6,mid-6]},done};
 }
 const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
 function frame(dt){
  now+=dt;
  if(path){path.t+=dt/path.len;const t=Math.min(1,path.t),s=t*t*(3-2*t),f=(x)=>s<.5?mix(path.a[x],path.m[x],s*2*(2-s*2)*.5+s*2*.5):mix(path.m[x],path.b[x],(s-.5)*2);
   const e=mix(mix(path.a.e,path.m.e,s),mix(path.m.e,path.b.e,s),s),g=mix(mix(path.a.t,path.m.t,s),mix(path.m.t,path.b.t,s),s);e[1]+=Math.sin(path.t*path.len*7)*.025*(1-Math.abs(2*t-1));cam={e,t:g};if(t>=1){cam=path.b;const d=path.done;path=null;d?.()}}
  const z=cam.e[2],far=16;
  G.scene({eye:cam.e,target:cam.t,fov:52,wide:.44,sky:{top:[.62,.58,.52],hor:[.97,.86,.68],low:[.42,.32,.24],sun:[.34,.86,.3],sunCol:[1,.9,.72],stars:0},time:now,shadow:7,at:[0,1,z-2],fog:.028});
  if(face){backdrop();person(face,[0,0,0],Math.sin(now*.6)*.18,now,{talk:false});G.flush();return}
  const first=Math.max(-1,Math.floor(-z/LEN)-2),n=day?day.stops.length:4;
  for(let k=first;k<first+6;k++){
   const Z0=zOf(k),dist=Math.abs(Z0-z)>far*.55,I=G.trs(0,0,Z0,0,0,0,1,1,1);G.put(vault,I,true);
   const s=day?.stops[k],deco=['cloth','copper','spice','fruit','book','sweet','toy','bread','soap','shoe'],h=((k+3)*7+(day?.seed||0))%10;
   const kind=side=>s?.kind==='shop'&&s.side===side?s.shop:s?.kind==='mark'?'shut':deco[(h+(side>0?4:0))%10];
   for(const side of [-1,1]){const K=kind(side);G.put(shops[K],place(0,side*3.25,Z0,-side*PI/2),dist);
    if(K!=='shut'&&Math.abs(Z0-z)<10)person(sellers[(k+5+(side>0?2:0))%5],[side*4.02,.2,Z0+(s?.kind==='shop'?.75:.4)],-side*PI/2,now,{talk:!path&&view.k===k&&s?.kind==='shop',far:dist})}
   if(s?.kind==='mark'&&Math.abs(Z0-z)<14){const M=G.trs(s.side*1.75,0,Z0-.5,0,-s.side*.45,0,1,1,1);s.mark==='cat'?cat(G.mul(M,G.trs(0,0,.6,0,0,0,1.5,1.5,1.5)),now):G.put(mk[s.mark],M,dist)}
   if(s?.kind==='person'&&Math.abs(Z0-z)<14)person(s.look,[0,0,Z0],0,now,{wave:path||view.k!==k,talk:!path&&view.k===k});
  }
  if(z>-6)person(MOTHER,[0,0,0],0,now,{talk:view.k===-1&&!path});
  if(!path&&view.k>=0||path)for(let k=0;k<2;k++){const a=(now*.45+k*4.5)%9,zz=z-9-a;if(zz>zOf(n))person(sellers[(k*2+1)%5],[k?.95:-.95,0,zz],PI,now,{walk:true,far:true})}
  // Bright way out at both ends
  D('cube',[0,3,zOf(n+1)-4],Z,[14,8,.2],[1,.96,.86],{glow:[.6,.55,.45],cast:false});
  for(const b of balloons){b.y+=dt*b.v;const x=b.x+Math.sin(now*1.3+b.w)*.18,y=b.y;if(y>-.4&&y<6.5){D('sphere',[x,y,b.z],Z,[.27,.33,.27],b.c,{rough:.12,cast:false});D('cone',[x,y-.36,b.z],Z,[.09,.1,.09],b.c,{cast:false});D('cyl',[x,y-.75,b.z],Z,[.012,.7,.012],CREAM,{cast:false})}}
  G.flush();
 }
 function backdrop(){C([0,2,-1.6],[9,6,.1],[.16,.42,.42],{rough:.9});C([0,-.05,0],[9,.1,5],WOOD,{rough:.5});for(let k=0;k<9;k++)D('ringRound',[-2.4+k*.6,2.75,-1.5],Z,.2,GOLD,{metal:1,rough:.3,cast:false})}
 let last=performance.now();const loop=t=>{requestAnimationFrame(loop);if(G.lost||document.hidden||!seen){last=t;return}const ms=t-last;if(!path&&!balloons.length&&ms<30)return;last=t;if(path)G.pace(ms);frame(Math.min(.06,ms/1000))};
 let seen=true;if(window.IntersectionObserver)new IntersectionObserver(l=>{seen=l.at(-1).isIntersecting}).observe(canvas);requestAnimationFrame(loop);
 return {ok:true,frame,go,set(d){day=d},gate(){view={k:-1};face=null;balloons=[];path=null;cam=aim(-1)},
  // One face close to the camera, for "who is this?"
  portrait(L){face=L;path=null;balloons=[];const w=1.52*(L.tall||1);cam={e:[0,w+.04,1.25],t:[0,w,0]}},
  release(list,slow){const z=cam.e[2];balloons=list.map((c,k)=>({c:c?RED:[[.2,.45,.85],[.98,.82,.25],[.3,.7,.45]][k%3],x:((k*37)%7-3)*.42,z:z-3.4-(k%3)*.5,y:-.5-k*(slow?1.15:.95),v:slow?.95:1.25+Math.min(.5,k*.02),w:k*1.7}));return (list.length*(slow?1.15:.95)+6.5)/(slow?.95:1.3)}};
};
})();
