/* Night of Lanterns: places 2 to 6, built in code with the tools of lantern-world.js.
   Every place runs along -z. A place gives: start, mid, ground, hold, inside (camera), people, roof, river, build(G) -> light(t,still,night). */
(()=>{
'use strict';
const {builder,kit,lantern,add,sub,mulS,cross,norm,mix,smooth,M:{STONE,PLASTER,STREET,WOOD,IRON,CLAY,SHINE,WINDOW}}=window.LanternKit;
const X=[[1,0,0],[0,1,0],[0,0,1]],Y=[0,1,0],clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),warm=[2.6,1.25,.42],dim=[1.2,.5,.15],AM=[1,.56,.235];
const at4=(x,y,z,rz=0,rx=0,k=1)=>{const c=Math.cos(rz),s=Math.sin(rz),d=Math.cos(rx),e=Math.sin(rx);return new Float32Array([c*k,s*k,0,0,-s*d*k,c*d*k,e*k,0,s*e*k,-c*e*k,d*k,0,x,y,z,1])};
const turned=a=>[[Math.cos(a),0,Math.sin(a)],Y,[-Math.sin(a),0,Math.cos(a)]];

/* A walkable course. flights: [z0,z1,steps] going up; gates: [z0,z1,half] narrow passages through a wall */
function course({mid=()=>0,wide,back,end,flights=[],gates=[],solids=[],cam=wide,deep=.6}){
 const W=z=>typeof wide==='function'?wide(z):wide,C=z=>typeof cam==='function'?cam(z):cam;
 const rise=z=>{let n=0;for(const [a,b,k] of flights)if(z<a)n+=Math.min(k,Math.floor((a-z)/(a-b)*k)+1);return n*.165};
 const hold=(p,r=.3)=>{let {x,z}=p;z=clamp(z,end,back);for(const [a,b,c] of solids){const dx=x-a,dz=z-b,d=Math.hypot(dx,dz),m=c+r*.62;if(d<m&&d>1e-5){x=a+dx/d*m;z=b+dz/d*m}}
  let half=W(z)-.04-r;for(const [a,b,h] of gates)if(z<a+r&&z>b-r){if(Math.abs(x-mid(z))<h+.02||z<a-.02&&z>b+.02)half=Math.max(.08,h-r);else z=z>(a+b)/2?a+r:b-r}const c=mid(z);return {x:clamp(x,c-half,c+half),z:clamp(z,end,back)}};
 const inside=(a,d,most)=>{const ok=k=>{const x=a[0]+d[0]*k,z=a[2]+d[1]*k;if(z>back+deep||z<end-deep)return false;for(const [p,q,h] of gates)if(z<p+.1&&z>q-.1&&Math.abs(x-mid(z))>h-.12)return false;return Math.abs(x-mid(z))<C(z)-.22};let k=.45;while(k<most&&ok(k+.08))k+=.08;return Math.min(most,k)};
 return {mid,rise,ground:(x,z)=>rise(z),hold,inside,people:hold,solids,W,roof:()=>0,river:()=>0,back,end};
}
/* ---------- Shared pieces ---------- */
function pieces(B,C){
 const {quad,block,lathe,tube,rnd}=B,{mid,rise}=C;
 const shade=x=>mix(.42,1,smooth(0,.8,x));
 return {
  // ground between z0 and z1, following the course
  floor(z0,z1,half,m=STREET,tint=[1,1,1],ao=1,NX=10){const H=z=>typeof half==='function'?half(z):half,n=Math.max(1,Math.round((z0-z1)/.42));for(let j=0;j<n;j++){const a=mix(z0,z1,j/n),b=mix(z0,z1,(j+1)/n),P=(u,z)=>{const x=(u/NX*2-1)*H(z);return [mid(z)+x,rise(z0-.01)-.006+.012*x*x/Math.max(1,H(z)),z]};for(let i=0;i<NX;i++){const q=[P(i,a),P(i+1,a),P(i+1,b),P(i,b)];quad(q,Y,q.map(p=>[p[0],p[2]]),m,tint,ao>1?ao:q.map(p=>ao*shade(H(p[2])-Math.abs(p[0]-mid(p[2])))))}}},
  steps([z0,z1,n],half,m=STONE,tint=[.8,.77,.72],y0=rise(z0+.01)){const w=Math.max(2,Math.round(half*2/.85)),d=(z0-z1)/n;for(let k=0;k<n;k++)for(let s=0;s<w;s++){const z=z0-d*(k+.5),W=half*2/w;block([mid(z)-half+W*(s+.5)+rnd(-.01,.01),y0+.165*(k+1)-.16,z-.05],[W-.012,.34,d+.14],X,m,mulS(tint,rnd(.85,1.15)),.85,.03)}},
  // wall along the course; side -1 left, 1 right
  wall(side,z0,z1,off,y0,y1,m,tint,low=0){const n=Math.max(1,Math.round((z0-z1)/.7)),k=Math.max(1,Math.round((y1-y0)/.6));for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=mix(z0,z1,i/n),b=mix(z0,z1,(i+1)/n),c=mix(y0,y1,j/k),d=mix(y0,y1,(j+1)/k),O=z=>typeof off==='function'?off(z):off,xa=mid(a)+side*O(a),xb=mid(b)+side*O(b),e=c<low-.01?STONE:m;quad([[xa,c,a],[xb,c,b],[xb,d,b],[xa,d,a]],[-side,0,0],[[a,c],[b,c],[b,d],[a,d]],e,tint,[shade(c-y0),shade(c-y0),shade(d-y0),shade(d-y0)])}},
  // wall across the course at z, with a doorway of half width h
  cross(z,x0,x1,y0,y1,nz,m,tint,h=0,top=0){const cut=[[x0,x1,y0,y1]];if(h)cut.splice(0,1,[x0,-h,y0,y1],[h,x1,y0,y1],[-h,h,y0+top,y1]);for(const [a,b,c,d] of cut){const n=Math.max(1,Math.round((b-a)/.7)),k=Math.max(1,Math.round((d-c)/.6));for(let i=0;i<n;i++)for(let j=0;j<k;j++){const p=mid(z)+mix(a,b,i/n),q=mid(z)+mix(a,b,(i+1)/n),e=mix(c,d,j/k),f=mix(c,d,(j+1)/k);quad([[p,e,z],[q,e,z],[q,f,z],[p,f,z]],[0,0,nz],[[p,e],[q,e],[q,f],[p,f]],m,tint,[shade(e-y0),shade(e-y0),shade(f-y0),shade(f-y0)])}}},
  // doorway sides, head and a wooden frame through a wall between za and zb
  frame(za,zb,h,top,y=0,tint=[.5,.4,.32]){const z=(za+zb)/2,d=za-zb+.08,c=mid(z);for(const s of [-1,1])block([c+s*(h+.05),y+top/2,z],[.12,top,d],X,WOOD,tint,.75,.015);block([c,y+top+.05,z],[h*2+.3,.13,d+.04],X,WOOD,tint,.75,.015);block([c,y+.0,z],[h*2,.05,d],X,WOOD,tint,.7,.01)},
  rock(x,y,z,s,tint=[.6,.6,.6]){block([x,y,z],[s*rnd(.8,1.3),s*rnd(.6,1),s*rnd(.8,1.3)],turned(rnd(6)),STONE,mulS(tint,rnd(.75,1.2)),.8,s*.28)},
  // far houses with windows that can come on, one group each
  town(list){for(const [x,y,z,w,h,g] of list){const d=w*.9;for(const [p,N] of [[[[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y+h,z+d/2],[x-w/2,y+h,z+d/2]],[0,0,1]],[[[x-w/2,y,z-d/2],[x-w/2,y,z+d/2],[x-w/2,y+h,z+d/2],[x-w/2,y+h,z-d/2]],[-1,0,0]],[[[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x+w/2,y+h,z+d/2],[x+w/2,y+h,z-d/2]],[1,0,0]],[[[x-w/2,y+h,z-d/2],[x+w/2,y+h,z-d/2],[x+w/2,y+h,z+d/2],[x-w/2,y+h,z+d/2]],Y]])quad(p,N,[[0,0],[w,0],[w,h],[0,h]],PLASTER,[.5,.48,.45],.8);
   const k=1+Math.floor(w/2.2);for(let i=0;i<k;i++)for(let j=0;j<Math.floor(h/2.3);j++)if(rnd()<.75){const u=x-w/2+w*(i+.5)/k,v=y+1.1+j*2.2,q=rnd(.5,1.2),c=[2.4*q,1.15*q,.4*q];quad([[u-.35,v,z+d/2+.02],[u+.35,v,z+d/2+.02],[u+.35,v+.95,z+d/2+.02],[u-.35,v+.95,z+d/2+.02]],[0,0,1],[[0,0],[.7,0],[.7,1],[0,1]],WINDOW,c,g);const sx=x<mid(z)?1:-1;quad([[x+sx*(w/2+.02),v,z-.35],[x+sx*(w/2+.02),v,z+.35],[x+sx*(w/2+.02),v+.95,z+.35],[x+sx*(w/2+.02),v+.95,z-.35]],[sx,0,0],[[0,0],[.7,0],[.7,1],[0,1]],WINDOW,c,g)}}},
  // a line of mountains against the sky
  hills(z,y,h,x0,x1,n,tint,seed=1){const H=x=>y+h*(.55+.25*Math.sin(x*.05+seed)+.16*Math.sin(x*.13+seed*3)+.06*Math.sin(x*.37+seed*5));for(let i=0;i<n;i++){const a=mix(x0,x1,i/n),b=mix(x0,x1,(i+1)/n);quad([[a,y-34,z],[b,y-34,z],[b,H(b),z],[a,H(a),z]],[0,0,1],[[a*.1,0],[b*.1,0],[b*.1,H(b)*.1],[a*.1,H(a)*.1]],STONE,tint,.9)}},
  post(x,y,z,h,side){tube([[x,y,z],[x,y+h,z]],.045,IRON,[1.2,1.1,1],.9,8);tube([[x,y+h-.1,z],[x+side*.14,y+h+.08,z],[x+side*.3,y+h+.04,z]],.016,IRON,[1.3,1.2,1],1,6);block([x,y+.1,z],[.3,.24,.3],X,STONE,[.9,.87,.8],.8,.03)},
  rug(x,y,z,w,d,c,c2,a=0){const t=turned(a),P=(u,v)=>add([x,y,z],mulS(t[0],(u-.5)*w),mulS(t[2],(v-.5)*d)),n=10,m=14;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const e=Math.min(i,n-1-i,j,m-1-j),k=Math.abs(i-4.5)+Math.abs(j-6.5)*.75,col=e===0?c2:e===1?c:k<3?c2:(i+j)%2?c:mulS(c,.72);quad([P(i/n,j/m),P((i+1)/n,j/m),P((i+1)/n,(j+1)/m),P(i/n,(j+1)/m)],Y,[[i*.1,j*.1],[i*.1+.1,j*.1],[i*.1+.1,j*.1+.1],[i*.1,j*.1+.1]],CLAY,col,.95)}},
  hanging(p,T,w,h,c,c2){const N=norm(cross(T,Y)),n=8,m=12,P=(i,j)=>add(p,mulS(T,(i/n-.5)*w),[0,-j/m*h,0],mulS(N,.018*Math.sin(i*1.7)));for(let i=0;i<n;i++)for(let j=0;j<m;j++){const e=Math.min(i,n-1-i,j,m-1-j),k=Math.abs(i-3.5)+Math.abs(j-5.5)*.7,col=e===0?c2:k<2.2?c2:k<3.4?mulS(c,.6):c,q=[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)];for(const s of [1,-1])quad(q,mulS(N,s),[[i*.1,j*.1],[i*.1+.1,j*.1],[i*.1+.1,j*.1+.1],[i*.1,j*.1+.1]],CLAY,col,.95)}}};
}
/* ---------- Lamps of a place ----------
   list: {id,at,size,kind:'hang'|'fix',r,k}; glows: {at,r,c,power(s),size}. The renderer takes six lights, so lamps far from the player fade out. */
