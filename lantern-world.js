/* Night of Lanterns: builds the places. Level 1, the alley: about 26 m of street, then stairs into the fog.
   Units are metres. Surfaces: 0 stone, 1 plaster, 2 street, 3 wood, 4 iron, 5 clay and cloth, 6 glass that shines, 7 lit window. */
(()=>{
'use strict';
const sub=(a,b)=>a.map((x,k)=>x-b[k]),add=(...v)=>v[0].map((_,k)=>v.reduce((s,a)=>s+a[k],0)),mulS=(a,s)=>a.map(x=>x*s),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
const mix=(a,b,t)=>a+(b-a)*t,smooth=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const STONE=0,PLASTER=1,STREET=2,WOOD=3,IRON=4,CLAY=5,SHINE=6,WINDOW=7;

function builder(seed=3){
 let r=seed;const rnd=(a=1,b)=>{r=(r*16807)%2147483647;const x=r/2147483647;return b===undefined?x*a:a+x*(b-a)};
 const v=[],ix=[];let n=0;
 const vert=(p,nn,u,w,m,t,ao)=>{v.push(p[0],p[1],p[2],nn[0],nn[1],nn[2],u,w,m,t[0],t[1],t[2],ao);return n++};
 // Four corners in order round the edge; the side facing `to` is the front
 function quad(ps,nn,uv,m,t=[1,1,1],ao=1,to){
  const A=Array.isArray(ao)?ao:[ao,ao,ao,ao],N=Array.isArray(nn[0])?nn:[nn,nn,nn,nn],k=ps.map((p,j)=>vert(p,N[j],uv[j][0],uv[j][1],m,t,A[j]));
  const g=cross(sub(ps[1],ps[0]),sub(ps[2],ps[0])),f=dot(g,to||N[0])>=0;ix.push(...(f?[k[0],k[1],k[2],k[0],k[2],k[3]]:[k[0],k[2],k[1],k[0],k[3],k[2]]));
 }
 // A block with softened edges. ax = its own three directions
 function block(c,s,ax,m,t=[1,1,1],ao=1,bev=.025){
  const H=s.map(x=>x/2);bev=Math.min(bev,...H.map(h=>h*.8));const o=[rnd(9),rnd(9)],at=q=>add(c,mulS(ax[0],q[0]),mulS(ax[1],q[1]),mulS(ax[2],q[2])),dir=q=>norm(add(mulS(ax[0],q[0]),mulS(ax[1],q[1]),mulS(ax[2],q[2])));
  for(let f=0;f<3;f++)for(const sg of [1,-1]){const a=(f+1)%3,b=(f+2)%3,A=[-H[a],-H[a]+bev,H[a]-bev,H[a]],B=[-H[b],-H[b]+bev,H[b]-bev,H[b]];
   const pt=(i,j)=>{const q=[0,0,0];q[f]=sg*H[f];q[a]=A[i];q[b]=B[j];const core=q.map((x,k)=>Math.max(-(H[k]-bev),Math.min(H[k]-bev,x))),d=norm(sub(q,core)),p=core.map((x,k)=>x+d[k]*bev);const uv=f===0?[q[2],q[1]]:f===1?[q[0],q[2]]:[q[0],q[1]];if(m===WOOD&&s[0]>s[1]&&f!==0)uv.reverse();return [at(p),dir(d),[uv[0]+o[0],uv[1]+o[1]]]};
   const nf=[0,0,0];nf[f]=sg;const to=dir(nf);for(let i=0;i<3;i++)for(let j=0;j<3;j++){const q=[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)];quad(q.map(x=>x[0]),q.map(x=>x[1]),q.map(x=>x[2]),m,t,ao,to)}}
 }
 // Turned shapes: jars, lamps, pots. prof = [radius, height] from the bottom up
 function lathe(c,prof,m,t=[1,1,1],ao=1,U=20,ax){
  const X=ax?ax[0]:[1,0,0],Y=ax?ax[1]:[0,1,0],Z=ax?ax[2]:[0,0,1];
  for(let k=0;k<prof.length-1;k++){const [r0,y0]=prof[k],[r1,y1]=prof[k+1],nn=i=>{const p=prof[Math.max(0,i-1)],q=prof[Math.min(prof.length-1,i+1)];return norm([q[1]-p[1],p[0]-q[0],0])},a=nn(k),b=nn(k+1);
   for(let i=0;i<U;i++){const P=(rr,y,h)=>add(c,mulS(X,Math.cos(h)*rr),mulS(Y,y),mulS(Z,Math.sin(h)*rr)),N=(q,h)=>norm(add(mulS(X,Math.cos(h)*q[0]),mulS(Y,q[1]),mulS(Z,Math.sin(h)*q[0]))),h0=i/U*6.28318,h1=(i+1)/U*6.28318,R=Math.max(r0,r1);
    quad([P(r0,y0,h0),P(r1,y1,h0),P(r1,y1,h1),P(r0,y0,h1)],[N(a,h0),N(b,h0),N(b,h1),N(a,h1)],[[h0*R,y0],[h0*R,y1],[h1*R,y1],[h1*R,y0]],m,t,ao,N(norm([y1-y0,r0-r1,0]),(h0+h1)/2))}}
 }
 function tube(ps,rad,m,t=[1,1,1],ao=1,U=6){for(let k=0;k<ps.length-1;k++){const d=norm(sub(ps[k+1],ps[k])),x=norm(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),y=cross(d,x);for(let i=0;i<U;i++){const D=h=>add(mulS(x,Math.cos(h)),mulS(y,Math.sin(h))),h0=i/U*6.28318,h1=(i+1)/U*6.28318,a=D(h0),b=D(h1);quad([add(ps[k],mulS(a,rad)),add(ps[k+1],mulS(a,rad)),add(ps[k+1],mulS(b,rad)),add(ps[k],mulS(b,rad))],[a,a,b,b],[[h0*rad,k*.3],[h0*rad,k*.3+.3],[h1*rad,k*.3+.3],[h1*rad,k*.3]],m,t,ao)}}}
 const done=()=>({v:new Float32Array(v),i:new Uint32Array(ix)});
 return {rnd,quad,block,lathe,tube,done};
}

/* ---------- The street ---------- */
const mid=z=>.62*Math.sin(z*.17+.4)+.22*Math.sin(z*.41),WIDE=1.5,FLAT=-19,TOP=-26.2;
const rise=z=>z>FLAT-.04?0:Math.min(14,Math.floor((FLAT-.04-z)/.45)+1)*.165;
// Things you can't walk through: [x, z, radius]
const solids=[];let doorway=null;
/* Tools for streets: house fronts with openings, balconies, jars and plants. C = {mid(z), rise(z), wide, solids} of the place */
function kit(B,C){
 const {rnd,quad,block,lathe,tube}=B,{mid,rise,solids}=C,WIDE=C.wide,Y=[0,1,0];
 // A house front from z0 to z1. side -1 left, 1 right. Openings: {a: distance along, w, y, h, kind, arch}
 function front(side,z0,z1,off,height,low,holes,tint=[1,1,1],bare){
  const A=[mid(z0)+side*(WIDE+off),0,z0],E=[mid(z1)+side*(WIDE+off),0,z1],len=Math.hypot(E[0]-A[0],E[2]-A[2]),T=norm(sub(E,A));let N=norm(cross(Y,T));if(N[0]*side>0)N=mulS(N,-1);
  const at=(a,y,d=0)=>add(A,mulS(T,a),[0,y,0],mulS(N,d)),ax=[T,Y,N],ou=rnd(9);
  const line=(end,cuts,st)=>{const o=new Set([0,end,...cuts]);for(let x=st;x<end;x+=st)if(![...o].some(c=>Math.abs(c-x)<st*.4))o.add(x);return [...o].sort((a,b)=>a-b)};
  const X=line(len,holes.flatMap(h=>[h.a,h.a+h.w]),.62),H=line(height,[low,...holes.flatMap(h=>[h.y,h.y+h.h])],.55),hard=new Set([0,len,...holes.flatMap(h=>[h.a,h.a+h.w])]);
  const wob=(a,y)=>hard.has(a)?0:.022*Math.sin(a*2.7+y*1.9+ou)+.016*Math.sin(a*5.3-y*3.1);
  for(let i=0;i<X.length-1;i++)for(let j=0;j<H.length-1;j++){const a0=X[i],a1=X[i+1],y0=H[j],y1=H[j+1],ca=(a0+a1)/2,cy=(y0+y1)/2;if(holes.some(h=>ca>h.a&&ca<h.a+h.w&&cy>h.y&&cy<h.y+h.h))continue;
   const m=cy<low?STONE:PLASTER,ao=y=>mix(.42,1,smooth(-.05,.75,y))*(y>height-.5?mix(1,.5,smooth(height-.6,height,y)):1);quad([at(a0,y0,wob(a0,y0)),at(a1,y0,wob(a1,y0)),at(a1,y1,wob(a1,y1)),at(a0,y1,wob(a0,y1))],N,[[a0+ou,y0],[a1+ou,y0],[a1+ou,y1],[a0+ou,y1]],m,m===STONE?tint:mulS(tint,.95),[ao(y0),ao(y0),ao(y1),ao(y1)])}
  // The stone ledge stops at every opening it would cross
  if(low<height-.3){let a=0;for(const h of [...holes.filter(h=>h.y<low+.1&&h.y+h.h+.26>low).sort((x,y)=>x.a-y.a),{a:len+.2,w:0}]){const b=h.a-.2;if(b-a>.12)block(at((a+b)/2,low,.03),[b-a,.12,.12],ax,STONE,mulS(tint,.95),.9,.03);a=h.a+h.w+.2}}
  for(const h of holes)opening(at,ax,{...h,wall:h.y+h.h-.3>low?PLASTER:STONE,ou},tint);
  // Side walls, so that no gap shows where two houses meet at different depths
  for(const e of [0,len])for(let y=0;y<height;y+=.9){const y1=Math.min(height,y+.9),m=y<low?STONE:PLASTER;for(const q of [1,-1])quad([at(e,y),at(e,y,-.6),at(e,y1,-.6),at(e,y1)],mulS(T,q),[[ou,y],[ou+.6,y],[ou+.6,y1],[ou,y1]],m,tint,y?.8:[.45,.45,.8,.8])}
  // Roof edge: round beams under a thick earth roof
  if(!bare){
  for(let a=.25;a<len;a+=.52){const c=at(a,height-.12,.2);tube([add(c,mulS(N,-.35)),add(c,mulS(N,.38))],.065,WOOD,[.8,.75,.7],.6,7)}
  block(at(len/2,height+.1,.12),[len+.06,.26,1.0],ax,PLASTER,[.62,.58,.52],.8,.06);}
  return {at,ax,len};
 }
 function opening(at,ax,h,tint){
  const [T,,N]=ax,{a,w,y,kind}=h,top=y+h.h,D=h.deep||.27,R=w/2,spring=h.arch?top-R*(h.arch):top,shade=.55,inner=mulS(tint,.9);
  const arc=t=>{const g=Math.PI*(1-t);return [a+R+Math.cos(g)*R,spring+Math.sin(g)*(top-spring)]},K=12;
  quad([at(a,y),at(a,y,-D),at(a,spring,-D),at(a,spring)],T,[[0,y],[D,y],[D,spring],[0,spring]],STONE,inner,[.8,shade,shade,.8]);
  quad([at(a+w,y),at(a+w,y,-D),at(a+w,spring,-D),at(a+w,spring)],mulS(T,-1),[[0,y],[D,y],[D,spring],[0,spring]],STONE,inner,[.8,shade,shade,.8]);
  quad([at(a,y),at(a+w,y),at(a+w,y,-D),at(a,y,-D)],Y,[[a,0],[a+w,0],[a+w,D],[a,D]],STONE,inner,[.9,.9,shade,shade]);
  if(h.arch){for(let k=0;k<K;k++){const p=arc(k/K),q=arc((k+1)/K),g=norm(add(mulS(T,a+R-(p[0]+q[0])/2),mulS(Y,(spring-(p[1]+q[1])/2)/(h.arch*h.arch||1)-.001)));
    quad([at(p[0],p[1]),at(q[0],q[1]),at(q[0],q[1],-D),at(p[0],p[1],-D)],g,[[k*.2,0],[k*.2+.2,0],[k*.2+.2,D],[k*.2,D]],STONE,inner,[.8,.8,shade,shade]);
    if(top-Math.min(p[1],q[1])>.001)quad([at(p[0],p[1]),at(q[0],q[1]),at(q[0],top),at(p[0],top)],N,[p,q,[q[0],top],[p[0],top]].map(x=>[x[0]+h.ou,x[1]]),h.wall,h.wall===PLASTER?mulS(tint,.95):tint,.95)}
   const S=kind==='door'?11:9;for(let k=0;k<S;k++){const t=(k+.5)/S,g=Math.PI*(1-t),p=[a+R+Math.cos(g)*(R+.12),spring+Math.sin(g)*(top-spring+.12)],u=norm(add(mulS(T,Math.cos(g)),mulS(Y,Math.sin(g)))),s=norm(cross(N,u));block(at(p[0],p[1],.025),[(Math.PI*(R+.1))/S-.012,.25,.14],[s,u,N],STONE,mulS(tint,rnd(.85,1.15)),.95,.02)}}
  else if(top>y)quad([at(a,top),at(a+w,top),at(a+w,top,-D),at(a,top,-D)],[0,-1,0],[[a,0],[a+w,0],[a+w,D],[a,D]],STONE,inner,[.7,.7,.4,.4]);
  const face=(m,t,ao,d=-D+.02)=>{const nx=Math.max(1,Math.round(w/.5)),ny=Math.max(1,Math.round(h.h/.5));for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const a0=a+w*i/nx,a1=a+w*(i+1)/nx,y0=y+h.h*j/ny,y1=y+h.h*(j+1)/ny;quad([at(a0,y0,d),at(a1,y0,d),at(a1,y1,d),at(a0,y1,d)],N,[[a0,y0],[a1,y0],[a1,y1],[a0,y1]],m,t,ao)}};
  if(kind==='shop'){face(h.wall===STONE?PLASTER:PLASTER,mulS(tint,.62),.55);}else if(h.swing){ // a door that can open: a small hall behind it, and a leaf on hinges of its own
   const b=-1.5,l=a-.25,q=a+w+.25,t=[.95,.86,.74],wl=(x,s)=>quad([at(x,y,-D),at(x,y,b),at(x,y+h.h,b),at(x,y+h.h,-D)],mulS(T,s),[[D,0],[1.5,0],[1.5,h.h],[D,h.h]],PLASTER,t,.9);wl(l,1);wl(q,-1);
   quad([at(l,y,-D),at(q,y,-D),at(q,y,b),at(l,y,b)],Y,[[l,0],[q,0],[q,1.3],[l,1.3]],STREET,[1,.9,.8],.9);quad([at(l,y,b),at(q,y,b),at(q,y+h.h,b),at(l,y+h.h,b)],N,[[l,0],[q,0],[q,h.h],[l,h.h]],PLASTER,t,.9);quad([at(a+.3,y+.95,b+.02),at(a+w-.3,y+.95,b+.02),at(a+w-.3,y+1.6,b+.02),at(a+.3,y+1.6,b+.02)],N,[[0,0],[.6,0],[.6,.6],[0,.6]],WINDOW,[1.5,.72,.25],5);
   doorway={p:at(a,y,-D+.05),T,N,w,h:h.h,paint:h.paint};block(at(a+R,y-.03,.13),[w+.34,.11,.42],ax,STONE,mulS(tint,.95),.8,.03);
  }else if(kind==='door'){
   const t=h.paint||[.9,.85,.8];face(WOOD,t,.85,-D+.05);block(at(a+R,y+h.h/2,-D+.07),[.05,h.h,.05],ax,WOOD,mulS(t,.7),.8,.01);
   for(const f of [.2,.5,.78])for(const s of [0,1])block(at(a+R*(s+.5),y+h.h*f,-D+.075),[R*.9,.065,.022],ax,IRON,[1,1,1],.9,.006);
   for(const f of [.2,.5,.78])for(let k=0;k<8;k++)lathe(at(a+w*(k+.5)/8,y+h.h*f,-D+.085),[[.016,0],[.012,.012],[0,.017]],IRON,[1.5,1.4,1.3],1,7,[T,N,mulS(Y,-1)]);
   const c=at(a+R+.12,y+h.h*.44,-D+.1);tube([0,1,2,3,4,5,6,7,8].map(k=>add(c,mulS(T,Math.sin(k*.785)*.055),[0,-.055+Math.cos(k*.785)*.055,0])),.009,IRON,[1.8,1.6,1.3],1,6);
   block(at(a+R,y-.03,.13),[w+.34,.11,.42],ax,STONE,mulS(tint,.95),.8,.03);
  }else{
   const lit=h.lit;if(lit){face(WINDOW,lit,h.on||0,-D+.03);for(const k of [.33,.66])block(at(a+w*k,y+h.h/2,-D+.06),[.035,h.h,.035],ax,WOOD,[.45,.4,.35],.7,.008);for(const k of [.36,.7])block(at(a+w/2,y+h.h*k,-D+.06),[w,.035,.035],ax,WOOD,[.45,.4,.35],.7,.008)}
   else{face(WOOD,h.paint||[.7,.66,.6],.7,-D+.08);block(at(a+w/2,y+h.h/2,-D+.1),[.03,h.h,.04],ax,WOOD,[.4,.38,.35],.7,.008);for(let k=1;k<9;k++)block(at(a+w/2,y+h.h*k/9,-D+.1),[w*.94,.022,.03],ax,WOOD,[.55,.5,.46],.7,.005)}
   if(h.bars)for(let k=1;k<6;k++)tube([at(a+w*k/6,y+.01,-.05),at(a+w*k/6,top-.01,-.05)],.011,IRON,[1.3,1.3,1.3],.9,6);
   block(at(a+w/2,y-.04,.06),[w+.22,.09,.2],ax,STONE,tint,.95,.025);if(!h.arch)block(at(a+w/2,top+.08,.02),[w+.36,.18,.1],ax,WOOD,[.55,.48,.42],.9,.02);
  }
 }
 // A wooden room that leans over the street, on carved brackets
 function balcony(f,a,w,y,h,lit,on){const {at,ax}=f,[T,,N]=ax,D=.62,t=[.62,.52,.44];block(at(a+w/2,y,D/2),[w+.1,.1,D+.08],ax,WOOD,mulS(t,.8),.5,.02);block(at(a+w/2,y+h,D/2),[w+.2,.1,D+.2],ax,WOOD,mulS(t,.8),.7,.02);
  block(at(a+w/2,y+.42,D-.03),[w,.78,.05],ax,WOOD,t,.85,.01);for(const s of [0,1])block(at(a+s*w,y+h/2,D/2),[.05,h,D],ax,WOOD,t,.8,.01);
  const k=Math.round(w/.42);for(let i=0;i<=k;i++)block(at(a+w*i/k,y+h/2,D),[.06,h,.07],ax,WOOD,mulS(t,.75),.9,.012);
  const g=(p,c)=>quad([at(a,y+.82,p),at(a+w,y+.82,p),at(a+w,y+h-.05,p),at(a,y+h-.05,p)],N,[[a,0],[a+w,0],[a+w,1],[a,1]],WINDOW,c,on);g(D-.05,lit);for(const q of [.4,.7])block(at(a+w/2,y+.8+(h-.85)*q,D-.01),[w,.03,.03],ax,WOOD,mulS(t,.6),.9,.006);
  for(const x of [.12,.5,.88]){const b=at(a+w*x,y-.05,0);tube([add(b,[0,-.62,0]),add(b,mulS(N,.2),[0,-.42,0]),add(b,mulS(N,.5),[0,-.03,0])],.05,WOOD,mulS(t,.8),.7,7)}}
 const jar=(x,z,s,t=[.72,.42,.28])=>solids.push([x,z,.26*s])&&lathe([x,rise(z)-.01,z],[[.12,0],[.16,.02],[.245,.2],[.26,.34],[.2,.5],[.115,.58],[.12,.64],[.15,.67],[.13,.675],[.1,.63],[0,.58]].map(([a,b])=>[a*s,b*s]),CLAY,t,.85,24);
 const pot=(x,z,s)=>{solids.push([x,z,.17*s]);lathe([x,0,z],[[.1,0],[.15,.22],[.165,.23],[.165,.27],[.14,.27],[0,.24]].map(([a,b])=>[a*s,b*s]),CLAY,[.7,.38,.25],.85,18);
  for(let k=0;k<54;k++){const g=rnd(6.28),l=rnd(.14,.42)*s,t=rnd(.35,1.1),b=[x,.25*s,z],d=[Math.cos(g)*Math.sin(t),Math.cos(t),Math.sin(g)*Math.sin(t)],tip=add(b,mulS(d,l),[0,-.05*t*l,0]),w=norm(cross(d,[Math.sin(g),.2,-Math.cos(g)])),mi=add(b,mulS(d,l*.55),[0,.02,0]),nn=norm(add(d,[0,1,0])),c=mulS([.22,.36,.15],rnd(.7,1.4));
   for(const q of [1,-1])quad([b,add(mi,mulS(w,.015*s)),tip,add(mi,mulS(w,-.015*s))],mulS(nn,q),[[0,0],[.05,.1],[0,.2],[-.05,.1]],CLAY,c,.9,mulS(nn,q))}};
 return {front,opening,balcony,jar,pot};
}
function alley(){
 const B=builder(11),{rnd,quad,block,lathe,tube}=B,Y=[0,1,0];solids.length=0;
 const {front,balcony,jar,pot}=kit(B,{mid,rise,solids,wide:WIDE});
 const warm=[2.6,1.25,.42],dim=[1.2,.5,.15];

 /* Houses, left side then right, from behind the viewer to the stairs */
 const blue=[.34,.55,.62],green=[.36,.52,.38],red=[.72,.36,.26];
 const L=[front(-1,7,2.2,.05,5.2,2.2,[{a:1.5,w:1.05,y:.1,h:2.15,kind:'door',arch:1,paint:green}]),
  front(-1,2.2,-2.6,-.06,6.1,2.7,[{a:.9,w:.8,y:1.25,h:1.15,kind:'win',bars:1},{a:2.9,w:1.15,y:.1,h:2.3,kind:'door',arch:1,paint:blue},{a:.9,w:.75,y:3.6,h:1.15,kind:'win',lit:dim,on:1}],[1.04,1,.94]),
  front(-1,-2.6,-8.3,.12,5.4,1.25,[{a:.8,w:.85,y:1.55,h:1.2,kind:'win',arch:.6,lit:warm,bars:1,on:5},{a:3.5,w:1.05,y:.1,h:2.15,kind:'door',arch:.7,paint:[.8,.7,.6],swing:1},{a:1.1,w:.7,y:3.6,h:1,kind:'win'}],[.98,.98,.98]),
  front(-1,-10,-14.6,-.02,6.4,3.1,[{a:.7,w:1.1,y:.1,h:2.3,kind:'door',arch:1,paint:red},{a:2.9,w:.75,y:1.5,h:1.05,kind:'win',bars:1},{a:2.8,w:.8,y:3.9,h:1.2,kind:'win',lit:dim,on:3}],[1.02,.98,.92]),
  front(-1,-14.6,-19.6,.1,5.6,2.3,[{a:1.1,w:.8,y:1.35,h:1.1,kind:'win'},{a:3.1,w:1,y:.1,h:2.1,kind:'door',arch:1}]),
  front(-1,-19.6,-27.5,0,8.2,4.6,[{a:2.6,w:.8,y:4.9,h:1.2,kind:'win',lit:warm,on:4}],[1,.97,.92])],
 R=[front(1,7,1,0,5.7,2.5,[{a:3.1,w:.8,y:1.3,h:1.1,kind:'win',bars:1}]),
  front(1,1,-4.1,.1,5.5,1.9,[{a:.7,w:1.05,y:.1,h:2.15,kind:'door',arch:1,paint:red},{a:3,w:.9,y:1.4,h:1.2,kind:'win',bars:1,lit:warm,on:1}],[1.03,1,.95]),
  front(1,-4.1,-8.3,-.08,6.3,3,[{a:1.35,w:1.2,y:.1,h:2.35,kind:'door',arch:1,paint:blue},{a:.3,w:.6,y:1.6,h:.85,kind:'win'}]),
  front(1,-10,-15.2,.1,5.3,1.5,[{a:.9,w:.85,y:1.6,h:1.15,kind:'win',arch:.6},{a:3,w:1.05,y:.1,h:2.2,kind:'door',arch:.8,paint:green}],[.96,.97,1]),
  front(1,-15.2,-20,-.04,6.2,2.8,[{a:1.6,w:.8,y:1.5,h:1.1,kind:'win',bars:1,lit:dim,on:3},{a:1.6,w:.8,y:3.7,h:1.1,kind:'win'}]),
  front(1,-20,-27.5,.05,7.8,4.2,[{a:3,w:.8,y:4.7,h:1.1,kind:'win'}],[1,.97,.92])];
 balcony(R[2],.5,2.5,3.15,1.75,dim,2);balcony(L[3],.5,2.1,3.25,1.7,warm,2);

 /* The covered arch over the street */
 {const z0=-8.3,z1=-10,K=16,hw=z=>WIDE-.02,S=1.75,top=5.2,c=z=>mid(z),ar=(z,t,e=0)=>{const g=Math.PI*(1-t);return [c(z)+Math.cos(g)*(hw(z)+e),S+Math.sin(g)*(1.5+e),z]};
  for(const [z,nz] of [[z0,1],[z1,-1]]){const N=[0,0,nz];for(let k=0;k<K;k++){const p=ar(z,k/K),q=ar(z,(k+1)/K);for(let j=0;j<4;j++){const y=(b,f)=>b[1]+(top-b[1])*f,f0=j/4,f1=(j+1)/4;quad([[p[0],y(p,f0),z],[q[0],y(q,f0),z],[q[0],y(q,f1),z],[p[0],y(p,f1),z]],N,[[p[0],y(p,f0)],[q[0],y(q,f0)],[q[0],y(q,f1)],[p[0],y(p,f1)]],STONE,[1,.97,.92],1)}}
   for(const s of [-1,1])for(let j=0;j<3;j++){const x0=c(z)+s*hw(z),x1=c(z)+s*(hw(z)+.9);quad([[x0,j*1.8,z],[x1,j*1.8,z],[x1,j*1.8+1.8,z],[x0,j*1.8+1.8,z]],N,[[x0,j*1.8],[x1,j*1.8],[x1,j*1.8+1.8],[x0,j*1.8+1.8]],STONE,[1,.97,.92],[.5+.25*j,.5+.25*j,.75+.25*j>1?1:.75+.25*j,1])}
   for(let k=0;k<17;k++){const g=Math.PI*(1-(k+.5)/17),u=[Math.cos(g),Math.sin(g),0],s=norm(cross(N,u));block([c(z)+Math.cos(g)*(hw(z)+.17),S+Math.sin(g)*1.67,z+nz*.03],[.285,.36,.16],[s,u,N],STONE,mulS([1.05,1,.94],rnd(.8,1.15)),.95,.025)}}
  for(let d=0;d<4;d++){const za=mix(z0,z1,d/4),zb=mix(z0,z1,(d+1)/4);for(let k=0;k<K;k++){const p=ar(za,k/K),q=ar(za,(k+1)/K),r=ar(zb,(k+1)/K),s=ar(zb,k/K),g=k2=>{const a=Math.PI*(1-k2/K);return [-Math.cos(a),-Math.sin(a),0]};quad([p,q,r,s],[g(k),g(k+1),g(k+1),g(k)],[[k*.29,za],[k*.29+.29,za],[k*.29+.29,zb],[k*.29,zb]],STONE,[.95,.9,.85],.7)}
   for(const s of [-1,1])for(let j=0;j<3;j++){const y0=S*j/3,y1=S*(j+1)/3,xa=c(za)+s*hw(za),xb=c(zb)+s*hw(zb);quad([[xa,y0,za],[xb,y0,zb],[xb,y1,zb],[xa,y1,za]],[-s,0,0],[[za,y0],[zb,y0],[zb,y1],[za,y1]],STONE,[.95,.9,.85],[.4+.2*j,.4+.2*j,.6+.1*j,.6+.1*j])}}
  for(const s of [-1,1])block([c(z0)+s*(hw(z0)-.02),S-.03,-9.15],[.2,.14,1.95],[[1,0,0],Y,[0,0,1]],STONE,[1,.96,.9],.9,.03);
  const w={at:(a,y,d=0)=>[c(z0)-.5+a,y,z0+.03+d],ax:[[1,0,0],Y,[0,0,1]]};block(w.at(.5,4.25,.02),[1.1,1,.1],w.ax,WOOD,[.5,.42,.36],.9,.02);quad([w.at(.1,3.85,.08),w.at(.9,3.85,.08),w.at(.9,4.65,.08),w.at(.1,4.65,.08)],[0,0,1],[[0,0],[.8,0],[.8,.8],[0,.8]],WINDOW,dim,0);for(const k of [.37,.63])block(w.at(k,4.25,.1),[.03,.8,.03],w.ax,WOOD,[.4,.35,.3],.9,.006);block(w.at(.5,4.25,.1),[.8,.03,.03],w.ax,WOOD,[.4,.35,.3],.9,.006);
  block([c(-9.15),top+.12,-9.15],[3.8,.26,2.1],[[1,0,0],Y,[0,0,1]],PLASTER,[.62,.58,.52],.9,.06)}

 /* The ground: flat street with a shallow channel, then stairs */
 {const NX=10,z=[];for(let k=7.5;k>FLAT-.2;k-=.38)z.push(k);z.push(FLAT-.2);
  const P=(u,zz)=>{const x=(u/NX*2-1)*(WIDE+.3),e=Math.abs(x);return [mid(zz)+x,-.012+.018*e*e-.02*Math.exp(-x*x*30),zz]},ao=u=>mix(.42,1,smooth(0,.75,WIDE+.1-Math.abs((u/NX*2-1)*(WIDE+.3))));
  for(let i=0;i<NX;i++)for(let j=0;j<z.length-1;j++){const q=[P(i,z[j]),P(i+1,z[j]),P(i+1,z[j+1]),P(i,z[j+1])];quad(q,Y,q.map(p=>[p[0],p[2]]),STREET,[1,1,1],[ao(i),ao(i+1),ao(i+1),ao(i)])}
  for(let k=0;k<14;k++){const zz=FLAT-.45*k-.35,y=.165*(k+1);for(let s=0;s<4;s++){const w=3.3/4;block([mid(zz)-1.65+w*(s+.5)+rnd(-.01,.01),y-.16,zz],[w-.012,.34,.62],[[1,0,0],Y,[0,0,1]],STONE,mulS([.8,.77,.72],rnd(.85,1.15)),.85,.03)}}
  const y=.165*14;for(let i=0;i<6;i++)for(let j=0;j<6;j++){const x0=mid(-27)-2+i*.7,z0=-25.2-j*.8;quad([[x0,y,z0],[x0+.7,y,z0],[x0+.7,y,z0-.8],[x0,y,z0-.8]],Y,[[x0,z0],[x0+.7,z0],[x0+.7,z0-.8],[x0,z0-.8]],STREET)}
  // gateway at the top of the stairs: a dark arch with fog behind it
  const X=[[1,0,0],Y,[0,0,1]],c=mid(-27.3);for(const s of [-1,1])block([c+s*1.35,y+1.5,-27.4],[.7,3,.7],X,STONE,[1,.96,.9],.8,.04);for(let k=0;k<13;k++){const g=Math.PI*(k+.5)/13,u=[Math.cos(g),Math.sin(g),0];block([c+Math.cos(g)*1.22,y+2.6+Math.sin(g)*1.22,-27.4],[.3,.5,.72],[[-u[1],u[0],0],u,[0,0,1]],STONE,mulS([1.02,.98,.92],rnd(.85,1.1)),.9,.03)}
  quad([[-3,0,7.6],[3,0,7.6],[3,6,7.6],[-3,6,7.6]],[0,0,-1],[[0,0],[6,0],[6,6],[0,6]],STONE,[1,1,1],.7)}

 /* Life: things people left outside */
 jar(mid(1.2)-1.18,1.1,1.05);jar(mid(.6)-1.28,.55,.8,[.62,.38,.27]);jar(mid(-4)+1.3,-4.35,1.2);jar(mid(-12)+1.1,-12.9,1.1,[.66,.4,.27]);jar(mid(-13.4)+1.22,-13.45,.75);
 pot(mid(-2.3)+1.2,-2.55,1.15);pot(mid(-3)-1.16,-2.95,1);pot(mid(-3.4)-1.2,-3.45,.8);pot(mid(-10.9)-1.1,-12.1,1.1);pot(mid(-5)-1.2,-5.25,.9);
 for(const k of [-.45,-.15,.15,.45])solids.push([mid(-4.35)-1.15,-4.35+k,.2]);solids.push([mid(-.5)+1.22,-.5,.34],[mid(-11.2)+1.25,-11.2,.12]);
 {const z=-4.35,x=mid(z)-1.15,X=[[1,0,0],Y,[0,0,1]];block([x,.42,z],[.36,.05,1.15],X,WOOD,[.75,.66,.58],.9,.012);for(const s of [-.45,.45])block([x,.2,z+s],[.3,.4,.06],X,WOOD,[.6,.53,.47],.7,.01)}
 {const z=-.5,x=mid(z)+1.22,X=[norm([1,0,.15]),Y,norm([-.15,0,1])];block([x,.2,z],[.42,.4,.5],X,WOOD,[.8,.7,.6],.75,.012);block([x-.03,.55,z+.03],[.34,.28,.38],[norm([1,0,-.2]),Y,norm([.2,0,1])],WOOD,[.7,.62,.54],.8,.012);lathe([x-.02,.68,z],[[.15,0],[.19,.04],[.2,.1],[.185,.1],[0,.03]],IRON,[1.6,1.3,1],.9,18)}
 {const z=-11.2,x=mid(z)+1.2;tube([[x,.02,z],[x+.16,1.25,z+.1]],.014,WOOD,[1,.9,.75],.9,6);for(let k=0;k<16;k++){const g=rnd(6.28),s=rnd(.02,.1);tube([[x+.02,.3,z+.01],[x-.04+Math.cos(g)*s,.005,z+Math.sin(g)*s]],.004,CLAY,[.75,.62,.36],.8,4)}}
 // washing and electric cables across the street
 const sag=(a,b,d,K=14)=>Array.from({length:K+1},(_,k)=>{const t=k/K;return [mix(a[0],b[0],t),mix(a[1],b[1],t)-d*4*t*(1-t),mix(a[2],b[2],t)]});
 for(const [z,y,d,dz] of [[2.4,4.5,.25,.6],[-1.2,4.2,.35,-.9],[-5.6,4.75,.3,.5],[-12,4.4,.3,-.8],[-16.5,4.7,.4,1]])tube(sag([mid(z)-WIDE,y,z],[mid(z)+WIDE,y-.1,z+dz],d),.011,IRON,[.7,.7,.7],1,5);
 tube(sag([mid(-4.2)-WIDE-.1,3.72,-4.2],[mid(-4.2)+WIDE+.1,3.72,-4.2],.12),.012,IRON,[.9,.9,.9],1,5);
 {const z=-13.1,a=[mid(z)-WIDE,3.35,z],b=[mid(z)+WIDE,3.3,z-.4];tube(sag(a,b,.16),.008,CLAY,[.8,.75,.65],1,5);const cloth=(t0,w,h,t,st)=>{const U=10,V=8,P=(i,j)=>{const t=t0+w*i/U,x=mix(a[0],b[0],t),zz=mix(a[2],b[2],t),y=mix(a[1],b[1],t)-.16*4*t*(1-t);return [x,y-h*j/V,zz+.035*Math.sin(i*1.9+j*.4)*(.25+j/V)]};
   for(let i=0;i<U;i++)for(let j=0;j<V;j++){const q=[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)],nn=norm(cross(sub(q[1],q[0]),sub(q[3],q[0]))),c=st&&(j===1||j===6)?st:t;for(const s of [1,-1])quad(q,mulS(nn,s),[[i*.05,j*.1],[i*.05+.05,j*.1],[i*.05+.05,j*.1+.1],[i*.05,j*.1+.1]],CLAY,c,.95,mulS(nn,s))}};cloth(.14,.2,.85,[.55,.16,.13],[.75,.6,.3]);cloth(.42,.16,.62,[.7,.66,.58]);cloth(.66,.2,.95,[.17,.25,.4],[.7,.6,.45])}
 // drain pipe and a wall lamp arm
 {const x=mid(-2.7)-WIDE+.04,z=-2.72;tube([[x,5.3,z],[x,.35,z],[x+.13,.2,z]],.045,IRON,[1.2,1.15,1.1],.9,9);for(const y of [.8,2.3,3.8])block([x,y,z],[.13,.05,.13],[[1,0,0],Y,[0,0,1]],IRON,[1,1,1],.9,.008)}
 return B.done();
}
// An oil lantern; the light sits at its centre. Hung lamps have a wide cap that keeps light off the sky.
function lantern(s,hung){const B=builder(5),{lathe,tube}=B,m=[1.5,1.25,.9];
 lathe([0,0,0],[[0,-.19],[.085,-.185],[.09,-.16],[.07,-.13],[.05,-.12],[0,-.12]].map(([a,b])=>[a*s,b*s]),IRON,m,1,18);
 lathe([0,0,0],[[.05,.125],[hung?.2:.085,.135],[hung?.19:.08,.15],[.05,.2],[.02,.225],[0,.23]].map(([a,b])=>[a*s,b*s]),IRON,m,1,22);if(hung)lathe([0,0,0],[[.195,.133],[.05,.124]].map(([a,b])=>[a*s,b*s]),IRON,[2.4,2,1.5],1,22);
 for(let k=0;k<4;k++){const g=k*1.5708+.5;tube([[Math.cos(g)*.072*s,-.15*s,Math.sin(g)*.072*s],[Math.cos(g)*.078*s,0,Math.sin(g)*.078*s],[Math.cos(g)*.066*s,.13*s,Math.sin(g)*.066*s]],.0045*s,IRON,m,1,5)}
 tube([0,1,2,3,4,5,6,7,8].map(k=>[Math.sin(k*.785)*.03*s,(.255+Math.cos(k*.785)*.03)*s,0]),.005*s,IRON,m,1,5);lathe([0,-.12*s,0],[[.013,0],[.012,.03],[0,.032]].map(([a,b])=>[a*s,b*s]),SHINE,[9,4.2,1.1],1,8);return B.done()}

