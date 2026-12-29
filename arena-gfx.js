// Agaii 3D graphics: no libraries, works offline.
// Shadows, soft reflections, glow and sky. Lowers its own quality when a phone is slow.
(()=>{
'use strict';
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l]};
function mul(a,b){const o=new Float32Array(16);for(let j=0;j<4;j++)for(let i=0;i<4;i++)o[j*4+i]=a[i]*b[j*4]+a[4+i]*b[j*4+1]+a[8+i]*b[j*4+2]+a[12+i]*b[j*4+3];return o}
function trs(x,y,z,rx,ry,rz,sx,sy,sz){ // R = Ry * Rx * Rz
 const cx=Math.cos(rx),X=Math.sin(rx),cy=Math.cos(ry),Y=Math.sin(ry),cz=Math.cos(rz),Z=Math.sin(rz);
 return new Float32Array([(cy*cz+Y*X*Z)*sx,cx*Z*sx,(-Y*cz+cy*X*Z)*sx,0,(-cy*Z+Y*X*cz)*sy,cx*cz*sy,(Y*Z+cy*X*cz)*sy,0,Y*cx*sz,-X*sz,cy*cx*sz,0,x,y,z,1]);
}
function look(eye,target,up=[0,1,0]){
 const z=norm(sub(eye,target));let x=cross(up,z);x=Math.hypot(...x)<1e-4?[1,0,0]:norm(x);const y=cross(z,x);
 return {m:new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]),right:x,up:y,fwd:[-z[0],-z[1],-z[2]]};
}
const normalMat=m=>{const a=[m[0],m[1],m[2]],b=[m[4],m[5],m[6]],c=[m[8],m[9],m[10]],x=cross(b,c),k=dot(a,x)<0?-1:1;return new Float32Array([...x,...cross(c,a),...cross(a,b)].map(v=>v*k))};