function lamps(G,list,glows=[]){
 const M=list.map(l=>{const m=l.bare?null:G.add({name:'lamp '+l.id,...lantern(l.size||1.2,l.kind==='hang'),m:null});if(m)m.m=at4(...l.at);return m}),flick=(t,k)=>1+.06*Math.sin(t*9.1+k*3)+.05*Math.sin(t*14.7+k)+.035*Math.sin(t*23.3+k*7);
 return (t,still,night,room=5)=>{const S=night.s,out=[],flames=[];let key=null;
  list.forEach((l,i)=>{const q=night.lamp(l.id),P=q.lit?q.power+(q.flare||0):q.charge*.16;let p=l.move?l.move(S,t):l.at,rz=0,rx=0;if(l.kind==='hang'){const w=still?0:1+S.wind*2.5,d=l.drop||.6;rz=w*.045*Math.sin(t*1.2+i*2);rx=w*.03*Math.sin(t*.95+i);p=[p[0]+Math.sin(rz)*d,p[1]+d-Math.cos(rz)*d,p[2]-Math.sin(rx)*d]}
   if(M[i]){M[i].glow=P;M[i].m=at4(...p,rz,rx)}const far=Math.hypot(p[0]-S.x,p[2]-S.z),f=1-smooth(l.see||13,(l.see||13)+5,far),e={p,r:l.r||9,c:(l.c||AM).map(x=>x*(l.k||3)*P*f*(still?1:flick(t,i+1))),far,lean:[Math.sin(rz),-Math.sin(rx)]};
   if(P>.05)flames.push({at:[p[0],p[1]-.095*(l.size||1.2),p[2]],size:.05*(l.size||1.2)*(.35+.65*Math.min(1,P)),seed:i*3+1,power:12*Math.min(1,P*1.5)});if(l.kind==='hang'&&(!key||far<key.far))key=e;out.push(e)});
  glows.forEach((g,i)=>{const P=g.power(S,t);if(P<.01&&!g.always)return;const far=Math.hypot(g.at[0]-S.x,g.at[2]-S.z),f=1-smooth(g.see||11,(g.see||11)+4,far);out.push({p:g.at,r:g.r||6,c:g.c.map(x=>x*P*f*(g.calm||still?1:flick(t,i+9))),far:far+(g.late||0)});if(g.flame&&P>.05)flames.push({at:[g.at[0],g.at[1]-.05,g.at[2]],size:g.flame*Math.min(1,.4+P*.6),seed:i*5+2,power:9*Math.min(1,P)})});
  const dark={p:[S.x,30,S.z],r:1,c:[0,0,0],lean:[0,0]},first=key||dark,rest=out.filter(e=>e!==key&&e.c[0]>.002).sort((a,b)=>a.far-b.far).slice(0,room-1);
  return {key:{lean:first.lean,wide:2.36},lights:[first,...rest],flames,heat:out.reduce((a,e)=>a+e.c[0]*(1-smooth(5,13,e.far)),0)}};
}

