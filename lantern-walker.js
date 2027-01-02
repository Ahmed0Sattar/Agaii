/* Night of Lanterns: the walker and the camera behind them.
   body()   the movement: weight, feet that stay where they are planted, a lantern that really hangs from the hand. No drawing, so it can be tested.
   figure() turns that movement into a person in a long coat. camera() follows like a person holding a film camera.
   Heading 0 looks along -z. Units: metres, seconds, radians. */
(()=>{
'use strict';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
// Written out by hand: these run tens of thousands of times a second
const Z=[0,0,0],add=(a,b,c=Z,d=Z,e=Z,f=Z)=>[a[0]+b[0]+c[0]+d[0]+e[0]+f[0],a[1]+b[1]+c[1]+d[1]+e[1]+f[1],a[2]+b[2]+c[2]+d[2]+e[2]+f[2]],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.sqrt(dot(a,a)),norm=a=>mul(a,1/(len(a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const turn=x=>Math.atan2(Math.sin(x),Math.cos(x)),fwd=h=>[Math.sin(h),0,-Math.cos(h)],right=h=>[Math.cos(h),0,Math.sin(h)];
// A spring with no bounce: moves x towards `to`, w = how stiff
const spring=(s,to,w,dt)=>{const e=Math.exp(-w*dt),d=s.x-to,t=(s.v+w*d)*dt;s.x=to+(d+t)*e;s.v=(s.v-w*t)*e;return s.x};
const SIZE={hip:.9,chest:.5,thigh:.445,shin:.435,ankle:.085,hipWide:.092,shoulder:.19,upper:.285,fore:.265,cord:.235};
const PACE={walk:1.3,hurry:2.35,start:.34,stop:.24,side:.33};
// Where the middle joint goes when a limb reaches from a to b, bending towards `pole`
function joint(a,b,l1,l2,pole){let d=sub(b,a),D=len(d);const most=(l1+l2)*.999;if(D>most){d=mul(d,most/D);b=add(a,d);D=most}const u=norm(d),c=clamp((l1*l1+D*D-l2*l2)/(2*l1*D),-1,1),p=norm(sub(pole,mul(u,dot(pole,u))));return {mid:add(a,mul(u,l1*c),mul(p,l1*Math.sqrt(1-c*c))),end:b}}

/* ground(x,z) -> height, hold({x,z}) -> the same place pushed out of walls and things */
function body({ground,hold,at=[0,5],heading=0,carry=true}){
 const s={x:at[0],z:at[1],vx:0,vz:0,heading,turnV:0,phase:.1,steps:0,time:0,speed:0,ax:0,az:0,flame:1,
  hipY:{x:ground(...at)+SIZE.hip,v:0},leanF:{x:0,v:0},leanS:{x:0,v:0},hem:[{x:0,v:0},{x:0,v:0}],dip:{x:0,v:0},look:{x:0,v:0},feet:[],bob:null,bobV:[0,0,0],onStep:null,raise:0,face:null,carry};
 const rest=i=>{const r=right(s.heading),k=(i?1:-1)*SIZE.hipWide*1.02;return [s.x+r[0]*k,s.z+r[2]*k]};
 const plant=i=>{const [x,z]=rest(i);return {p:[x,ground(x,z),z],from:[0,0,0],yaw:s.heading,fromYaw:0,swing:false,t:0,lift:0}};
 const hand=()=>{const f=fwd(s.heading),r=right(s.heading),w=Math.sin(s.phase*Math.PI*2),k=clamp(s.speed/PACE.walk,0,1.6);return [s.x+f[0]*(.33+.035*w*k)+r[0]*.29,s.hipY.x+.235+.40*s.raise+.014*Math.cos(s.phase*Math.PI*4)*k+s.leanF.x*-.1,s.z+f[2]*(.33+.035*w*k)+r[2]*.29]};
 s.feet=[plant(0),plant(1)];s.hand=hand();s.bob=add(s.hand,[0,-SIZE.cord,0]);
 function place(x,z,h=s.heading){s.x=x;s.z=z;s.vx=s.vz=s.speed=0;s.heading=h;s.hipY={x:ground(x,z)+SIZE.hip,v:0};s.feet=[plant(0),plant(1)];s.hand=hand();s.bob=add(s.hand,[0,-SIZE.cord,0]);s.bobV=[0,0,0]}
 /* want = [x,z] direction in the world, its length 0-1; 1 = hurry, about .55 = walk */
 function tick(want,dt){
  s.time+=dt;const m=Math.min(1,Math.hypot(...want)),here=ground(s.x,s.z);
  let top=m<.06?0:m<.75?PACE.walk*smooth(m/.5):mix(PACE.walk,PACE.hurry,(m-.75)/.25);
  const d=m?[want[0]/m,want[1]/m]:[0,0],up=m?(ground(s.x+d[0]*.5,s.z+d[1]*.5)-here):0;if(up>.05)top*=.68;else if(up<-.05)top*=.78;
  // A body has weight: it needs a moment to start, to stop and to turn
  const face=m>.06?turn(Math.atan2(d[0],-d[1])-s.heading):s.face!=null?clamp(turn(s.face-s.heading),-1.2,1.2):0;top*=mix(1,.35,smooth((Math.abs(face)-.6)/1.6));
  const k=1-Math.exp(-dt/(top>s.speed?PACE.start:PACE.stop)*2.2),ox=s.vx,oz=s.vz;s.vx+=(d[0]*top-s.vx)*k;s.vz+=(d[1]*top-s.vz)*k;if(!top&&Math.hypot(s.vx,s.vz)<.02)s.vx=s.vz=0;
  const from=[s.x,s.z],p=hold({x:s.x+s.vx*dt,z:s.z+s.vz*dt});s.x=p.x;s.z=p.z;if(dt>0){s.vx=mix(s.vx,(s.x-from[0])/dt,.5);s.vz=mix(s.vz,(s.z-from[1])/dt,.5)}
  s.speed=Math.hypot(s.vx,s.vz);s.ax=mix(s.ax,(s.vx-ox)/Math.max(dt,1e-4),.15);s.az=mix(s.az,(s.vz-oz)/Math.max(dt,1e-4),.15);
  const w=m>.06?5.6:s.face!=null?3.2:0,acc=w*w*face*.5-s.turnV*(w||9)*1.35;s.turnV=clamp(s.turnV+acc*dt,-3,3);s.heading=turn(s.heading+s.turnV*dt);
  /* Feet. One cycle = two steps; its length grows with speed, as in people */
  const stride=.8+.37*s.speed,far=i=>{const [x,z]=rest(i);return Math.hypot(s.feet[i].p[0]-x,s.feet[i].p[2]-z)>.07||Math.abs(turn(s.feet[i].yaw-s.heading))>.35},idle=s.speed<.12;
  const back=i=>Math.hypot(s.feet[i].p[0]-rest(i)[0],s.feet[i].p[2]-rest(i)[1]);
  // Starting from a stand: the foot that is further behind goes first, at once
  if(!idle&&!s.moving&&!s.feet.some(f=>f.swing))s.phase=dot(sub(s.feet[0].p,s.feet[1].p),[s.vx,0,s.vz])<=0?.9999:.4999;s.moving=!idle;
  let rate=s.speed/stride;if(!idle&&s.feet.some((f,i)=>!f.swing&&back(i)>stride*.34))rate*=1.5;if(idle)rate=s.feet.some(f=>f.swing)||far(0)||far(1)?1.05:0;const before=s.phase;s.phase=(s.phase+rate*dt)%1;
  const AIR=.4;s.feet.forEach((f,i)=>{const q=(s.phase+i*.5)%1,old=(before+i*.5)%1;
   if(!f.swing&&q<AIR&&old>=q-1e-9&&(old>q||old<AIR)&&rate>0&&(!idle||far(i))&&!s.feet[1-i].swing){f.swing=true;f.from=f.p.slice();f.fromYaw=f.yaw;f.q0=q}
   if(f.swing){const t=q<AIR?clamp((q-f.q0)/Math.max(.08,AIR-f.q0),0,1):1,r=rest(i),left=(1-t)*AIR/Math.max(rate,.01),ahead=idle?0:left+.30/Math.max(rate,.01),tx=r[0]+s.vx*ahead,tz=r[1]+s.vz*ahead,to=hold({x:tx,z:tz},.1),ty=ground(to.x,to.z),e=smooth(t),hop=Math.max(0,ty-f.from[1],f.from[1]-ty);
    f.t=t;f.to=[to.x,ty,to.z];f.p=[mix(f.from[0],to.x,e),mix(f.from[1],ty,smooth(t*(ty>f.from[1]?1.5:.85)))+Math.sin(Math.PI*t)*(.045+.035*Math.min(1,s.speed)+hop*.35),mix(f.from[2],to.z,e)];f.yaw=f.fromYaw+turn(s.heading-f.fromYaw)*e;f.lift=Math.sin(Math.PI*t);f.pitch=(1-t)*-.55*Math.min(1,s.speed)*Math.sin(Math.PI*Math.min(1,t*1.6))+t*.28*Math.min(1,s.speed);
    if(t>=1){f.swing=false;f.p=[to.x,ty,to.z];f.lift=0;f.pitch=0;s.steps++;s.dip.v-=.05+.1*Math.min(1.6,s.speed);s.onStep?.(f.p,i,s.speed)}}
   else{const back=dot(sub([s.x,0,s.z],[f.p[0],0,f.p[2]]),fwd(f.yaw));f.pitch=-clamp((back-.16)*1.9,0,.75)}});
  /* Hips ride between the feet, low when both feet are down, never higher than the legs can reach */
  const low=Math.min(s.feet[0].p[1],s.feet[1].p[1]),high=Math.max(s.feet[0].p[1],s.feet[1].p[1]),go=clamp(s.speed/PACE.walk,0,1.5);
  let hip=mix(low,high,.42)+SIZE.hip-.012*go-.018*go*Math.cos(s.phase*Math.PI*4+.6)+.004*Math.sin(s.time*1.5);
  // A foot on its way down a stair already pulls the body down: the other knee bends to let it arrive
  for(const f of s.feet){const q=f.swing?f.to:f.p;if(!q)continue;const g=Math.hypot(q[0]-s.x-(f.swing?s.vx*.12:0),q[2]-s.z-(f.swing?s.vz*.12:0)),L=(SIZE.thigh+SIZE.shin)*.985,most=q[1]+SIZE.ankle+Math.sqrt(Math.max(.1,L*L-Math.max(0,g-.09)**2));if(most<hip)hip=f.swing?mix(hip,most,smooth((f.t-.1)/.6)):most}
  spring(s.hipY,hip,hip<s.hipY.x?20:13,dt);spring(s.dip,0,11,dt);
  const f=fwd(s.heading),r=right(s.heading),af=s.ax*f[0]+s.az*f[2],as=s.ax*r[0]+s.az*r[2];spring(s.leanF,clamp(.035*go+af*.038+(up>.05?.09:0),-.14,.26),7,dt);spring(s.leanS,clamp(s.turnV*s.speed*.045+as*.02,-.13,.13),6,dt);
  // The coat's hem is late for everything the hips do
  s.hem[0].v-=(af*.9+s.vx*0)*dt;s.hem[1].v-=(as*.9+s.turnV*.25)*dt;spring(s.hem[0],-.035*go,8,dt);spring(s.hem[1],0,7,dt);s.hem.forEach(h=>h.x=clamp(h.x,-.12,.12));
  /* The lantern: a weight on a short cord, pulled by the hand and by gravity */
  const W0=sub(hand(),[s.x,s.hipY.x,s.z]);s.arm=s.arm||W0.map(x=>({x,v:0}));const H=add([s.x,s.hipY.x,s.z],s.arm.map((q,k)=>spring(q,W0[k],9,dt))),n=Math.max(1,Math.ceil(dt/.006)),h=dt/n,h0=s.hand;for(let j=1;j<=n;j++){const c=h0.map((x,q)=>mix(x,H[q],j/n));s.bobV[1]-=9.81*h;{const hv=mul(sub(H,h0),1/dt),e=1-Math.exp(-3.2*h);s.bobV=s.bobV.map((x,q)=>x+(hv[q]-x)*e*(q===1?0:1))}let b=add(s.bob,mul(s.bobV,h)),d2=sub(b,c);b=add(c,mul(norm(d2),SIZE.cord));s.bobV=h>0?mul(sub(b,s.bob),1/h):s.bobV;const sp=len(s.bobV);if(sp>5)s.bobV=mul(s.bobV,5/sp);s.bob=b}s.hand=H;
  return s;
 }
 return {s,tick,place};
}

/* ---------- The person ---------- */
function figure(s,{coat=[.25,.285,.34],scarf=[.5,.115,.075],head=1,skin=[.34,.215,.15]}={}){
 // All soft parts in one mesh that is rebuilt every frame: trousers, coat, sleeves, scarf, hood, head, gloves, boots
 const v=[],ix=[];let n=0;const parts=[];
 function sheet(rings,U,m,tint,closed=true){const start=n;parts.push({start,rings,U,closed});for(let k=0;k<rings;k++)for(let i=0;i<=U;i++){v.push(0,0,0,0,1,0,i/U*.9,k*.07,m,...tint,1);n++}
  for(let k=0;k<rings-1;k++)for(let i=0;i<U;i++){const a=start+k*(U+1)+i,b=a+1,c=a+U+1,d=c+1;ix.push(a,c,b,b,c,d)}return parts.length-1}
 const WOOL=coat,CLOTH=5,LEATHER=[.16,.1,.065],LEGS=sheet(9,12,CLOTH,[.1,.095,.1]),LEGS2=sheet(9,12,CLOTH,[.1,.095,.1]),BOOT=sheet(8,12,CLOTH,LEATHER),BOOT2=sheet(8,12,CLOTH,LEATHER),COAT=sheet(17,36,CLOTH,WOOL),ARM=sheet(10,14,CLOTH,mul(WOOL,1.05)),ARM2=sheet(10,14,CLOTH,mul(WOOL,1.05)),HAND=sheet(7,10,CLOTH,[.2,.13,.085]),HAND2=sheet(7,10,CLOTH,[.2,.13,.085]),HEAD=sheet(13,20,CLOTH,skin),HOOD=sheet(15,30,CLOTH,mul(WOOL,1.06)),SCARF=sheet(7,26,CLOTH,scarf),TAIL=sheet(8,3,CLOTH,scarf),TAILB=sheet(8,3,CLOTH,scarf),BELT=sheet(5,36,CLOTH,[.2,.115,.07]),EYE=sheet(5,8,CLOTH,[.02,.016,.014]),EYE2=sheet(5,8,CLOTH,[.02,.016,.014]),BROW=sheet(4,8,CLOTH,[.05,.035,.028]),BROW2=sheet(4,8,CLOTH,[.05,.035,.028]),CUFF=sheet(4,14,CLOTH,mul(WOOL,.7)),CUFF2=sheet(4,14,CLOTH,mul(WOOL,.7));
 const mesh={name:'walker',v:new Float32Array(v),i:new Uint32Array(ix),dynamic:true,self:1},V=mesh.v;
 const Q=new Float32Array(40*40*3);
 const put=(part,fn)=>{const {start,rings,U}=parts[part],W=U+1;let n=0;for(let k=0;k<rings;k++)for(let i=0;i<=U;i++){const p=fn(k/(rings-1),i/U*6.28318,k,i);Q[n++]=p[0];Q[n++]=p[1];Q[n++]=p[2]}
  for(let k=0;k<rings;k++){const up=(k<rings-1?k+1:k)*W,dn=(k?k-1:0)*W;for(let i=0;i<=U;i++){const L=(k*W+(i?i-1:U-1))*3,R=(k*W+(i<U?i+1:1))*3,A=(up+i)*3,B=(dn+i)*3,ux=Q[R]-Q[L],uy=Q[R+1]-Q[L+1],uz=Q[R+2]-Q[L+2],vx=Q[A]-Q[B],vy=Q[A+1]-Q[B+1],vz=Q[A+2]-Q[B+2];let x=vy*uz-vz*uy,y=vz*ux-vx*uz,z=vx*uy-vy*ux;const l=Math.sqrt(x*x+y*y+z*z);if(l<1e-9){x=0;y=1;z=0}else{x/=l;y/=l;z/=l}
   const o=(start+k*W+i)*13,p=(k*W+i)*3;V[o]=Q[p];V[o+1]=Q[p+1];V[o+2]=Q[p+2];V[o+3]=x;V[o+4]=y;V[o+5]=z}}};
 // A limb of round slices along a bent line
 const limb=(part,pts,rad,side)=>put(part,(t,a)=>{const q=t*(pts.length-1),k=Math.min(pts.length-2,q|0),f=q-k,c=add(pts[k],mul(sub(pts[k+1],pts[k]),f)),d=norm(sub(pts[Math.min(pts.length-1,k+1)],pts[k])),d2=k+2<pts.length?norm(sub(pts[k+2],pts[k+1])):d,ax=norm(add(mul(d,1-f*.5),mul(d2,f*.5))),x=norm(cross(ax,side)),y=cross(ax,x),r=rad(t,a);return add(c,mul(x,Math.cos(a)*r),mul(y,Math.sin(a)*r))});
 function pose(){
  const f=fwd(s.heading),r=right(s.heading),Y=[0,1,0],g=s.phase*6.28318,go=clamp(s.speed/PACE.walk,0,1.5),tw=-.1*Math.sin(g)*go,stance=Math.sin(g)*-.022*go;
  const hip=[s.x+r[0]*stance,s.hipY.x,s.z+r[2]*stance],up=norm(add(Y,mul(f,s.leanF.x),mul(r,-s.leanS.x))),hf=norm(add(f,mul(r,-tw))),hr=norm(add(r,mul(f,tw))),cf=norm(add(f,mul(r,tw*.8))),cr=norm(add(r,mul(f,-tw*.8))),chest=add(hip,mul(up,SIZE.chest));
  const legs=[0,1].map(i=>{const q=s.feet[i],ff=fwd(q.yaw),p=q.pitch||0,heel=Math.max(0,-p)*.14,ank=add(q.p,[0,SIZE.ankle+heel,0],mul(ff,-.035+Math.max(0,-p)*.06)),h=add(hip,mul(hr,(i?1:-1)*SIZE.hipWide),[0,-.02,0]),J=joint(h,ank,SIZE.thigh,SIZE.shin,add(ff,mul(r,(i?1:-1)*.12)));
   limb(i?LEGS2:LEGS,[h,J.mid,J.end],t=>mix(.088,.056,t)+(Math.abs(t-.5)<.1?.004:0),r);
   const toe=norm(add(ff,[0,p<0?p*1.15:p,0])),bu=norm(cross(r,toe)),bu2=bu[1]<0?mul(bu,-1):bu,bs=cross(toe,bu2);put(i?BOOT2:BOOT,(t,a)=>{const prof=[[-.075,.0],[-.072,.05],[-.04,.062],[.03,.058],[.1,.052],[.15,.046],[.178,.034],[.186,.0]],k=Math.round(t*7),[l,w]=prof[k],hi=[.02,.085,.11,.085,.06,.048,.036,.018][k],c=add(ank,mul(toe,l+.035),mul(bu2,-SIZE.ankle+.004));const u=Math.sin(a);return add(c,mul(bs,Math.cos(a)*w*.82),mul(bu2,u>0?u*hi:Math.max(u*.02,-.004)))});
   return {h,k:J.mid,a:J.end}});
  // The coat hangs from the shoulders and lies over whatever the legs push out
  const prof=[[0,.245,.2],[.18,.222,.182],[.36,.2,.162],[.5,.188,.146],[.62,.165,.128],[.78,.186,.14],[.9,.2,.132],[.965,.165,.105],[1,.07,.065]],R=t=>{let k=0;while(k<prof.length-2&&t>prof[k+1][0])k++;const q=smooth((t-prof[k][0])/(prof[k+1][0]-prof[k][0]));return [mix(prof[k][1],prof[k+1][1],q),mix(prof[k][2],prof[k+1][2],q)]};
  const hemY=s.hipY.x-.47,topY=.58;
  put(COAT,(t,a)=>{const low=clamp((.5-t)/.5,0,1),h=mix(-.47,topY,t),c=h<0?add(hip,[0,h,0],mul(f,s.hem[0].x*low*low*1.5),mul(r,s.hem[1].x*low*low*1.5)):add(hip,mul(up,h)),q=smooth(t*1.6-.3),F=norm(add(mul(hf,1-q),mul(cf,q))),S=norm(add(mul(hr,1-q),mul(cr,q))),[rx,rz]=R(t),cut=Math.exp(-(((a-4.712)/.11)**2)),fold=1+low*(.085*Math.sin(a*6+1.2+low)+.04*Math.sin(a*11+s.time*.7+low*2))-cut*.16*clamp(low*1.5,0,1)+.02*Math.sin(a*9)*Math.exp(-(((t-.56)/.1)**2)),d=norm(add(mul(S,Math.cos(a)*rx),mul(F,Math.sin(a)*rz)));
   let rad=1/Math.hypot(Math.cos(a)/rx,Math.sin(a)/rz)*fold;if(low>0){const dir=norm(add(mul(S,Math.cos(a)),mul(F,Math.sin(a))));for(const L of legs){const y=c[1],A=y>L.k[1]?L.h:L.k,B=y>L.k[1]?L.k:L.a,q2=clamp((A[1]-y)/Math.max(.02,A[1]-B[1]),0,1),p=[mix(A[0],B[0],q2)-c[0],mix(A[1],B[1],q2)-c[1],mix(A[2],B[2],q2)-c[2]],along=dot(p,dir),side=Math.sqrt(Math.max(0,dot(p,p)-along*along-p[1]*p[1]));if(along>0){const reach=along+Math.sqrt(Math.max(0,.012-side*side*.35))+.012;rad=Math.max(rad,mix(rad,reach,smooth(low*3.2)))}}return add(c,mul(dir,rad))}
   return add(c,mul(norm(add(mul(S,Math.cos(a)),mul(F,Math.sin(a)))),rad))});
  const waist=.6,wy=mix(-.47,topY,waist),wr0=R(waist);put(BELT,(t,a)=>{const o=.014*Math.sin(Math.PI*clamp(t,.02,.98))**.3,y=wy-.024+.048*t,q=smooth(waist*1.6-.3),F=norm(add(mul(hf,1-q),mul(cf,q))),S=norm(add(mul(hr,1-q),mul(cr,q))),d=1/Math.hypot(Math.cos(a)/(wr0[0]+o),Math.sin(a)/(wr0[1]+o));return add(hip,mul(up,y),mul(norm(add(mul(S,Math.cos(a)),mul(F,Math.sin(a)))),d))});
  // Arms: the right one holds the lantern out, the left one swings against the legs
  const sh=i=>add(chest,mul(cr,(i?1:-1)*(SIZE.shoulder-.02)),mul(up,-.03)),swing=Math.sin(g+.15)*.24*go,lh=add(sh(0),mul(cr,-.06),[0,-.5,0],mul(cf,.06+swing),[0,Math.abs(swing)*.22,0]);
  [[0,lh,ARM,HAND],[1,s.carry?s.hand:add(sh(1),mul(cr,.06),[0,-.5,0],mul(cf,.06-swing),[0,Math.abs(swing)*.22,0]),ARM2,HAND2]].forEach(([i,to,A,H])=>{const J=joint(sh(i),to,SIZE.upper,SIZE.fore,add(mul(cf,-1),mul(cr,(i?1:-1)*.55),[0,-.35,0])),wr=J.end;limb(A,[sh(i),J.mid,wr],(t,a)=>(t<.02?.03:t<.13?.056:mix(.066,.049,t))+.0045*Math.sin(t*24+Math.sin(a)*1.5),cf);const d=norm(sub(wr,J.mid)),x=norm(cross(d,cf)),y=cross(d,x);put(i?CUFF2:CUFF,(t,a)=>add(wr,mul(d,-.055+t*.06),mul(x,Math.cos(a)*(t>.9?.043:.055)),mul(y,Math.sin(a)*(t>.9?.043:.055))));put(H,(t,a)=>{const w=[.02,.035,.041,.042,.038,.026,.0][Math.round(t*6)],c=add(wr,mul(d,t*.115-.012));return add(c,mul(x,Math.cos(a)*w),mul(y,Math.sin(a)*w*.72))})});
  // Head, hood and scarf; the head looks a little ahead of the turn
  const lk=spring(s.look,clamp(s.turnV*.16,-.5,.5),6,.016),nh=s.heading+lk,H=fwd(nh),Hr=right(nh),neck=add(chest,mul(up,.085)),hc=add(neck,mul(up,.15+(head-1)*.1),mul(f,.022+.01*go)),near=head===1?p=>p:p=>[hc[0]+(p[0]-hc[0])*head,hc[1]+(p[1]-hc[1])*head,hc[2]+(p[2]-hc[2])*head],put0=put,putH=(a,fn)=>put0(a,(...q)=>near(fn(...q)));
  putH(HEAD,(t,a)=>{const b=Math.PI*(1-t),w=Math.sin(b);const y=Math.cos(b)*.118-.005,fr=Math.max(0,Math.sin(a)),x=Math.cos(a)*w*.077,nose=.02*fr**14*Math.exp(-(((y+.022)/.03)**2)),sock=-.011*fr**3*Math.exp(-(((y-.012)/.016)**2))*Math.exp(-(((Math.abs(x)-.031)/.017)**2));return add(hc,[0,y,0],mul(Hr,x),mul(H,Math.sin(a)*w*.096+nose+sock))});
  const shut=Math.max(0,1-Math.abs((s.time%4.3)-.1)/.09);[[EYE,-1],[EYE2,1]].forEach(([E,e])=>putH(E,(t,a)=>{const b=Math.PI*(1-t),w=Math.sin(b);return add(hc,mul(Hr,e*.031+Math.cos(a)*w*.0125),[0,.0115+Math.cos(b)*.0062*(1-shut*.85),0],mul(H,.0775+Math.sin(a)*w*.006))}));
  [[BROW,-1],[BROW2,1]].forEach(([E,e])=>putH(E,(t,a)=>{const x=mix(-.016,.017,t),w=.0034*Math.sin(Math.PI*mix(.12,.9,t));return add(hc,mul(Hr,e*(.031+x)),[0,.031-Math.abs(x+.003)*.16+Math.sin(a)*w,0],mul(H,.0855-Math.max(0,x)*.5+Math.cos(a)*w))}));
  const C=[[-.215,.168,.14],[-.175,.15,.13],[-.12,.118,.118],[-.06,.116,.128],[0,.124,.142],[.055,.122,.146],[.105,.1,.122],[.142,.07,.082],[.162,.036,.042],[.169,.0,.0]];
  /* Hood: wide and loose on the shoulders, close round the head, with a soft point that falls back. Open at the face. */
  putH(HOOD,(t,a)=>{const q=t*(C.length-1),k=Math.min(C.length-2,q|0),e=q-k,w=smooth(e)*.5+e*.5,A=C[k],B=C[k+1],y=mix(A[0],B[0],w),rx=mix(A[1],B[1],w),rz=mix(A[2],B[2],w),sn=Math.sin(a),cs=Math.cos(a),back=Math.max(0,-sn),front=clamp((sn-.3)/.5,0,1),face=smooth(front)*smooth((y+.13)/.05)*smooth((.088-y)/.03),
    crease=1+.035*Math.sin(a*5+y*22)*(1-Math.abs(cs)*.5)+.03*Math.sin(y*60+cs*3)*back*(y<-.02?1:.4)+(y<-.15?.05*Math.sin(a*6+.5):0),drop=back*smooth((y-.02)/.12)*.026,seam=.006*Math.exp(-((cs/.07)**2))*back;
    return add(hc,[0,y-drop*.55,0],mul(Hr,cs*rx*crease),mul(H,sn*rz*crease*(1-face*.62)-drop-seam+(y>.06?.012:0)))});
  put(SCARF,(t,a)=>{const b=t*6.28318,w=.036+.008*Math.sin(a*5+1),fr=smooth((Math.sin(a)-.15)/.6),c=[Math.cos(a)*.104,Math.sin(a)*(.1+.028*fr)],o=Math.cos(b)*w*.8;return add(neck,mul(up,.045+Math.sin(b)*w*(1.25+.95*fr)+.012*Math.sin(a*2+.6)+.062*fr),mul(cr,c[0]*(1+o/.1)),mul(cf,c[1]*(1+o/.1)))});
  [[TAIL,-.055,.3,0],[TAILB,.012,.22,1.3]].forEach(([T,o,L,ph])=>put(T,(t,a,k,i)=>{const sway=s.hem[1].x*.9*t*t+.012*Math.sin(s.time*1.9+t*3+ph)*t,bk=-.108-.045*t-s.hem[0].x*-.7*t*t,e=(i===0||i===3?-1:1),c=add(neck,mul(up,.05),mul(cr,o+sway),mul(cf,bk),[0,-t*L,0]);return add(c,mul(cr,e*.031),mul(cf,(i===0||i===1?-.006:.004)))}));
  // Two capsules for the soft shadow: from the feet to the chest
  s.cap=[add(hip,[0,-.55,0]),add(chest,mul(up,.16))];return {head:hc,chest};
 }
 return {mesh,pose};
}

/* ---------- The camera ---------- */
function camera(s,{inside}){
 const c={yaw:s.heading,pitch:-.03,idle:9,p:null,x:{x:0,v:0},y:{x:0,v:0},z:{x:0,v:0},fy:{x:0,v:0},d:{x:2.5,v:0},t:0};
 // Over the right shoulder in the open; straight behind when a wall pushes the camera close
 const aim=()=>{const r=right(c.yaw),o=.06+.3*smooth((c.d.x-.7)/1.5);return [s.x+r[0]*o,c.fy.x+1.42,s.z+r[2]*o]};
 function snap(){c.yaw=s.heading;c.fy={x:s.hipY.x-SIZE.hip,v:0};const a=aim(),f=fwd(c.yaw);c.x={x:a[0]-f[0]*2.5,v:0};c.y={x:a[1]+.12,v:0};c.z={x:a[2]-f[2]*2.5,v:0}}
 snap();
 return {c,snap,drag(dx,dy){c.yaw=turn(c.yaw+dx);c.pitch=clamp(c.pitch+dy,-.75,.5);c.idle=0},
  tick(dt,calm){
   c.t+=dt;c.idle+=dt;spring(c.fy,s.hipY.x-SIZE.hip,5.5,dt);
   // Nobody touched the view for a moment: drift back behind the walker
   if(c.idle>1.4&&s.speed>.3){const e=turn(s.heading-c.yaw),k=1-Math.exp(-dt*1.5*smooth((c.idle-1.4)/1.5));if(Math.abs(e)<2.4)c.yaw=turn(c.yaw+e*k);c.pitch=mix(c.pitch,-.03,k*.6)}
   const a=aim(),f=fwd(c.yaw),cp=Math.cos(c.pitch),back=2.35+.2*clamp(s.speed-1,0,1),free=inside(a,[-f[0]*cp,-f[2]*cp],back);spring(c.d,free,free<c.d.x?16:3.5,dt);
   const D=c.d.x,to=[a[0]-f[0]*cp*D,a[1]+.14-Math.sin(c.pitch)*D,a[2]-f[2]*cp*D];spring(c.x,to[0],9,dt);spring(c.y,to[1],8,dt);spring(c.z,to[2],9,dt);
   // A hand-held camera is never quite still, and it feels each footstep
   const h=calm?0:1,t=c.t,go=clamp(s.speed/1.3,0,1.5),n1=Math.sin(t*.83)+.6*Math.sin(t*1.71+1)+.3*Math.sin(t*3.9),n2=Math.sin(t*.71+2)+.6*Math.sin(t*1.53)+.3*Math.sin(t*4.3+1),eye=[c.x.x,Math.max(c.y.x,c.fy.x+.25)+h*(s.dip.x*.55+.004*n2),c.z.x],yaw=c.yaw+h*(.0032*n1+.0022*go*Math.sin(s.phase*6.283)),pitch=c.pitch+h*.0028*n2-.01,F=[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)];
   return {eye,at:add(eye,F),focus:clamp(Math.hypot(eye[0]-s.x,eye[2]-s.z)+.6,1.2,4)};
  }};
}
window.LanternWalker={body,figure,camera,SIZE,PACE,joint,fwd,right,turn};
})();