/* ---------- Shapes ---------- */
const flat=tris=>{const p=[],n=[];for(const [a,b,c] of tris){const m=norm(cross(sub(b,a),sub(c,a)));p.push(...a,...b,...c);n.push(...m,...m,...m)}return {p,n}};
const both=tris=>flat(tris.concat(tris.map(([a,b,c])=>[a,c,b])));
function rbox(w,h,d,r){
 const H=[w/2,h/2,d/2];r=Math.min(r,H[0]*.98,H[1]*.98,H[2]*.98);const p=[],n=[];
 const axis=k=>{const e=H[k],i=e-r;return [-e,-i-r*.42,-i,i,i+r*.42,e]};
 for(let f=0;f<3;f++)for(const s of [1,-1]){
  const u=(f+1)%3,v=(f+2)%3,U=axis(u),V=axis(v);
  const pt=(a,b)=>{const q=[0,0,0];q[f]=s*H[f];q[u]=U[a];q[v]=V[b];const c=q.map((x,k)=>Math.max(-(H[k]-r),Math.min(H[k]-r,x))),m=norm(sub(q,c));return [c.map((x,k)=>x+m[k]*r),m]};
  for(let a=0;a<5;a++)for(let b=0;b<5;b++){const A=pt(a,b),B=pt(a+1,b),C=pt(a+1,b+1),D=pt(a,b+1);for(const x of s>0?[A,B,C,A,C,D]:[A,C,B,A,D,C]){p.push(...x[0]);n.push(...x[1])}}
 }
 return {p,n};
}
function surface(U,V,fn,flip){const p=[],n=[];for(let i=0;i<U;i++)for(let j=0;j<V;j++){const A=fn(i/U,j/V),B=fn((i+1)/U,j/V),C=fn((i+1)/U,(j+1)/V),D=fn(i/U,(j+1)/V);for(const x of flip?[A,C,B,A,D,C]:[A,B,C,A,C,D]){p.push(...x[0]);n.push(...x[1])}}return {p,n}}
const T=6.283185307;
const sphere=(U,V)=>surface(U,V,(u,v)=>{const a=u*T,b=v*T/2,q=[Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)];return [q,q]});
const torus=(U,V,R,r)=>surface(U,V,(u,v)=>{const a=u*T,b=v*T,c=Math.cos(b);return [[Math.cos(a)*(R+r*c),Math.sin(a)*(R+r*c),r*Math.sin(b)],[Math.cos(a)*c,Math.sin(a)*c,Math.sin(b)]]});
function lathe(prof,U=28){ // [radius,y] from bottom to top
 const p=[],n=[];for(let k=0;k<prof.length-1;k++){const [r0,y0]=prof[k],[r1,y1]=prof[k+1],m=norm([y1-y0,r0-r1,0]);for(let i=0;i<U;i++){const a=i/U*T,b=(i+1)/U*T,P=(r,y,t)=>[Math.cos(t)*r,y,Math.sin(t)*r],N=t=>[Math.cos(t)*m[0],m[1],Math.sin(t)*m[0]];
  for(const [r,y,t] of [[r0,y0,a],[r1,y1,b],[r0,y0,b],[r0,y0,a],[r1,y1,a],[r1,y1,b]]){p.push(...P(r,y,t));n.push(...N(t))}}}return {p,n};
}
function crystal(){const mid=[0,1,2,3,4,5].map(k=>[Math.cos(k*T/6)*.78,0,Math.sin(k*T/6)*.78]),o=[];for(let k=0;k<6;k++){const a=mid[k],b=mid[(k+1)%6];o.push([[0,1,0],b,a],[[0,-1,0],a,b])}return flat(o)}
function hills(){ // a ring of low mountains around the scene
 const o=[],U=72,h=(i,k)=>{const a=(i%U)/U*T;return k===0||k===4?-1:(k===2?1:.5)*(4+3.2*Math.sin(a*5+1)+2.4*Math.sin(a*9+k)+1.7*Math.sin(a*17+k*2))},R=[46,52,60,68,78];
 const P=(i,k)=>{const a=(i%U)/U*T;return [Math.cos(a)*R[k],Math.max(-1,h(i,k)),Math.sin(a)*R[k]]};
 for(let i=0;i<U;i++)for(let k=0;k<4;k++){const A=P(i,k),B=P(i+1,k),C=P(i+1,k+1),D=P(i,k+1);o.push([A,C,B],[A,D,C])}return flat(o);
}
const wing=both([[[0,0,-.32],[1,.02,-.12],[.92,.02,.18]],[[0,0,-.32],[.92,.02,.18],[0,0,.3]]]);
const petal=both([[[0,0,-.3],[.55,.1,-.62],[1,.06,-.35]],[[0,0,-.3],[1,.06,-.35],[.82,.03,.08]],[[0,0,-.3],[.82,.03,.08],[0,0,.1]],[[0,0,.02],[.72,.03,.14],[.66,.05,.6]],[[0,0,.02],[.66,.05,.6],[0,0,.34]]]);
const delta=flat([[[0,.02,-1],[-.95,-.04,.55],[0,.16,.45]],[[0,.02,-1],[0,.16,.45],[.95,-.04,.55]],[[-.95,-.04,.55],[0,-.08,.42],[0,.16,.45]],[[0,.16,.45],[0,-.08,.42],[.95,-.04,.55]],[[0,.02,-1],[.95,-.04,.55],[0,-.08,.42]],[[0,.02,-1],[0,-.08,.42],[-.95,-.04,.55]]]);