/* ========== 2. The bazaar: a long brick vault, closed shops, one dome ========== */
const bazaar=(()=>{
 const solids=[],HW=2.5,mid=z=>.3*Math.sin(z*.13),R=3.9,zD=-34,wide=z=>z>-29.6?HW:z>-30?HW-.25:R-.35*Math.max(0,Math.abs(z-zD)-2.6),C=course({mid,wide,back:3.6,end:-37.4,solids,cam:wide,deep:.9});
 function build(G){
  solids.length=0;const B=builder(21),{rnd,quad,block,lathe,tube}=B,P=pieces(B,C),{front}=kit(B,{mid,rise:()=>0,solids,wide:HW}),brick=[.86,.62,.47],shop=(a,h={})=>({a,w:2.7,y:.02,h:2.25,kind:'shop',arch:.75,deep:1.15,...h});
  P.floor(4.6,-29.9,HW+.25,STREET,[.95,.9,.84]);P.floor(-29.9,-38.4,R+.3,STREET,[.95,.9,.84],1,14);
  const F={};for(let b=0;b<6;b++){const z0=4.6-b*5.75,z1=z0-5.75;for(const s of [-1,1])F[b+(s<0?'L':'R')]=front(s,z0,z1,0,3.0,1.1,[shop(1.5)],brick,true)}
  // barrel vault with ribs between the bays, and a small star of light in every second bay
  const S=2.9,H=2.35,ar=(z,t,e=0)=>{const g=Math.PI*(1-t);return [mid(z)+Math.cos(g)*(HW+.02-e),S+Math.sin(g)*(H-e),z]},K=18;
  for(let z=4.6;z>-29.9;z-=.95){const zb=Math.max(-29.9,z-.95);for(let k=0;k<K;k++){const g=i=>{const a=Math.PI*(1-i/K);return [-Math.cos(a),-Math.sin(a),0]};quad([ar(z,k/K),ar(z,(k+1)/K),ar(zb,(k+1)/K),ar(zb,k/K)],[g(k),g(k+1),g(k+1),g(k)],[[k*.38,z],[k*.38+.38,z],[k*.38+.38,zb],[k*.38,zb]],STONE,mulS(brick,1.02),.62+.25*Math.abs(k/K-.5))}}
  for(let b=0;b<7;b++){const z=Math.max(-29.75,4.6-b*5.75);for(let k=0;k<15;k++){const a=Math.PI*(1-(k+.5)/15),u=[Math.cos(a),Math.sin(a),0],s=[-Math.sin(a),Math.cos(a),0];block([mid(z)+Math.cos(a)*(HW-.12),S+Math.sin(a)*(H-.12),z],[.52,.3,.42],[s,u,[0,0,1]],STONE,mulS(brick,rnd(.95,1.3)),.9,.03)}for(const s of [-1,1]){block([mid(z)+s*(HW-.12),1.45,z],[.3,2.9,.44],X,STONE,mulS(brick,rnd(1,1.2)),.8,.03);block([mid(z)+s*(HW-.14),2.86,z],[.42,.14,.56],X,STONE,mulS(brick,1.35),.9,.02)}}
  P.cross(4.6,-HW-.3,HW+.3,0,5.6,-1,STONE,mulS(brick,.8));
  // the gate behind the player: closed for the night
  for(const s of [-1,1])for(let k=0;k<4;k++)block([mid(4.5)+s*(.18+k*.33),1.3,4.5],[.32,2.6,.09],X,WOOD,mulS([.62,.45,.32],rnd(.85,1.1)),.8,.01);for(const y of [.4,1.3,2.2])block([mid(4.5),y,4.43],[2.7,.09,.03],X,IRON,[1,1,1],.9,.008);
  /* Shops. A few are open to look at, the others have shutters */
  const shut=f=>{for(let k=0;k<9;k++)block(f.at(1.5+2.7*(k+.5)/9,1.05,-.3),[.29,2.1,.05],f.ax,WOOD,mulS([.56,.43,.33],rnd(.8,1.15)),.75,.008);for(const y of [.35,1.5])block(f.at(2.85,y,-.26),[2.6,.08,.03],f.ax,IRON,[1,1,1],.9,.006);block(f.at(2.85,1.05,-.24),[.16,.2,.06],f.ax,IRON,[1.8,1.5,1.1],.95,.015)};
  const shelf=(f,y)=>block(f.at(2.85,y,-.9),[2.6,.04,.42],f.ax,WOOD,[.55,.42,.32],.8,.01),pot=(p,s,t)=>lathe(p,[[0,0],[.13,0],[.17,.05],[.18,.16],[.12,.24],[.1,.27],[.13,.3]].map(([a,b])=>[a*s,b*s]),IRON,t,1,18),copper=[3.4,1.7,.85],brass=[3,2.3,1];
  const sack=(p,s,t)=>{lathe(p,[[.0,.0],[.2,.0],[.25,.12],[.25,.4],[.27,.46],[.24,.47]].map(([a,b])=>[a*s,b*s]),CLAY,[.72,.6,.44],.85,16);lathe(add(p,[0,.42*s,0]),[[.24,0],[.17,.08],[.08,.14],[0,.16]].map(([a,b])=>[a*s,b*s]),CLAY,t,1,16)};
  for(const k of ['0L','1R','3R','4L','5L','5R'])shut(F[k]);
  // bay 1 left: spice and the stone basin with its dripping tap
  {const f=F['1L'];shelf(f,1.15);shelf(f,1.6);[[.9,.3,.08],[.75,.55,.1],[.5,.14,.06],[.45,.42,.14],[.85,.7,.45]].forEach((t,i)=>sack(f.at(1.85+i*.5,.02,-.55-.12*(i%2)),.95,t));for(let i=0;i<7;i++)pot(f.at(1.75+i*.36,i%2?1.17:1.62,-.9),.75,i%3?brass:copper)}
  // bay 2 right: the tea seller's samovar
  {const f=F['2R'];block(f.at(2.85,.45,-.5),[2.3,.07,.7],f.ax,WOOD,[.66,.48,.35],.95,.015);for(const a of [1.85,3.85])block(f.at(a,.22,-.5),[.08,.44,.6],f.ax,WOOD,[.6,.44,.33],.8,.01);const c=f.at(2.85,.49,-.5);lathe(c,[[.13,0],[.15,.02],[.08,.07],[.09,.12],[.2,.2],[.22,.4],[.18,.52],[.12,.56],[.13,.6],[.07,.64],[.06,.72],[.1,.74],[.1,.8],[0,.84]],IRON,brass,1,24);tube([add(c,mulS(f.ax[2],.2),[0,.24,0]),add(c,mulS(f.ax[2],.31),[0,.24,0]),add(c,mulS(f.ax[2],.32),[0,.19,0])],.014,IRON,brass,1,6);for(let i=0;i<7;i++){const q=f.at(1.95+i*.3+(i>2?.25:0),.49,-.3-.08*(i%2));lathe(q,[[.045,0],[.05,.008],[.022,.012]],CLAY,[1.1,1,.9],1,12);lathe(q,[[.018,.012],[.027,.04],[.022,.06],[.03,.09]],IRON,[2.4,1.2,.5],1,10)}shelf(f,1.55);for(let i=0;i<6;i++)pot(f.at(1.8+i*.42,1.57,-.9),.6,brass)}
  // bay 2 left: copper, bay 3 left: cloth rolls
  {const f=F['2L'];shelf(f,.75);shelf(f,1.25);for(let i=0;i<12;i++)pot(f.at(1.75+(i%6)*.43,i<6?.77:1.27,-.85),rnd(.75,1.15),i%2?copper:brass);for(let i=0;i<5;i++)lathe(f.at(1.9+i*.48,1.95,-.3),[[0,0],[.13,.03],[.17,.09],[.16,.1]],IRON,copper,1,18,[f.ax[0],f.ax[2],mulS(Y,-1)])}
  {const f=F['3L'];for(let j=0;j<3;j++)for(let i=0;i<7;i++)tube([f.at(1.72+i*.37,.18+j*.3,-.95),f.at(1.72+i*.37,.18+j*.3,-.2)],.14,CLAY,[[.55,.13,.1],[.12,.28,.42],[.7,.5,.14],[.18,.36,.24],[.62,.58,.5]][(i+j*2)%5],.9,10)}
  // bay 4 right: carpets. The large one is blue, and that is a question later.
  {const f=F['4R'];P.hanging(f.at(2.85,2.02,-.35),f.ax[0],1.75,1.75,[.07,.15,.34],[.78,.66,.42]);P.hanging(f.at(1.72,1.9,-.22),f.ax[0],.6,1.3,[.45,.1,.07],[.75,.6,.35]);P.hanging(f.at(3.98,1.9,-.22),f.ax[0],.6,1.3,[.45,.1,.07],[.75,.6,.35]);for(let i=0;i<4;i++)tube([f.at(1.8,.12+i*.0,-.12+i*-.22),f.at(3.9,.12,-.12+i*-.22)],.11,CLAY,[[.5,.12,.08],[.1,.2,.35],[.6,.45,.2],[.42,.1,.09]][i],.85,10)}
  // basin under a tap
  {const z=-6.6,x=mid(z)-HW+.42;block([x,.34,z],[.7,.66,.8],X,STONE,[.95,.9,.8],.85,.05);block([x,.66,z],[.54,.03,.64],X,IRON,[.25,.3,.35],1,.005);tube([[x-.35,1.15,z],[x-.12,1.15,z],[x-.1,1.08,z]],.022,IRON,brass,1,7);solids.push([x,z,.44])}
  /* The dome room */
  {const c=[mid(zD),zD],N=8,h=3.3;for(let i=0;i<N;i++){const a0=i/N*6.28318+Math.PI/8,a1=(i+1)/N*6.28318+Math.PI/8,p=[c[0]+Math.cos(a0)*(R+.12),c[1]+Math.sin(a0)*(R+.12)],q=[c[0]+Math.cos(a1)*(R+.12),c[1]+Math.sin(a1)*(R+.12)],m=[(p[0]+q[0])/2-c[0],(p[1]+q[1])/2-c[1]],n=norm([-m[0],0,-m[1]]);if(m[1]>2.5)continue;for(let j=0;j<5;j++)for(let k=0;k<4;k++){const A=(u,v)=>[mix(p[0],q[0],u/4),v/5*h,mix(p[1],q[1],u/4)];quad([A(k,j),A(k+1,j),A(k+1,j+1),A(k,j+1)],n,[[k*.8,j*.66],[k*.8+.8,j*.66],[k*.8+.8,j*.66+.66],[k*.8,j*.66+.66]],STONE,brick,j?1:.6)}
    const T=norm([q[0]-p[0],0,q[1]-p[1]]),o=[(p[0]+q[0])/2+n[0]*.12,0,(p[1]+q[1])/2+n[2]*.12];block([o[0],1.15,o[2]],[1.5,2.0,.1],[T,Y,n],PLASTER,[.5,.38,.3],.6,.03);for(let k=0;k<9;k++){const g=Math.PI*(k+.5)/9;block(add(o,mulS(T,Math.cos(g)*.86),[0,1.75+Math.sin(g)*.7,0]),[.3,.22,.2],[add(mulS(T,-Math.sin(g)),[0,Math.cos(g),0]),add(mulS(T,Math.cos(g)),[0,Math.sin(g),0]),n],STONE,mulS(brick,rnd(1,1.3)),.9,.03)}}
   P.cross(-29.92,-R-.4,R+.4,0,6.4,-1,STONE,mulS(brick,.95),HW-.1,4.6);
   const V=12,U=32,rr=j=>(R+.35)*Math.cos(j/V*1.34),yy=j=>h+3.4*Math.sin(j/V*1.34);for(let j=0;j<V;j++)for(let i=0;i<U;i++){const a=i/U*6.28318,b=(i+1)/U*6.28318,pt=(g,k)=>[c[0]+Math.cos(g)*rr(k),yy(k),c[1]+Math.sin(g)*rr(k)],n=(g,k)=>norm([-Math.cos(g)*rr(k),-(yy(k)-h)*1.1-.2,-Math.sin(g)*rr(k)]);quad([pt(a,j),pt(b,j),pt(b,j+1),pt(a,j+1)],[n(a,j),n(b,j),n(b,j+1),n(a,j+1)],[[a*3.5,j*.44],[b*3.5,j*.44],[b*3.5,j*.44+.44],[a*3.5,j*.44+.44]],STONE,mulS(brick,(i%4<2)===(j%4<2)?1.15:.86),.9)}
   for(let i=0;i<24;i++){const g=i/24*6.28318,u=[Math.cos(g),0,Math.sin(g)];block([c[0]+u[0]*(R+.12),h,c[1]+u[2]*(R+.12)],[1.1,.18,.3],[[-u[2],0,u[0]],Y,u],STONE,mulS(brick,1.3),.9,.03)}
   // teahouse: a low bench with a red rug along the far wall, a small table
   block([c[0],.3,-37.2],[3.1,.5,.7],X,WOOD,[.55,.4,.3],.85,.02);P.rug(c[0],.565,-37.2,3,.66,[.5,.09,.06],[.72,.52,.25],0);solids.push([c[0]-1.1,-37.2,.42],[c[0]-.4,-37.2,.42],[c[0]+.4,-37.2,.42],[c[0]+1.1,-37.2,.42]);lathe([c[0]+2,0,-36.1],[[.2,0],[.05,.04],[.04,.5],[.3,.52],[.3,.55],[0,.55]],WOOD,[.7,.5,.36],.9,20);solids.push([c[0]+2,-36.1,.3])}
  G.add({name:'bazaar',...B.done()});
  // the great lamp comes down on its chain as the keys are found
  const ch=builder(5);ch.tube([[0,0,0],[0,4,0]],.016,IRON,[1.6,1.4,1.1],1,6);const chain=G.add({name:'chain',...ch.done(),m:null}),low=S=>5.3-.75*S.keysShown;
  const E=(b,side,y=2.3)=>{const z=4.6-b*5.75-2.88;return [mid(z)+side*(HW-.35),y,z]},L=lamps(G,[{id:'gate',at:[mid(-1)+.1,3.35,-1.1],size:1.3,kind:'hang',r:14,k:10,drop:1.2},{id:'water',at:E(1,-1),size:1,r:9,k:4.6},{id:'tea',at:E(2,1),size:1,r:9,k:4.6},{id:'carpet',at:E(4,1),size:1,r:9,k:4.6},{id:'dome',at:[mid(zD),5.3,zD],size:2.5,kind:'hang',r:19,k:24,drop:1.4,see:20,move:S=>[mid(zD),low(S),zD]}]);
  const arms=builder(9);for(const [b,s] of [[1,-1],[2,1],[4,1]]){const p=E(b,s);arms.tube([[p[0]+s*.34,p[1]+.3,p[2]],[p[0]+s*.1,p[1]+.44,p[2]],[p[0],p[1]+.3,p[2]]],.013,IRON,[1.5,1.3,1.1],1,6)}arms.tube([[mid(-1)+.1,5.2,-1.1],[mid(-1)+.1,3.7,-1.1]],.01,IRON,[1.4,1.2,1],1,6);G.add({name:'arms',...arms.done()});
  return {light(t,still,night){const S=night.s,o=L(t,still,night);chain.m=at4(mid(zD),low(S)+.62,zD);return {...o,env:{air:[.014+.0012*o.heat,.014+.0007*o.heat,.018+.0003*o.heat],fog:.03,skyTop:[.014+.006*o.heat,.013+.0034*o.heat,.016+.0015*o.heat],skyLow:[.02+.0125*o.heat,.016+.007*o.heat,.014+.003*o.heat],wet:.5,rain:0,exposure:1.95}}}};
 }
 return {id:'bazaar',start:[mid(2.4),2.4],...C,roof:()=>.9,rainK:.45,build};
})();