const END=-26.55,BACK=5.7;
function hold(p,r=.3){let {x,z}=p;z=Math.min(BACK,Math.max(END,z));for(const [a,b,c] of solids){const dx=x-a,dz=z-b,d=Math.hypot(dx,dz),m=c+r*.62;if(d<m&&d>1e-5){x=a+dx/d*m;z=b+dz/d*m}}const w=WIDE-.04-r,c=mid(z);return {x:Math.min(c+w,Math.max(c-w,x)),z:Math.min(BACK,Math.max(END,z))}}
// How far the camera can go back from a point before it meets a wall
function inside(a,d,most){const ok=k=>{const x=a[0]+d[0]*k,z=a[2]+d[1]*k;return Math.abs(x-mid(z))<WIDE-.2&&z<7.25&&z>-26.9};let k=.45;while(k<most&&ok(k+.08))k+=.08;return Math.min(most,k)}
// Townspeople may also go through the open door of the house by the arch
const DOOR={z:-6.62,x:mid(-2.6)+(mid(-8.3)-mid(-2.6))*.706-1.62};
function people(p,r=.3){if(Math.abs(p.z-DOOR.z)<.42&&p.x<DOOR.x+.75)return {x:Math.max(DOOR.x-1.3,p.x),z:Math.min(DOOR.z+.3,Math.max(DOOR.z-.3,p.z))};return hold(p,r)}
window.LanternKit={builder,kit,lantern,add,sub,mulS,dot,cross,norm,mix,smooth,M:{STONE,PLASTER,STREET,WOOD,IRON,CLAY,SHINE,WINDOW}};
window.LanternWorld={id:'alley',start:[mid(4.2),4.2],roof:z=>z<-8.1&&z>-10.2?1:0,river:z=>Math.max(0,Math.min(1,(-z-17)/10)),mid,rise,FLAT,TOP,hold,inside,people,DOOR,ground:(x,z)=>rise(z),lantern,solids,
 alley(G){
  G.add({name:'alley',...alley()});const hung=G.add({name:'lamp',...lantern(1.35,true),m:null}),wallA=G.add({name:'wall lamp',...lantern(1.05,false),m:null}),wallB=G.add({name:'stairs lamp',...lantern(1.15,false),m:null});
  const arm=builder(8),pa=[mid(-10.2)-WIDE+.32,2.55,-10.45],pb=[mid(-18.3)+WIDE-.3,2.7,-18.3];for(const [p,s] of [[pa,-1],[pb,1]])arm.tube([[p[0]+s*.34,p[1]+.18,p[2]],[p[0]+s*.1,p[1]+.42,p[2]],[p[0],p[1]+.36,p[2]],[p[0],p[1]+.29,p[2]]],.012,IRON,[1.3,1.3,1.3],1,6);G.add({name:'arms',...arm.done()});
  const at=(x,y,z,rz=0,rx=0)=>{const c=Math.cos(rz),s=Math.sin(rz),d=Math.cos(rx),e=Math.sin(rx);return new Float32Array([c,s,0,0,-s*d,c*d,e,0,s*e,-c*e,d,0,x,y,z,1])};
  wallA.m=at(...pa);wallB.m=at(...pb);
  const flick=(t,k)=>1+.06*Math.sin(t*9.1+k*3)+.05*Math.sin(t*14.7+k)+.035*Math.sin(t*23.3+k*7);
  const GREAT=[mid(-27),4.75,-26.95],great=G.add({name:'great lamp',...lantern(1.9,true),m:null}),ch=builder(4);ch.tube([[GREAT[0],6.1,-27.12],[GREAT[0],5.75,-26.97],[GREAT[0],5.28,-26.95]],.014,IRON,[1.4,1.3,1.1],1,6);G.add({name:'chain',...ch.done()});great.m=at(...GREAT);
  // The door leaf, drawn round its own hinge
  const d=doorway,sg=dot(d.T,cross([0,1,0],d.N))<0?-1:1,lb=builder(6),X=[[1,0,0],[0,1,0],[0,0,1]],pt=d.paint;for(let k=0;k<7;k++)lb.block([d.w*(k+.5)/7,d.h/2,0],[d.w/7-.006,d.h,.05],X,WOOD,pt.map(x=>x*(.85+.05*(k*3%5))),.85,.008);for(const y of [.2,.5,.78])lb.block([d.w/2,d.h*y,.03*sg],[d.w*.94,.065,.02],X,IRON,[1,1,1],.9,.006);lb.tube([0,1,2,3,4,5,6,7,8].map(k=>[d.w-.16+Math.sin(k*.785)*.055,d.h*.44-.055+Math.cos(k*.785)*.055,.06*sg]),.009,IRON,[1.8,1.6,1.3],1,6);
  const leaf=G.add({name:'door leaf',...lb.done(),m:null}),open=k=>{const c=Math.cos(1.45*k),q=Math.sin(1.45*k),x=d.T.map((v,j)=>v*c-d.N[j]*q),z=d.N.map((v,j)=>sg*(v*c+d.T[j]*q));leaf.m=new Float32Array([...x,0,0,1,0,0,...z,0,...d.p,1])};open(0);
  const house=[d.p[0]+d.T[0]*d.w/2+d.N[0]*-.55,1.75,d.p[2]+d.T[2]*d.w/2-d.N[2]*.55];
  /* light(t, still, night) gives the lamps at this moment: how bright each is comes from the night's own state */
  return {open,light(t,still,night){
   const P=id=>{if(!night)return 1;const l=night.lamp(id);return l.lit?l.power+(l.flare||0):l.charge*.16},F=(at,size,seed,p)=>({at,size:size*(.35+.65*Math.min(1,p)),seed,power:12*Math.min(1,p*1.5)}),wind=night?night.s.wind:0;
   const w=still?0:1+wind*3.2,rz=w*(.055*Math.sin(t*1.25)+.025*Math.sin(t*2.9))+wind*.12,rx=w*(.035*Math.sin(t*.97+1)+.015*Math.sin(t*3.3)),hang=[mid(-4.2)+.05,3.6,-4.2],l=.62,p=[hang[0]+Math.sin(rz)*l,hang[1]-Math.cos(rz)*Math.cos(rx)*l,hang[2]-Math.sin(rx)*l];hung.m=at(...p,rz,rx);
   const f=(c,k,a)=>c.map(x=>x*a*(still?1:flick(t,k))),am=[1,.56,.235],A=P('first'),B=P('arch'),C=P('stairs'),D=P('great'),H=night?night.s.windows[5]:1;hung.glow=A;wallA.glow=B;wallB.glow=C;great.glow=D;open(night?night.s.door:0);
   return {key:{lean:[Math.sin(rz),-Math.sin(rx)],wide:2.36},
    lights:[{p,r:13,c:f(am,1,5.4*A)},{p:pa,r:9,c:f(am,2,2.5*B)},{p:house,r:5,c:f([1,.55,.24],3,1.1*H)},{p:pb,r:11,c:f(am,5,3.6*C)},{p:[GREAT[0],GREAT[1]-.05,GREAT[2]+.1],r:17,c:f(am,6,8.5*D)}],
    flames:[F([p[0],p[1]-.1,p[2]],.075,1,A),F([pa[0],pa[1]-.09,pa[2]],.055,5,B),F([pb[0],pb[1]-.1,pb[2]],.06,9,C),F([GREAT[0],GREAT[1]-.14,GREAT[2]],.1,13,D)].filter(q=>q.power>.05)}}};
 }};
})();