/* ---------- Shaders ---------- */
const COMMON=`precision highp float;
uniform vec3 uTop,uHor,uLow,uSun,uSunCol;uniform float uStars,uTime;
vec3 lin(vec3 c){return pow(max(c,0.),vec3(2.2));}
vec3 tone(vec3 x){x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(.4545));}
float h31(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
vec3 sky(vec3 d,float r){
 vec3 c=mix(lin(uHor),lin(uTop),smoothstep(-.02,.62+r*.3,d.y));
 c=mix(c,lin(uLow),smoothstep(.03+r*.25,-.22-r*.35,d.y));
 float s=max(dot(d,uSun),0.);
 c+=lin(uSunCol)*(pow(s,mix(900.,6.,sqrt(r)))*mix(7.,.55,sqrt(r))+pow(s,9.)*.22);
 return c;}
`;
const VS=`attribute vec3 aP,aN;uniform mat4 uVP,uM,uLP;uniform mat3 uNM;varying vec3 vP,vN,vL;varying vec4 vS;
void main(){vec4 w=uM*vec4(aP,1.);vP=w.xyz;vN=uNM*aN;vL=aP;vS=uLP*w;gl_Position=uVP*w;}`;
const FS=COMMON+`varying vec3 vP,vN,vL;varying vec4 vS;
uniform vec3 uEye,uCol,uGlow;uniform float uRough,uMetal,uFog,uKind,uShOn;uniform sampler2D uSh;
float un(vec4 c){return dot(c,vec4(1.,1./255.,1./65025.,1./16581375.));}
float shadow(float nl){
 if(uShOn<.5)return 1.;vec3 q=vS.xyz/vS.w*.5+.5;if(q.x<.01||q.x>.99||q.y<.01||q.y>.99||q.z>1.)return 1.;
 float b=.0012+.004*(1.-nl),s=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)s+=step(q.z-b,un(texture2D(uSh,q.xy+vec2(float(x),float(y))/1024.*1.3)));
 return s/9.;}
void main(){
 vec3 N=normalize(vN),V=normalize(uEye-vP);float rough=uRough;vec3 base=lin(uCol);
 if(uKind>.5&&uKind<1.5){ // water
  vec2 p=vP.xz;float t=uTime*.7;
  vec2 g=vec2(cos(p.x*.9+t)*.5+cos(p.x*2.3+p.y*1.7-t*1.6)*.35+cos(p.y*4.1+p.x*3.3+t*2.)*.2,cos(p.y*1.1-t*.8)*.5+cos(p.y*2.6-p.x*1.3+t*1.3)*.35+cos(p.x*3.7-p.y*4.4-t*1.8)*.2);
  float far=exp(-length(uEye-vP)*.035);N=normalize(vec3(g.x*.13*far,1.,g.y*.13*far));}
 float nl=max(dot(N,uSun),0.),nv=max(dot(N,V),.03),sh=shadow(nl);
 vec3 F0=mix(vec3(.045),base,uMetal),F=F0+(max(vec3(1.-rough),F0)-F0)*pow(1.-nv,5.);
 vec3 H=normalize(uSun+V);float a=rough*rough+.002,nh=max(dot(N,H),0.),dd=nh*nh*(a*a-1.)+1.;
 float D=a*a/(3.1416*dd*dd),k=(rough+1.)*(rough+1.)/8.,G=(nl/(nl*(1.-k)+k+.001))*(nv/(nv*(1.-k)+k));
 vec3 spec=F*D*G/(4.*nl*nv+.02)*nl;
 vec3 amb=mix(lin(uLow)*.9,mix(lin(uHor),lin(uTop),.45)*1.25,N.y*.5+.5)+vec3(.035);
 float ao=.72+.28*smoothstep(-.9,.6,N.y);
 vec3 c=base*(1.-uMetal)*(amb*ao+lin(uSunCol)*nl*sh*2.1)+spec*lin(uSunCol)*sh*2.4+sky(reflect(-V,N),rough)*F*ao*(uKind>.5&&uKind<1.5?.9:.75);
 if(uKind>1.5){vec2 q=abs(fract(vP.xz)-.5);float l=smoothstep(.485,.5,max(q.x,q.y))*exp(-length(vP.xz)*.09);c+=lin(uSunCol)*l*.16;}
 c+=lin(uGlow)*1.7;
 float d=length(uEye-vP)*uFog,f=1.-exp(-d*d);c=mix(c,sky(-V,.6),f);
 gl_FragColor=vec4(tone(c),clamp(dot(uGlow,vec3(.4))*(1.-f)*1.2+max(max(c.r,c.g),c.b)*.12-.12,0.,1.));}`;