/* ========== 3. The long stairs: three flights between a cliff of houses and the open air ========== */
const stairs=(()=>{
 const solids=[],HW=1.9,mid=z=>.5*Math.sin(z*.09+.5),FL=[[-3,-8.4,12],[-12.2,-18.5,14],[-22.3,-30.4,18]],C=course({mid,wide:HW,back:4.6,end:-35.6,flights:FL,solids,cam:z=>HW+.5,deep:1.4}),{rise}=C;
 function build(G){
  solids.length=0;const B=builder(33),{rnd,quad,block,lathe,tube}=B,P=pieces(B,C),{front,jar,pot}=kit(B,{mid,rise,solids,wide:HW});
  P.floor(6,-3,HW+.3);P.floor(-8.4,-12.2,HW+.3);P.floor(-18.5,-22.3,HW+.3);P.floor(-30.4,-37,HW+1.2,STREET,[1,1,1],1,12);for(const f of FL)P.steps(f,HW+.1);
  // left: houses stacked up the hill. Each keeps its own floor height.
  const top=rise(-40),H=[[6,-3,0,5.6,[{a:1.2,w:1.05,y:.1,h:2.15,kind:'door',arch:1,paint:[.36,.52,.38]},{a:4.3,w:.85,y:1.5,h:1.15,kind:'win',lit:dim,on:1,bars:1}]],[-3,-8.4,0,7.4,[{a:2.2,w:.8,y:3.9,h:1.1,kind:'win',lit:warm,on:1}]],[-8.4,-12.2,rise(-9),5.2,[{a:.9,w:1.05,y:.1,h:2.15,kind:'door',arch:.8,paint:[.72,.36,.26]},{a:2.6,w:.8,y:1.5,h:1.1,kind:'win',lit:dim,on:2}]],[-12.2,-18.5,rise(-9),7.6,[{a:2.6,w:.85,y:4.2,h:1.1,kind:'win',lit:warm,on:2}]],[-18.5,-22.3,rise(-19),5.4,[{a:1.4,w:1.1,y:.1,h:2.2,kind:'door',arch:1,paint:[.34,.55,.62]}]],[-22.3,-30.4,rise(-19),8.2,[{a:3.4,w:.85,y:4.9,h:1.1,kind:'win',lit:warm,on:3}]],[-30.4,-37,top,4.6,[{a:1.2,w:.85,y:1.5,h:1.15,kind:'win',lit:dim,on:3}]]];
  for(const [z0,z1,y,h,holes] of H){const K=kit({...B,quad:(p,...a)=>quad(p.map(q=>[q[0],q[1]+y,q[2]]),...a),block:(c,...a)=>block([c[0],c[1]+y,c[2]],...a),lathe:(c,...a)=>lathe([c[0],c[1]+y,c[2]],...a),tube:(ps,...a)=>tube(ps.map(q=>[q[0],q[1]+y,q[2]]),...a)},{mid,rise,solids,wide:HW});K.front(-1,z0,z1,rnd(-.02,.12),h,2.1,holes,mulS([1,.97,.92],rnd(.92,1.06)))}
  // right: a low wall, and beyond it the air above the town
  for(let z=5.6;z>-37;z-=.62){const y=rise(z-.3),x=mid(z)+HW+.16;block([x,y+.38,z-.31],[.34,.95,.6],X,STONE,mulS([.95,.92,.85],rnd(.82,1.12)),.8,.04);block([x,y+.9,z-.31],[.44,.12,.64],X,STONE,mulS([1.05,1,.93],rnd(.9,1.1)),.95,.03)}
  for(let z=6;z>-37;z-=1.4){const y=rise(z-.7);quad([[mid(z)+HW+.34,y-9,z],[mid(z-1.4)+HW+.34,y-9,z-1.4],[mid(z-1.4)+HW+.34,y+.4,z-1.4],[mid(z)+HW+.34,y+.4,z]],[1,0,0],[[z,0],[z-1.4,0],[z-1.4,9],[z,9]],STONE,[.9,.87,.8],.8)}
  // the town below: its windows come on with every lamp
  const T=[];for(let i=0;i<46;i++){const x=rnd(9,46),z=rnd(8,-62),h=rnd(2.6,6);T.push([x,-9+rnd(0,2.2)+(x-9)*-.03,z,rnd(3,6),h,1+i%5])}for(let i=0;i<74;i++){const z=-46-Math.floor(i/15)*6.5-rnd(0,3);T.push([-34+(i%15)*4.9+rnd(-1.4,1.4),top-7.5+(-46-z)*.34,z,rnd(3,4.8),rnd(4.2,6.6),1+(i*7)%5])}P.town(T);for(let x=-60;x<60;x+=6)quad([[x,top-13,-37.5],[x+6,top-13,-37.5],[x+6,top+4,-90],[x,top+4,-90]],norm([0,1,.35]),[[x,0],[x+6,0],[x+6,50],[x,50]],STONE,[.3,.32,.3],.8);P.hills(-88,2,30,-90,90,60,[.25,.3,.36],2);
  // the gate at the top
  const c=mid(-31.6),y=top;for(const s of [-1,1])block([c+s*1.5,y+1.45,-31.6],[.66,2.9,.66],X,STONE,[1,.96,.9],.85,.04);for(let k=0;k<13;k++){const g=Math.PI*(k+.5)/13,u=[Math.cos(g),Math.sin(g),0];block([c+u[0]*1.38,y+2.5+u[1]*1.38,-31.6],[.33,.5,.68],[[-u[1],u[0],0],u,[0,0,1]],STONE,mulS([1.02,.98,.92],rnd(.85,1.1)),.95,.03)}tube([[c,y+3.7,-31.6],[c,y+3.1,-31.6]],.012,IRON,[1.5,1.3,1],1,6);
  // the bench with a view
  block([mid(-34)+.2,y+.42,-34.9],[1.7,.06,.42],X,WOOD,[.75,.62,.5],.95,.014);for(const s of [-.65,.65])block([mid(-34)+.2+s,y+.2,-34.9],[.08,.42,.36],X,WOOD,[.6,.5,.42],.8,.01);solids.push([mid(-34)-.3,-34.9,.3],[mid(-34)+.2,-34.9,.3],[mid(-34)+.7,-34.9,.3]);for(let x=-HW-1;x<HW+1.1;x+=.62)block([mid(-36)+x,y+.35,-36.4],[.6,.85,.34],X,STONE,mulS([.95,.92,.85],rnd(.85,1.1)),.85,.04);
  jar(mid(-10)-1.45,-11.4,1.05);jar(mid(-20)+1.45,-19.2,.95,[.62,.38,.27]);
  {const pt=(x,z,s)=>{const q=rise(z);lathe([x,q,z],[[.1,0],[.15,.22],[.165,.23],[.165,.27],[.14,.27],[0,.24]].map(([a,b])=>[a*s,b*s]),CLAY,[.7,.38,.25],.85,18);for(let k=0;k<34;k++){const g=rnd(6.28),l=rnd(.14,.4)*s,t=rnd(.35,1.1),b=[x,q+.25*s,z],d=[Math.cos(g)*Math.sin(t),Math.cos(t),Math.sin(g)*Math.sin(t)],w=norm(cross(d,[.3,.2,-.9])),n=norm(add(d,Y));for(const o of [1,-1])quad([b,add(b,mulS(d,l*.55),mulS(w,.016)),add(b,mulS(d,l)),add(b,mulS(d,l*.55),mulS(w,-.016))],mulS(n,o),[[0,0],[.05,.1],[0,.2],[-.05,.1]],CLAY,mulS([.24,.38,.16],rnd(.7,1.4)),.9,mulS(n,o))}solids.push([x,z,.16*s])};pt(mid(1)+1.5,.7,1.1);pt(mid(-9)+1.5,-8.9,1);pt(mid(-31)-1.55,-33,1.2);pt(mid(-20)-1.5,-21.8,1)}
  G.add({name:'stairs',...B.done()});
  const side=(z,h)=>[mid(z)+HW-.1,rise(z)+h,z],ps=[side(1.2,2.5),side(-10.6,2.5),side(-20.6,2.5)],pb=builder(4),Q=pieces(pb,C);ps.forEach(p=>{Q.post(p[0]+.3,p[1]-2.5,p[2],2.42,-1);});G.add({name:'posts',...pb.done()});
  const L=lamps(G,[{id:'foot',at:ps[0],size:1.1,r:10,k:3.2},{id:'one',at:ps[1],size:1.1,r:10,k:3.2},{id:'two',at:ps[2],size:1.1,r:10,k:3.2},{id:'arch',at:[c,y+2.82,-31.6],size:1.7,kind:'hang',r:15,k:10,drop:.9,see:20}]);
  return {light(t,still,night){const S=night.s,o=L(t,still,night),v=S.view||0;return {...o,env:{air:[mix(.022,.013,v),mix(.032,.022,v),mix(.045,.036,v)],fog:mix(.072,.016,v),skyTop:[.02,.036,.062],skyLow:[.026,.038,.054],wet:1,rain:mix(.5,.12,v),exposure:1.75},bankWide:3}}};
 }
 return {id:'stairs',start:[mid(3),3],...C,river:()=>.12,rainK:.5,build};
})();