const SKYV=`attribute vec2 aP;varying vec2 v;void main(){v=aP;gl_Position=vec4(aP,.9999,1.);}`;
const SKYF=COMMON+`varying vec2 v;uniform vec3 uR,uU,uF;uniform vec2 uTan;
void main(){vec3 d=normalize(uF+uR*v.x*uTan.x+uU*v.y*uTan.y);vec3 c=sky(d,0.);float al=0.;
 if(uStars>0.){vec3 q=d*70.,i=floor(q);float h=h31(i);if(h>.978){float m=length(fract(q)-.5);float s=smoothstep(.32,.0,m)*(.6+.4*sin(uTime*1.6+h*900.));c+=vec3(.75,.9,1.)*s*uStars*smoothstep(-.05,.35,d.y);al=s*.4;}
  float w=sin(d.x*5.+uTime*.12+sin(d.z*4.+uTime*.1))*.5+.5;c+=(lin(vec3(.2,.75,.65))*w+lin(vec3(.45,.3,.75))*(1.-w))*uStars*.13*smoothstep(.02,.3,d.y)*smoothstep(.75,.3,d.y);}
 al=max(al,pow(max(dot(d,uSun),0.),500.)*.8);gl_FragColor=vec4(tone(c),al);}`;
const SHF=`precision highp float;void main(){float d=gl_FragCoord.z;vec4 e=fract(vec4(1.,255.,65025.,16581375.)*d);e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);gl_FragColor=e;}`;
const SHV=`attribute vec3 aP;uniform mat4 uLP,uM;void main(){gl_Position=uLP*uM*vec4(aP,1.);}`;
const QV=`attribute vec2 aP;varying vec2 v;void main(){v=aP*.5+.5;gl_Position=vec4(aP,0.,1.);}`;
const BRF=`precision highp float;varying vec2 v;uniform sampler2D uT;void main(){vec4 c=texture2D(uT,v);gl_FragColor=vec4(c.rgb*c.a,1.);}`;
const BLF=`precision highp float;varying vec2 v;uniform sampler2D uT;uniform vec2 uD;void main(){vec3 c=texture2D(uT,v).rgb*.227;
 c+=(texture2D(uT,v+uD*1.385).rgb+texture2D(uT,v-uD*1.385).rgb)*.316;c+=(texture2D(uT,v+uD*3.231).rgb+texture2D(uT,v-uD*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`;
const CPF=`precision highp float;varying vec2 v;uniform sampler2D uT,uB,uB2;void main(){vec3 c=texture2D(uT,v).rgb,b=texture2D(uB,v).rgb*.75+texture2D(uB2,v).rgb*.95;c=1.-(1.-c)*(1.-clamp(b,0.,1.));
 vec2 q=v-.5;c*=1.-dot(q,q)*.42;gl_FragColor=vec4(c,1.);}`;

window.ArenaGfx=function(canvas,{lock}={}){
 const opt={antialias:true,alpha:false,powerPreference:'high-performance'};
 let gl=canvas.getContext('webgl2',opt);const two=!!gl;if(!gl)gl=canvas.getContext('webgl',opt);if(!gl)return {ok:false};
 let P,mesh,quad,sh,fb,boxes,lost=false,W=1,H=1,q=Number.isInteger(lock)?lock:2,slow=0,count=0;
 function program(v,f){
  const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
  gl.bindAttribLocation(p,0,'aP');gl.bindAttribLocation(p,1,'aN');gl.linkProgram(p);const u={};for(let k=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)-1;k>=0;k--){const a=gl.getActiveUniform(p,k);u[a.name]=gl.getUniformLocation(p,a.name)}return {p,u};
 }
 function up({p,n}){const raw={p,n},b=gl.createBuffer(),d=new Float32Array(p.length*2);for(let k=0;k<p.length/3;k++){d.set(p.slice(k*3,k*3+3),k*6);d.set(n.slice(k*3,k*3+3),k*6+3)}gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return {b,n:p.length/3,raw}}
 function tex(w,h,linear){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);const f=linear?gl.LINEAR:gl.NEAREST;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
 function target(w,h){const t=tex(w,h,true),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return {t,f,w,h}}
 function init(){
  P={main:program(VS,FS),sky:program(SKYV,SKYF),shadow:program(SHV,SHF),bright:program(QV,BRF),blur:program(QV,BLF),comp:program(QV,CPF)};
  quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const src={cube:rbox(1,1,1,.001),box:rbox(1,1,1,.09),sphere:sphere(36,22),ring:torus(6,8,1,.05),ringRound:torus(48,10,1,.05),crystal:crystal(),cyl:lathe([[0,-.5],[.5,-.5],[.5,.5],[0,.5]]),cone:lathe([[0,-.5],[.5,-.5],[0,.5]]),pillar:lathe([[0,-1],[.62,-1],[.56,-.12],[.66,-.08],[.66,0],[0,0]],24),bowl:lathe([[0,-.4],[.35,-.38],[.9,.1],[1,.4],[.92,.4],[.8,.12],[.3,-.2],[0,-.22]]),wing,petal,delta,hills:hills()};
  mesh=mesh||{};for(const k in src)mesh[k]=Object.assign(mesh[k]||{name:k},up(src[k]));boxes=new Map();
  const S=1024;sh=target(S,S);gl.bindTexture(gl.TEXTURE_2D,sh.t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  const rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,S,S);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);
  fb=null;gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.enableVertexAttribArray(0);
 }
 try{init()}catch(e){console.warn(e);return {ok:false}}
 function buffers(){
  const w=canvas.width,h=canvas.height;if(fb&&fb.w===w&&fb.h===h)return;
  if(fb){gl.deleteFramebuffer(fb.ms);fb.rb.forEach(r=>gl.deleteRenderbuffer(r));for(const k of [fb.full,fb.a,fb.b,fb.c,fb.d]){gl.deleteFramebuffer(k.f);gl.deleteTexture(k.t)}}
  const s=Math.min(4,gl.getParameter(gl.MAX_SAMPLES)),c=gl.createRenderbuffer(),d=gl.createRenderbuffer(),ms=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,ms);
  gl.bindRenderbuffer(gl.RENDERBUFFER,c);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,gl.RGBA8,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,c);
  gl.bindRenderbuffer(gl.RENDERBUFFER,d);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d);
  const z=n=>[Math.max(2,w/n|0),Math.max(2,h/n|0)];fb={w,h,ms,rb:[c,d],full:target(w,h),a:target(...z(3)),b:target(...z(3)),c:target(...z(9)),d:target(...z(9))};
 }
 function resize(){const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,[1,1.35,2][q]);W=Math.max(1,r.width);H=Math.max(1,r.height);const w=Math.round(W*dpr),h=Math.round(H*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}}
 function pace(ms){ // step down when most of the last frames were slow
  if(Number.isInteger(lock)||q===0||ms>250)return;count++;if(ms>27)slow++;if(count>=50){if(slow>30){q--;resize()}count=slow=0}
 }
 let S=null,list=[],rec=null,cam={eye:[0,0,5],right:[1,0,0],up:[0,1,0],fwd:[0,0,-1],tx:1,ty:1};
 const SKY={top:[.03,.08,.2],hor:[.16,.42,.5],low:[.03,.09,.14],sun:[.45,.75,.5],sunCol:[1,.93,.8],stars:1};
 function scene(o){
  S={fog:.018,pre:null,shadow:7,at:o.target||[0,0,0],time:0,...o,sky:{...SKY,...o.sky}};S.sky.sun=norm(S.sky.sun);list=[];
  const v=Math.tan((o.fov||48)*Math.PI/360),asp=W/H,ty=Math.max(v,(o.wide||v*1.2)/asp),l=look(o.eye,o.target,o.up),n=.1,f=160,nf=1/(n-f);
  S.vp=mul(new Float32Array([1/(ty*asp),0,0,0,0,1/ty,0,0,0,0,(f+n)*nf,-1,0,0,2*f*n*nf,0]),l.m);cam={eye:o.eye,right:l.right,up:l.up,fwd:l.fwd,tx:ty*asp,ty};
  const R=S.shadow,c=S.at,e=c.map((x,k)=>x+S.sky.sun[k]*30),L=look(e,c,Math.abs(S.sky.sun[1])>.98?[1,0,0]:[0,1,0]);S.lp=mul(new Float32Array([1/R,0,0,0,0,1/R,0,0,0,0,-2/58,0,0,0,-60/58,1]),L.m);
 }
 // draw(shape, position, rotation, size, colour, {glow, rough, metal, kind, cast})
 function draw(m,p,r,s,col,o={}){
  if(typeof m==='string')m=mesh[m];if(typeof s==='number')s=[s,s,s];
  if(m===mesh.box&&(s[0]!==s[1]||s[1]!==s[2])){const key=s.map(x=>x.toFixed(2)).join();let b=boxes.get(key);if(!b&&boxes.size<160){b=up(rbox(...s,Math.min(.09,Math.min(...s)*.3)));boxes.set(key,b)}if(b){m=b;s=[1,1,1]}}
  let M=trs(...p,...r,...s);if(o.m)M=mul(o.m,M);if(rec){rec.push({m,M,col,o});return}if(S.pre)M=mul(S.pre,M);list.push({m,M,col,o});
 }
 // Join many still shapes into a few, one for each colour. put() draws the result anywhere.
 function bake(fn){
  rec=[];fn();const by=new Map();for(const d of rec){const {m:_,...o}=d.o,k=d.col.join()+JSON.stringify(o);if(!by.has(k))by.set(k,{col:d.col,o,p:[],n:[]});const g=by.get(k),{p,n}=d.m.raw,M=d.M,N=normalMat(M);
   for(let i=0;i<p.length;i+=3){const x=p[i],y=p[i+1],z=p[i+2],a=n[i],b=n[i+1],c=n[i+2];g.p.push(M[0]*x+M[4]*y+M[8]*z+M[12],M[1]*x+M[5]*y+M[9]*z+M[13],M[2]*x+M[6]*y+M[10]*z+M[14]);g.n.push(...norm([N[0]*a+N[3]*b+N[6]*c,N[1]*a+N[4]*b+N[7]*c,N[2]*a+N[5]*b+N[8]*c]))}}
  rec=null;return [...by.values()].map(g=>({m:up(g),col:g.col,o:g.o}));
 }
 function put(baked,M,far){for(const b of baked)list.push({m:b.m,M,col:b.col,o:far?{...b.o,cast:false}:b.o})}
 function bind(m,n){gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);if(n){gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12)}}
 function full(p,src,dst,d){gl.bindFramebuffer(gl.FRAMEBUFFER,dst?dst.f:null);gl.viewport(0,0,dst?dst.w:canvas.width,dst?dst.h:canvas.height);gl.useProgram(p.p);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,src.t);gl.uniform1i(p.u.uT,0);if(d)gl.uniform2f(p.u.uD,...d);gl.drawArrays(gl.TRIANGLES,0,3)}
 function skyU(u,sk,t){gl.uniform3fv(u.uTop,sk.top);gl.uniform3fv(u.uHor,sk.hor);gl.uniform3fv(u.uLow,sk.low);gl.uniform3fv(u.uSun,sk.sun);gl.uniform3fv(u.uSunCol,sk.sunCol);if(u.uStars)gl.uniform1f(u.uStars,sk.stars);if(u.uTime)gl.uniform1f(u.uTime,t)}
 function flush(){
  if(lost||!S)return;const useSh=q>0,post=two&&q>0;
  if(useSh){gl.bindFramebuffer(gl.FRAMEBUFFER,sh.f);gl.viewport(0,0,sh.w,sh.h);gl.clearColor(1,1,1,1);gl.enable(gl.DEPTH_TEST);gl.clear(16640);const {p,u}=P.shadow;gl.useProgram(p);gl.disableVertexAttribArray(1);gl.uniformMatrix4fv(u.uLP,false,S.lp);
   for(const d of list)if(d.o.cast!==false&&!d.o.kind){bind(d.m);gl.uniformMatrix4fv(u.uM,false,d.M);gl.drawArrays(gl.TRIANGLES,0,d.m.n)}}
  if(post){buffers();gl.bindFramebuffer(gl.FRAMEBUFFER,fb.ms)}else gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  gl.viewport(0,0,canvas.width,canvas.height);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);gl.clear(16640);
  {const {p,u}=P.main;gl.useProgram(p);skyU(u,S.sky,S.time);gl.uniformMatrix4fv(u.uVP,false,S.vp);gl.uniformMatrix4fv(u.uLP,false,S.lp);gl.uniform3fv(u.uEye,cam.eye);gl.uniform1f(u.uFog,S.fog);gl.uniform1f(u.uShOn,useSh?1:0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,sh.t);gl.uniform1i(u.uSh,0);
   let lastM=null;for(const d of list){if(lastM!==d.m){bind(d.m,true);lastM=d.m}const o=d.o;gl.uniformMatrix4fv(u.uM,false,d.M);gl.uniformMatrix3fv(u.uNM,false,normalMat(d.M));gl.uniform3fv(u.uCol,d.col);gl.uniform3fv(u.uGlow,o.glow||[0,0,0]);gl.uniform1f(u.uRough,o.rough??.45);gl.uniform1f(u.uMetal,o.metal||0);gl.uniform1f(u.uKind,o.kind||0);gl.drawArrays(gl.TRIANGLES,0,d.m.n)}}
  gl.disableVertexAttribArray(1);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  {const {p,u}=P.sky;gl.depthFunc(gl.LEQUAL);gl.useProgram(p);skyU(u,S.sky,S.time);gl.uniform3fv(u.uR,cam.right);gl.uniform3fv(u.uU,cam.up);gl.uniform3fv(u.uF,cam.fwd);gl.uniform2f(u.uTan,cam.tx,cam.ty);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthFunc(gl.LESS)}
  if(post){
   gl.disable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,fb.ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,fb.full.f);gl.blitFramebuffer(0,0,fb.w,fb.h,0,0,fb.w,fb.h,gl.COLOR_BUFFER_BIT,gl.NEAREST);
   const {a,b,c,d}=fb;full(P.bright,fb.full,a);full(P.blur,a,b,[1/a.w,0]);full(P.blur,b,a,[0,1/a.h]);full(P.blur,a,c,[1/c.w,0]);full(P.blur,c,d,[0,1/c.h]);full(P.blur,d,c,[1.6/c.w,0]);full(P.blur,c,d,[0,1.6/c.h]);
   const {p,u}=P.comp;gl.useProgram(p);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,a.t);gl.uniform1i(u.uB,1);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,d.t);gl.uniform1i(u.uB2,2);full(P.comp,fb.full,null);
  }
 }
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true});
 canvas.addEventListener('webglcontextrestored',()=>{try{init();lost=false;canvas.dispatchEvent(new Event('gfxrestored'))}catch{}});
 new ResizeObserver(resize).observe(canvas);resize();
 return {ok:true,scene,draw,bake,put,flush,pace,trs,mul,norm,
  pre(m){S.pre=m},get aspect(){return W/H},get quality(){return q},get lost(){return lost},
  ray(px,py){const x=(px/W*2-1)*cam.tx,y=(1-py/H*2)*cam.ty;return {o:cam.eye,d:norm([0,1,2].map(k=>cam.fwd[k]+cam.right[k]*x+cam.up[k]*y))}}};
};
})();