/* ========== 4. The bridge: broken stone arches over black water ========== */
const GAPS=[-5.2,-10.6,-16,-21.4],GAP=1.7;
const bridge=(()=>{
 const solids=[],HW=1.35,Y0=2.15,mid=z=>.25*Math.sin(z*.11),hump=z=>z>-1||z<-26?0:.75*Math.sin(Math.PI*(z+1)/-25)**2,wide=z=>z>-1?2.4:z<-26?3.2:HW,C=course({mid,wide,back:4.6,end:-33.4,solids,cam:z=>wide(z)+1.1,deep:1.5}),g=z=>Y0+hump(z);
 C.rise=g;C.ground=(x,z)=>g(z);
 function build(G){
  solids.length=0;const B=builder(44),{rnd,quad,block,lathe,tube}=B,P=pieces(B,{mid,rise:g}),inGap=z=>GAPS.some(a=>Math.abs(z-a)<GAP/2);
  // water: one sheet, still dark, full of every lamp above it
  for(let x=-44;x<44;x+=4)for(let z=14;z>-60;z-=4)quad([[x,0,z],[x+4,0,z],[x+4,0,z-4],[x,0,z-4]],Y,[[x,z],[x+4,z],[x+4,z-4],[x,z-4]],STREET,[1,1,1],2);
  // banks
  const bank=(z0,z1,half)=>{for(let z=z0;z>z1+.01;z-=.9)for(let i=-9;i<9;i++){const a=i*.9,b=a+.9,h=(x,zz)=>{const e=Math.max(0,Math.abs(x)-half),f=z1<-20?Math.max(0,zz+26.4):Math.max(0,-.9-zz);return Y0-.01-e*.12-Math.max(0,e-1)*.55-f*1.2+.05*Math.sin(x*2+zz)*Math.min(1,e)},q=[[a,z],[b,z],[b,z-.9],[a,z-.9]].map(([x,zz])=>[mid(zz)+x,h(x,zz),zz]);quad(q,norm([Math.sign(a+.45)*Math.max(0,Math.abs(a)-half)*.2,1,0]),q.map(p=>[p[0],p[2]]),STREET,Math.abs(a+.45)<half?[1,1,1]:[.55,.62,.42],.9)}};bank(6.2,-1.9,2.4);bank(-25.4,-36.2,3.2);
  // deck and parapets, with the gaps left out
  for(let z=-.8;z>-26.3;z-=.45){const zz=z-.225,y=g(zz);if(!inGap(zz))for(let s=0;s<4;s++)block([mid(zz)-HW+.02+(s+.5)*HW/2+rnd(-.01,.01),y-.14,zz],[HW/2-.014,.3,.44],X,STONE,mulS([.92,.89,.83],rnd(.82,1.14)),.9,.03);
   if(!GAPS.some(a=>Math.abs(zz-a)<GAP/2+.1))for(const s of [-1,1]){block([mid(zz)+s*(HW+.17),y+.06,zz],[.32,.5,.44],X,STONE,mulS([.92,.9,.84],rnd(.8,1.12)),.85,.05);block([mid(zz)+s*(HW+.17),y+.36,zz],[.42,.12,.46],X,STONE,mulS([1.05,1,.94],rnd(.9,1.1)),.95,.035)}}
  // piers and arches under the deck, seen in the reflection
  const PZ=[-2.4,-7.9,-13.3,-18.7,-24.6];for(const z of PZ)for(let y=-.2;y<g(z)-.2;y+=.46)for(let s=0;s<4;s++)for(const d of [-.62,.0,.62])if(s===0||s===3||d!==0)block([mid(z)-HW-.1+(s+.5)*(HW+.1)/2,y+.23,z+d],[(HW+.1)/2-.015,.45,.61],X,STONE,mulS([.8,.78,.72],rnd(.75,1.15)),.8,.04);
  for(let i=0;i<PZ.length-1;i++){const a=PZ[i]-.9,b=PZ[i+1]+.9;for(const s of [-1,1])for(let k=0;k<13;k++){const t=(k+.5)/13,z=mix(a,b,t);if(inGap(z))continue;const yy=.25+Math.sin(Math.PI*t)*(g(z)-.75);block([mid(z)+s*(HW+.06),yy+.1,z],[.4,.42,.36],[[1,0,0],norm([0,1,-Math.cos(Math.PI*t)*.9]),norm([0,Math.cos(Math.PI*t)*.9,1])],STONE,mulS([.95,.92,.86],rnd(.8,1.15)),.85,.04);for(let y=yy+.4;y<g(z)-.3;y+=.4)block([mid(z)+s*(HW+.04),y+.12,z],[.3,.4,.37],X,STONE,mulS([.82,.8,.74],rnd(.8,1.15)),.8,.03)}}
  for(const a of GAPS)for(const s of [-1,1])for(let k=0;k<5;k++)P.rock(mid(a)+rnd(-1.2,1.2),g(a)-.3-k*.07,a+s*(GAP/2+.04),.24,[.85,.82,.76]);
  // willow on the far bank, reeds, the two towns
  {const x=mid(-30)+2.9,z=-30.2;tube([[x,Y0-.4,z],[x-.1,Y0+1,z+.1],[x-.35,Y0+2.1,z],[x-.3,Y0+3.2,z-.1]],.2,WOOD,[.55,.5,.44],.8,10);for(let k=0;k<15;k++){const a=k/15*6.28+rnd(.3),l=rnd(1.1,2.1),b=[x-.3,Y0+rnd(2.3,3.3),z-.05],m=add(b,[Math.cos(a)*l*.55,.75,Math.sin(a)*l*.55]),e=add(b,[Math.cos(a)*l,.35,Math.sin(a)*l]);tube([b,m,e],.035,WOOD,[.5,.46,.4],.8,5);for(let j=0;j<11;j++){const t=j/10,p=add(mulS(m,1-t),mulS(e,t),[rnd(-.25,.25),0,rnd(-.25,.25)]),h=rnd(1.1,2.1);for(let q=0;q<7;q++){const c=add(p,[.05*Math.sin(q+j),-h*q/7,.05*Math.cos(q*2)]),d=norm([rnd(-1,1),-.9,rnd(-1,1)]),w=norm(cross(d,[.3,.1,1])),n=norm(cross(d,w));for(const o of [1,-1])quad([c,add(c,mulS(d,.11),mulS(w,.02)),add(c,mulS(d,.24)),add(c,mulS(d,.11),mulS(w,-.02))],mulS(n,o),[[0,0],[.1,.1],[0,.2],[-.1,.1]],CLAY,mulS([.3,.4,.17],rnd(.7,1.5)),.9,mulS(n,o))}}}solids.push([x-.1,z,.3])}
  for(let k=0;k<70;k++){const far=k%2,x=rnd(-7,7),z=far?-25.2+rnd(-.5,.5):-1.9+rnd(-.5,.5);if(Math.abs(x)<2.4)continue;const h=rnd(.7,1.5);for(let j=0;j<3;j++){const a=rnd(6.28),b=[x+rnd(-.15,.15),-.05,z+rnd(-.15,.15)],e=add(b,[Math.cos(a)*.2,h,Math.sin(a)*.2]),w=[.014,0,.006];for(const o of [1,-1])quad([sub(b,w),add(b,w),add(e,mulS(w,.2)),sub(e,mulS(w,.2))],[0,.25*o,o],[[0,0],[.03,0],[.03,h],[0,h]],CLAY,mulS([.36,.4,.2],rnd(.7,1.3)),.9,[0,0,o])}}
  const T=[];for(let i=0;i<15;i++)T.push([-22+i*3.4+rnd(-.8,.8),Y0-.6+Math.abs(i-7)*.1,-44-rnd(0,9),rnd(3,4.4),rnd(3,6.5),1+i%5]);P.town(T);P.hills(-78,0,17,-90,90,60,[.24,.29,.35],4);P.hills(-64,-2,9,-90,90,50,[.2,.25,.25],9);
  G.add({name:'bridge',...B.done()});
  // planks: each lies out of sight until its thought has been looked at
  const planks=GAPS.map((a,i)=>{const b=builder(60+i);for(let k=0;k<6;k++)b.block([0,-.04,(k-2.5)*GAP/5.6],[HW*2+.1,.08,GAP/5.6-.02],X,WOOD,mulS([.95,.72,.52],b.rnd(.85,1.15)),.95,.012);for(const s of [-.9,.9])b.block([s,-.13,0],[.14,.12,GAP+.5],X,WOOD,[.6,.45,.34],.8,.012);return G.add({name:'plank'+i,...b.done(),m:null,hide:true})});
  const side=(z,s)=>[mid(z)+s*(HW-.02),g(z)+2.35,z],ps=[[mid(1)-1.9,Y0+2.35,.9,-1],[...side(-8,1),1],[...side(-18.8,-1),-1]],pb=builder(4),Q=pieces(pb,{mid,rise:g});ps.forEach(([x,y,z,s])=>Q.post(x+s*.3,y-2.35-(Math.abs(z)>5?-.55:0),z,Math.abs(z)>5?1.72:2.27,-s));
  const W=[mid(-29)+1.55,Y0+2.5,-29.4];Q.post(W[0]+.3,Y0,W[2],2.42,-1);G.add({name:'posts',...pb.done()});
  const L=lamps(G,[{id:'bank',at:ps[0].slice(0,3),size:1.1,r:10,k:3.2},{id:'pier',at:ps[1].slice(0,3),size:1.05,r:10,k:3},{id:'middle',at:ps[2].slice(0,3),size:1.05,r:10,k:3},{id:'willow',at:W,size:1.5,r:14,k:5.5,see:20}]);
  return {light(t,still,night){const S=night.s,o=L(t,still,night);planks.forEach((m,i)=>{const k=S.planks[i],u=1-k;m.hide=k<=0;m.m=at4(mid(GAPS[i]),g(GAPS[i])+.0+u*u*1.6-.06*Math.sin(Math.min(1,k)*Math.PI*3)*u,GAPS[i],u*.35,u*-.2)});return {...o,env:{air:[.012,.022,.034],fog:.032,skyTop:[.02,.036,.062],skyLow:[.022,.034,.05],wet:1,rain:1,exposure:1.8}}}};
 }
 return {id:'bridge',start:[mid(3),3],...C,river:z=>.55+.45*smooth(3,-4,z)*(1-smooth(-24,-31,z)),build,ground:C.ground,rise:g};
})();

/* ========== 5. The quiet house: four rooms, one warm at a time ========== */
const house=(()=>{
 const solids=[],gates=[[-2.2,-2.6,.56],[-8.6,-9,.56],[-16,-16.4,.56]],wide=z=>z>-2.4?1.45:z>-8.8?2.45:z>-16.2?2.75:2.35,C=course({wide,back:2.6,end:-21.6,gates,solids,cam:wide,deep:.15}),H=2.75;
 function build(G){
  solids.length=0;const B=builder(55),{rnd,quad,block,lathe,tube}=B,P=pieces(B,C),wallT=[.92,.84,.72],wood=[.62,.45,.33];
  const rooms=[[2.9,-2.2,1.45,[.95,.86,.72]],[-2.6,-8.6,2.45,[.9,.86,.76]],[-9,-16,2.75,[.84,.72,.62]],[-16.4,-22,2.35,[.72,.76,.8]]];
  rooms.forEach(([a,b,w,t],i)=>{for(const s of [-1,1])P.wall(s,a,b,w,0,H,PLASTER,t);P.cross(a,-w,w,0,H,-1,PLASTER,t,i?.56:0,2.1);P.cross(b,-w,w,0,H,1,PLASTER,t,i<3?.56:0,2.1);
   for(let z=a;z>b+.01;z-=.24)for(let k=0;k<Math.ceil(w*2/1.6);k++){const x0=-w+k*1.6,x1=Math.min(w,x0+1.58);if(x1-x0>.1)quad([[x0,0,z],[x1,0,z],[x1,0,z-.235],[x0,0,z-.235]],Y,[[x0,z],[x1,z],[x1,z-.235],[x0,z-.235]],WOOD,mulS(wood,rnd(.75,1.1)),[.8,.8,.8,.8])}
   quad([[-w,-.012,a],[w,-.012,a],[w,-.012,b],[-w,-.012,b]],Y,[[0,0],[1,0],[1,1],[0,1]],WOOD,[.12,.1,.08],.5);quad([[-w,H,a],[w,H,a],[w,H,b],[-w,H,b]],[0,-1,0],[[-w,a],[w,a],[w,b],[-w,b]],PLASTER,mulS(t,.8),.7);for(let z=a-.5;z>b+.2;z-=1.05)tube([[-w,H-.09,z],[w,H-.09,z]],.085,WOOD,[.5,.37,.28],.7,8);
   for(const s of [-1,1])block([s*(w-.012),.07,(a+b)/2],[.03,.14,a-b],X,WOOD,[.5,.37,.28],.7,.006)});
  for(const [a,b,h] of gates)P.frame(a,b,h,2.1);
  // front door, coats on hooks, shoes: someone lives here
  {for(let k=0;k<6;k++)block([-.48+k*.19,1.02,2.86],[.18,2.04,.05],X,WOOD,mulS([.4,.52,.48],rnd(.85,1.1)),.85,.008);block([-.46,1.0,2.8],[.05,.12,.06],X,IRON,[2,1.6,1],1,.01);block([1.42,1.72,.9],[.04,.1,1.5],X,WOOD,wood,.9,.01);[[1.4,[.3,.13,.16]],[.9,[.22,.27,.33]],[.45,[.38,.3,.2]]].forEach(([z,c])=>{lathe([1.3,.72,z],[[.13,0],[.14,.3],[.12,.7],[.07,.95],[0,1]],CLAY,c,.85,12)});for(const [x,z] of [[1.22,1.6],[1.22,1.35],[1.2,.6]])block([x,.05,z],[.27,.1,.1],X,CLAY,[.14,.09,.07],.9,.035)}
  const table=(x,z,w,d,h)=>{block([x,h,z],[w,.05,d],X,WOOD,[.78,.58,.42],1,.012);for(const a of [-1,1])for(const b of [-1,1])block([x+a*(w/2-.06),h/2,z+b*(d/2-.06)],[.055,h,.055],X,WOOD,[.66,.48,.35],.8,.008)},chair=(x,z,a)=>{const t=turned(a),p=(q)=>add([x,0,z],mulS(t[0],q[0]),[0,q[1],0],mulS(t[2],q[2]));block(p([0,.45,0]),[.42,.045,.42],t,WOOD,[.66,.47,.34],.95,.012);for(const u of [-.17,.17])for(const v of [-.17,.17])block(p([u,v>0?.45:.22,v]),[.04,v>0?.95:.45,.04],t,WOOD,[.6,.43,.32],.85,.008);for(const y of [.68,.84])block(p([0,y,.17]),[.36,.07,.025],t,WOOD,[.66,.47,.34],.95,.008)};
  const cup=(x,y,z,c=[1.1,1.05,.95])=>lathe([x,y,z],[[.025,0],[.035,.01],[.04,.07],[.034,.07],[0,.02]],CLAY,c,1,12);
  // hall: small table with the first lamp
  table(-1.08,-.2,.5,.7,.78);solids.push([-1.08,-.2,.36]);P.rug(0,.006,.3,1.3,2.6,[.42,.1,.07],[.68,.5,.28]);
  // kitchen: iron stove on the left, shelves, sink on the right under a small window
  {const x=-1.95,z=-5.4;block([x,.55,z],[.72,.62,.86],X,IRON,[1,1,1],.9,.05);block([x,.9,z],[.8,.06,.94],X,IRON,[1.3,1.3,1.3],1,.02);for(const a of [-.26,.26])for(const b of [-.32,.32])tube([[x+a,0,z+b],[x+a,.25,z+b]],.03,IRON,[1,1,1],.8,6);tube([[x-.2,.9,z-.2],[x-.2,H+.1,z-.2]],.08,IRON,[1.1,1.1,1.1],.9,12);block([x+.365,.55,z],[.03,.34,.46],X,IRON,[1.5,1.5,1.5],1,.01);lathe([x+.08,.93,z+.16],[[.13,0],[.16,.03],[.16,.14],[.08,.2],[.03,.21],[.03,.24],[0,.25]],IRON,[2.6,1.5,.9],1,20);solids.push([x,z,.52],[x,z-.35,.45],[x,z+.35,.45]);
   for(let k=0;k<9;k++)tube([[x+rnd(-.2,.25),.06+k%3*.1,z+.72+rnd(0,.3)],[x+rnd(-.2,.25),.07+k%3*.1,z+1.15]],.045,WOOD,mulS([.7,.52,.38],rnd(.8,1.1)),.8,7);solids.push([x,z+.95,.3]);
   block([2.1,.45,-5.3],[.64,.9,2.3],X,WOOD,[.66,.52,.4],.8,.02);block([2.08,.92,-5.3],[.72,.05,2.4],X,STONE,[1,.97,.9],1,.02);block([2.08,.93,-5.2],[.42,.05,.6],X,IRON,[.5,.5,.5],1,.02);for(const q of [-6.2,-5.3,-4.4])solids.push([2.12,q,.46]);
   for(const y of [1.5,1.9]){block([-2.3,y,-7.4],[.26,.035,1.7],X,WOOD,[.66,.48,.36],.9,.008);for(let k=0;k<7;k++)k%3===1?cup(-2.28,y+.018,-6.7-k*.24,[.35,.5,.62]):lathe([-2.28,y+.018,-6.7-k*.24],[[.05,0],[.06,.02],[.06,.13],[.045,.16],[.05,.18],[0,.18]],CLAY,[[.75,.5,.3],[.8,.75,.65],[.45,.55,.4]][k%3],1,12)}
   table(.0,-7.3,.01,.01,.02)}
  // a plant that wants water, sitting-room window with a curtain
  const win=(s,w,z,d,y,h,on)=>{const x=s*(w-.01);quad([[x,y,z-d/2],[x,y,z+d/2],[x,y+h,z+d/2],[x,y+h,z-d/2]],[-s,0,0],[[0,0],[d,0],[d,h],[0,h]],WINDOW,[.05,.085,.15],0);for(const q of [-.5,0,.5])block([x-s*.03,y+h/2,z+q*d],[.06,h+.06,.05],X,WOOD,[.75,.6,.48],.95,.008);for(const q of [0,.5,1])block([x-s*.03,y+q*h,z],[.06,.05,d+.06],X,WOOD,[.75,.6,.48],.95,.008)};
  win(1,2.45,-5.3,1.1,1.25,.95);win(-1,2.75,-12.4,1.5,1.05,1.2);
  // sitting room: a table with four chairs, a clock, a shelf of books, a sofa-bench
  {table(1.25,-12.6,1.25,1.5,.76);chair(1.25,-11.55,0);chair(1.25,-13.65,Math.PI);chair(.42,-12.6,-Math.PI/2);chair(2.1,-12.6,Math.PI/2);for(const [a,b] of [[1.25,-12.6],[1.25,-12.2],[1.25,-13],[.9,-12.6],[1.65,-12.6],[1.25,-11.55],[1.25,-13.65]])solids.push([a,b,.45]);P.rug(.9,.007,-12.5,3.1,3.6,[.08,.16,.3],[.72,.58,.36]);for(const [a,b] of [[.95,-12.2],[1.55,-12.95],[.95,-13]])cup(a,.786,b);lathe([1.25,.786,-12.55],[[.1,0],[.14,.04],[.15,.07],[.14,.07],[0,.02]],CLAY,[.75,.35,.2],1,18);
   block([2.58,1.0,-10.2],[.3,2,1.3],X,WOOD,[.5,.36,.27],.75,.015);for(let j=0;j<4;j++){block([2.5,.34+j*.44,-10.2],[.32,.03,1.24],X,WOOD,[.62,.45,.33],.9,.006);let z=-9.66;while(z>-10.72){const w=rnd(.03,.065),h=rnd(.24,.33);block([2.47,.36+j*.44+h/2,z],[.2,h,w],X,CLAY,[[.45,.12,.1],[.14,.25,.36],[.5,.42,.22],[.2,.33,.22],[.6,.55,.46]][Math.floor(rnd(5))%5],.95,.005);z-=w+.006}}solids.push([2.55,-9.8,.35],[2.55,-10.5,.35]);
   block([-2.3,.24,-14.2],[.8,.42,2.1],X,WOOD,[.55,.4,.3],.8,.02);block([-2.3,.5,-14.2],[.78,.14,2.06],X,CLAY,[.42,.16,.13],.95,.05);for(const z of [-13.5,-14.9])block([-2.55,.72,z],[.18,.4,.5],X,CLAY,[.66,.56,.4],.95,.07);solids.push([-2.3,-13.5,.48],[-2.3,-14.2,.48],[-2.3,-14.9,.48]);
   lathe([-2.35,.02,-11.1],[[.13,0],[.17,.2],[.18,.26],[.15,.26],[0,.22]],CLAY,[.7,.38,.25],.9,18);for(let k=0;k<42;k++){const a=rnd(6.28),l=rnd(.2,.55),e=rnd(.3,1.15),b=[-2.35,.24,-11.1],d=[Math.cos(a)*Math.sin(e),Math.cos(e),Math.sin(a)*Math.sin(e)],w=norm(cross(d,[.3,.2,-.9])),n=norm(add(d,Y)),q=[b,add(b,mulS(d,l*.55),mulS(w,.02)),add(b,mulS(d,l),[0,-.1*l,0]),add(b,mulS(d,l*.55),mulS(w,-.02))];for(const o of [1,-1])quad(q.map(p=>[Math.max(-2.72,p[0]),p[1],p[2]]),mulS(n,o),[[0,0],[.05,.1],[0,.2],[-.05,.1]],CLAY,mulS([.24,.38,.16],rnd(.6,1.3)),.9,mulS(n,o))}solids.push([-2.35,-11.1,.25])}
  // last room: a bed, a small desk with the letter, and the window over the street
  {block([-1.72,.28,-19.4],[1.15,.34,2.1],X,WOOD,[.5,.36,.27],.8,.02);block([-1.72,.52,-19.4],[1.1,.2,2.02],X,CLAY,[.6,.58,.54],.95,.07);block([-1.72,.6,-19.05],[1.16,.14,1.35],X,CLAY,[.2,.3,.42],.95,.06);block([-1.72,.68,-20.2],[.7,.14,.36],X,CLAY,[.8,.78,.72],1,.06);for(const z of [-18.6,-19.4,-20.2])solids.push([-1.72,z,.62]);
   table(1.9,-18.6,.66,1.1,.76);solids.push([1.9,-18.3,.38],[1.9,-18.9,.38]);block([1.82,.792,-18.6],[.21,.004,.3],turned(.15),CLAY,[1.3,1.25,1.1],1,.001);block([1.8,.79,-18.25],[.16,.004,.11],turned(-.3),CLAY,[1.2,1.1,.9],1,.001);
   const w=1.5,y=.95,h=1.35;for(const q of [-.5,0,.5])block([q*w,y+h/2,-21.95],[.05,h+.06,.07],X,WOOD,[.75,.6,.48],.95,.008);for(const q of [0,.5,1])block([0,y+q*h,-21.95],[w+.06,.05,.07],X,WOOD,[.75,.6,.48],.95,.008);block([0,y-.08,-21.84],[w+.3,.05,.34],X,WOOD,[.78,.6,.46],1,.012);for(const s of [-1,1])for(let k=0;k<5;k++)tube([[s*(w/2+.1+k*.06),2.45,-21.88],[s*(w/2+.13+k*.065),1.4,-21.85],[s*(w/2+.1+k*.06),.5,-21.87]],.035,CLAY,[.52,.16,.12],.9,7);tube([[-1.3,2.47,-21.86],[1.3,2.47,-21.86]],.014,IRON,[1.5,1.2,.9],1,6)}
  // the wall round that window, then the street outside with dark houses
  const B2=builder(70),P2=pieces(B2,C);P2.town([[-4.4,-3,-33,4.2,6.2,1],[.1,-3.2,-35,3.9,6.8,2],[4.3,-3,-33.5,4,6,3],[-8.6,-3,-37,4,7.5,4],[8.6,-3,-38,4.4,7,4],[2.3,-3,-43,4.6,9.6,5],[-3.1,-3,-44,4.8,9,5]]);G.add({name:'street outside',...B2.done()});
  const all=B.done();// cut the window out of the end wall
  {const V=all.v,I=all.i,keep=[];for(let k=0;k<I.length;k+=3){const c=[0,1,2].map(j=>[V[I[k+j]*13],V[I[k+j]*13+1],V[I[k+j]*13+2],V[I[k+j]*13+8]]);if(c.every(p=>Math.abs(p[2]+22)<.001&&p[3]===PLASTER))continue;keep.push(I[k],I[k+1],I[k+2])}all.i=new Uint32Array(keep)}
  {const b=builder(71),q=(x0,x1,y0,y1)=>{const n=Math.ceil((x1-x0)/.6),m=Math.ceil((y1-y0)/.6);for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=mix(x0,x1,i/n),c=mix(x0,x1,(i+1)/n),d=mix(y0,y1,j/m),e=mix(y0,y1,(j+1)/m);b.quad([[a,d,-22],[c,d,-22],[c,e,-22],[a,e,-22]],[0,0,1],[[a,d],[c,d],[c,e],[a,e]],PLASTER,[.72,.76,.8],.9)}};q(-2.35,-.75,0,H);q(.75,2.35,0,H);q(-.75,.75,0,.95);q(-.75,.75,2.3,H);G.add({name:'window wall',...b.done()})}
  G.add({name:'house',...all});
  const L=lamps(G,[{id:'hall',at:[-1.08,1.0,-.2],size:1,r:6.5,k:1.8},{id:'stove',at:[-1.5,.6,-5.4],bare:1,r:8,k:2.6,c:[1,.42,.13]},{id:'sitting',at:[.6,2.05,-12.4],size:1.15,kind:'hang',r:9,k:5,drop:.5},{id:'window',at:[0,1.16,-21.72],size:1.15,r:10,k:3.4}],[{at:[2.2,1.8,-5.3],r:5,c:[.25,.42,.8],power:()=>.5,calm:1,late:3},{at:[-2.4,1.7,-12.4],r:6,c:[.25,.42,.8],power:S=>.45+.6*(S.curtain||0),calm:1,late:3},{at:[0,1.9,-21.2],r:6.5,c:[.25,.42,.8],power:()=>.65,calm:1,late:3}]);
  const sit=builder(3);sit.tube([[.6,H,-12.4],[.6,2.35,-12.4]],.01,IRON,[1.5,1.3,1],1,6);G.add({name:'cord',...sit.done()});
  return {light(t,still,night){const o=L(t,still,night),h=Math.min(6,o.heat);return {...o,env:{air:[.01,.013,.018],fog:.016,skyTop:[.02+.007*h,.03+.0035*h,.046+.001*h],skyLow:[.022+.011*h,.026+.0055*h,.032+.0015*h],wet:0,rain:0,exposure:2.15}}}};
 }
 return {id:'house',start:[.2,1.7],...C,roof:()=>1,rainK:.35,build};
})();

/* ========== 6. The mountain tower: a ridge, a storm, one lamp too big for one person ========== */
const tower=(()=>{
 const solids=[],zT=-29,HW=1.7,R=4.6,mid=z=>.9*Math.sin(z*.11+.3)*smooth(-24,-14,z),FL=[[-2.4,-4.2,4],[-7.2,-10.35,7],[-14.2,-22.3,18]],wide=z=>z>-24.2?HW:Math.max(HW,Math.sqrt(Math.max(.1,R*R-(z-zT)**2))),C=course({mid,wide,back:4.2,end:-33,flights:FL,solids,cam:z=>wide(z)+1.3,deep:2}),{rise}=C,top=rise(-30);
 function build(G){
  solids.length=0;const B=builder(66),{rnd,quad,block,lathe,tube}=B,P=pieces(B,C),rockT=[.72,.72,.74];
  for(const [a,b] of [[6,-2.4],[-4.2,-7.2],[-10.35,-14.2],[-22.3,-25.3]])P.floor(a,b,HW+.35,STREET,[.85,.85,.85]);for(const f of FL)P.steps(f,HW+.15,STONE,[.72,.71,.7]);
  // the ridge: broken rock falling away on both sides
  for(let z=6;z>-25;z-=.75)for(const s of [-1,1]){const y=rise(z);for(let k=0;k<4;k++)P.rock(mid(z)+s*(HW+.35+k*.95+rnd(-.2,.2)),y-.05-k*k*.42+rnd(-.12,.2)+(k===0?rnd(-.1,.22):0),z+rnd(-.3,.3),.8+k*.35,rockT);}
  for(let z=8;z>-27;z-=2.5)for(const s of [-1,1]){const y=rise(z-1);quad([[mid(z)+s*3.6,y-4,z],[mid(z-2.5)+s*3.6,y-4,z-2.5],[mid(z-2.5)+s*16,y-26,z-2.5],[mid(z)+s*16,y-26,z]],norm([s*.8,.6,0]),[[z,0],[z-2.5,0],[z-2.5,12],[z,12]],STONE,mulS(rockT,.7),.9)}
  // old wind-bent fence on the way
  for(let z=3;z>-14;z-=2.1){const s=Math.floor(z)%2?1:-1,y=rise(z),x=mid(z)+HW*.98;tube([[x,y-.1,z],[x+.1,y+.95,z+.03]],.05,WOOD,mulS([.7,.62,.54],rnd(.8,1.1)),.85,7);if(z<2.9&&z>-13){const y2=rise(z+2.1),x2=mid(z+2.1)+HW*.98;tube([[x+.08,y+.8,z],[(x+x2)/2+.08,(y+y2)/2+.62,z+1.05],[x2+.08,y2+.8,z+2.1]],.016,CLAY,[.6,.5,.36],.9,5)}}
  // the terrace and the lamp house: eight pillars, a dome, a great glass
  const c=[0,zT];for(let i=0;i<6;i++){const r0=i*(R+.35)/6,r1=(i+1)*(R+.35)/6,n=Math.max(8,i*10);for(let k=0;k<n;k++){const a=k/n*6.28318,b=(k+1)/n*6.28318,q=[[r0,a],[r1,a],[r1,b],[r0,b]].map(([r,g])=>[c[0]+Math.cos(g)*r,top,c[1]+Math.sin(g)*r]);quad(q,Y,q.map(p=>[p[0],p[2]]),STREET,mulS([1,1,1],rnd(.9,1.08)),1)}}
  for(let k=0;k<44;k++){const a=k/44*6.28318,z=c[1]+Math.sin(a)*(R+.2),x=c[0]+Math.cos(a)*(R+.2);if(z>zT+3.9&&Math.abs(x)<2)continue;const u=[Math.cos(a),0,Math.sin(a)];block([x,top+.36,z],[.66,.9,.34],[[-u[2],0,u[0]],Y,u],STONE,mulS([.95,.92,.86],rnd(.85,1.1)),.9,.04);block([x,top+.85,z],[.68,.12,.46],[[-u[2],0,u[0]],Y,u],STONE,mulS([1.05,1,.95],rnd(.9,1.1)),1,.03)}
  for(let j=0;j<16;j++)for(let k=0;k<40;k++){const a=k/40*6.28318,u=[Math.cos(a),0,Math.sin(a)];if(j>6&&k%2)continue;block([c[0]+u[0]*(R+.3),top-.35-j*.62,c[1]+u[2]*(R+.3)],[j>6?1.5:.74,.6,.4],[[-u[2],0,u[0]],Y,u],STONE,mulS([.82,.8,.76],rnd(.78,1.12)),.85,.05)}
  lathe([c[0],top,c[1]],[[1.5,0],[1.5,.2],[1.2,.22],[1.2,.42],[.62,.46],[.55,.95],[.8,1.02],[.84,1.14],[0,1.14]],STONE,[1,.96,.9],.95,32);solids.push([c[0],c[1],1.35]);
  for(let k=0;k<8;k++){const a=(k+.5)/8*6.28318,x=c[0]+Math.cos(a)*1.32,z=c[1]+Math.sin(a)*1.32;lathe([x,top+.42,z],[[.14,0],[.14,.1],[.09,.14],[.085,2.5],[.13,2.56],[.14,2.66]],STONE,[1.05,1,.93],.95,12)}
  lathe([c[0],top+3.06,c[1]],[[1.1,0],[1.55,.02],[1.58,.16],[1.42,.22],[1.3,.55],[1,.9],[.55,1.16],[.16,1.3],[.1,1.45],[.16,1.55],[.08,1.68],[0,2]],IRON,[1.5,2.1,1.9],.95,36);
  P.hills(-95,-26,44,-130,130,80,[.34,.38,.44],3);P.hills(-72,-30,34,-120,120,70,[.24,.29,.33],7);P.hills(-54,-32,27,-90,90,60,[.17,.21,.21],12);
  const T=[];for(let i=0;i<40;i++)T.push([rnd(-34,34),-25+rnd(0,3),rnd(-40,-52),rnd(2.4,4),rnd(2.3,4.8),1+i%6]);P.town(T);for(let x=-60;x<60;x+=8)for(let z=-34;z>-92;z-=8)quad([[x,-25.5,z],[x+8,-25.5,z],[x+8,-25.5,z-8],[x,-25.5,z-8]],Y,[[x,z],[x+8,z],[x+8,z-8],[x,z-8]],STONE,[.26,.3,.24],.8);
  G.add({name:'tower',...B.done()});
  // ceiling of the lamp house: eight painted fields
  {const g=builder(12);for(let k=0;k<32;k++){const a=k/32*6.28318,b=(k+1)/32*6.28318,t=k%4<2?[.16,.34,.4]:[.62,.44,.2],A=(r,h,g)=>[c[0]+Math.cos(g)*r,top+h,c[1]+Math.sin(g)*r];for(let j=0;j<4;j++){const r0=1.5*(1-j/4),r1=1.5*(1-(j+1)/4),h0=3.07+.75*(j/4)**.7,h1=3.07+.75*((j+1)/4)**.7;g.quad([A(r0,h0,a),A(r0,h0,b),A(r1,h1,b),A(r1,h1,a)],[0,-1,0],[[a,r0],[b,r0],[b,r1],[a,r1]],PLASTER,j===0?[.9,.8,.6]:t,.9)}}G.add({name:'tower ceiling',...g.done()})}
  // the great glass: bronze ring, brass burner
  const g=builder(8);g.lathe([0,0,0],[[.0,0],[.3,0],[.42,.06],[.42,.12],[.2,.16],[.16,.3],[0,.3]],IRON,[3,2.1,1],1,28);for(let k=0;k<12;k++){const a=k/12*6.28318;g.tube([[Math.cos(a)*.4,.1,Math.sin(a)*.4],[Math.cos(a)*.55,.75,Math.sin(a)*.55],[Math.cos(a)*.36,1.5,Math.sin(a)*.36]],.014,IRON,[2.6,1.9,1],1,6)}for(const [y,r] of [[.45,.51],[.95,.55],[1.5,.36]])g.lathe([0,y,0],[[r-.02,0],[r+.012,.012],[r-.02,.03]],IRON,[2.6,1.9,1],1,28);G.add({name:'great glass',...g.done(),m:at4(c[0],top+1.16,c[1])});const core=builder(9);core.lathe([0,.3,0],[[0,0],[.1,.02],[.16,.25],[.13,.55],[.05,.85],[0,.95]],SHINE,[7,3.4,1],1,18);const fire=G.add({name:'great fire',...core.done(),m:at4(c[0],top+1.16,c[1]),glow:0,cast:false});
  const side=(z,s,h)=>[mid(z)+s*(HW-.15),rise(z)+h,z],ps=[[...side(1.2,-1,2.35),-1],[...side(-12.3,1,2.35),1]],pb=builder(4),Q=pieces(pb,C);ps.forEach(([x,y,z,s])=>Q.post(x+s*.3,y-2.35,z,2.27,-s));G.add({name:'posts',...pb.done()});
  const L=lamps(G,[{id:'ridge',at:ps[0].slice(0,3),size:1.1,r:10,k:3},{id:'half',at:ps[1].slice(0,3),size:1.1,r:10,k:3},{id:'great',at:[c[0],top+2.0,c[1]],bare:1,r:26,k:15,see:40}]);
  return {light(t,still,night){const S=night.s,o=L(t,still,night,2),d=S.dawn,q=night.lamp('great');fire.glow=q.lit?q.power+(q.flare||0):q.charge*.2+(S.tried||0)*.1;fire.hide=fire.glow<.05;fire.m=at4(c[0],top+1.3,c[1],0,0,.2+.45*Math.min(1,fire.glow));
   o.flames=o.flames.filter(f=>f.at[1]<top+1.2);if(fire.glow>.04)for(let k=0;k<3;k++)o.flames.push({at:[c[0]+.1*(k-1),top+1.62+.08*(k%2),c[1]+.05*k],size:.34*Math.min(1,.2+fire.glow),seed:k*4,power:7*Math.min(1,fire.glow)});
   const m=(a,b)=>a.map((x,k)=>mix(x,b[k],d));return {...o,env:{air:m([.018,.027,.04],[.46,.27,.17]),fog:mix(.046,.0125,d),skyTop:m([.018,.032,.056],[.10,.19,.38]),skyLow:m([.022,.033,.05],[.86,.47,.26]),wet:1,rain:mix(1,.0,smooth(.05,.5,d)),exposure:mix(1.8,1.25,d)}}}};
 }
 return {id:'tower',start:[mid(2.8),2.8],...C,build,top,zT,ring:R};
})();
const alley={...window.LanternWorld,build:G=>window.LanternWorld.alley(G)};
window.LanternPlaces={list:[alley,bazaar,stairs,bridge,house,tower],GAPS,GAP,bridgeRise:bridge.rise};
})();
