/* Night of Lanterns: cinematic renderer for WebGL2. No libraries, no image files.
   One frame: lamp shadow -> mirrored world for puddles -> world in HDR -> rain -> depth of field, glow, film colour.
   Stone, plaster, cobbles, wood, metal and clay are painted once by the graphics chip when the page opens. */
(()=>{
'use strict';
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
function mul(a,b){const o=new Float32Array(16);for(let j=0;j<4;j++)for(let i=0;i<4;i++)o[j*4+i]=a[i]*b[j*4]+a[4+i]*b[j*4+1]+a[8+i]*b[j*4+2]+a[12+i]*b[j*4+3];return o}
function look(eye,at,up=[0,1,0]){const z=norm(sub(eye,at)),x=norm(cross(up,z)),y=cross(z,x);return {m:new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]),x,y,z}}
const lens=(tx,ty,n,f)=>new Float32Array([1/tx,0,0,0,0,1/ty,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]);
const LIGHTS=6;

/* ---------- Painting the surfaces ---------- */
const NOISE=`
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n+7.1));}
float vn(vec2 p,float per){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);vec2 j=i+1.;i=mod(i,per);j=mod(j,per);
 return mix(mix(h1(i),h1(vec2(j.x,i.y)),f.x),mix(h1(vec2(i.x,j.y)),h1(j),f.x),f.y);}
float fbm(vec2 p,float per){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p,per);p=p*2.+17.;p=mod(p,per*2.);per*=2.;a*=.5;}return s;}
vec3 cells(vec2 p,float per){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=mod(i+g,per),o=h2(c)*.72+.14;float d=length(g+o-f);if(d<a){b=a;a=d;id=h1(c+3.3);}else if(d<b)b=d;}return vec3(a,b,id);}
`;
const PAINT=`#version 300 es
precision highp float;precision highp int;in vec2 v;uniform int uLayer,uPass;uniform float uSize;out vec4 o;
${NOISE}
// One surface: colour and roughness come back through the last two arguments, height is the answer
float surf(vec2 u,out vec3 c,out float r){
 float h=0.;c=vec3(.5);r=.7;
 if(uLayer==0){ // limestone blocks
  float w=(fbm(u*8.,8.)-.5)*.035;vec2 p=u+vec2(w,(fbm(u*8.+3.7,8.)-.5)*.03);p=fract(p);
  float y=p.y*6.,row=floor(y),n=3.+floor(h1(vec2(row,4.))*2.);float x=p.x*n+h1(vec2(row,9.))*.8,col=mod(floor(x),n);
  vec2 f=vec2(fract(x),fract(y)),e=min(f,1.-f)*vec2(1./n,1./6.);float d=min(e.x,e.y),id=h1(vec2(col,row)+1.7);
  float face=smoothstep(.002,.016,d),g=fbm(u*32.,32.),b=fbm(u*6.+id*9.,6.);
  h=face*(.55+id*.22)+face*(g-.5)*.3+face*(b-.5)*.25;
  c=mix(vec3(.47,.42,.35),vec3(.60,.53,.43),id);c*=.72+.5*g;c=mix(c,vec3(.34,.33,.31),smoothstep(.45,.75,b)*.5);
  c=mix(vec3(.30,.275,.24)*(.7+.5*g),c,face);r=mix(.95,.72+.2*g,face);
 }else if(uLayer==1){ // old plaster
  float a=fbm(u*5.,5.),g=fbm(u*40.,40.);vec3 k=cells(u*7.+a*.9,7.);float crack=smoothstep(.0,.025,k.y-k.x)*.5+.5,peel=smoothstep(.56,.60,a+.06*g);
  crack=mix(1.,crack,smoothstep(.5,.62,fbm(u*4.+9.,4.)));
  h=.62+(a-.5)*.25+(g-.5)*.07-(1.-crack)*.35-peel*.28+peel*(g-.5)*.3;
  c=mix(vec3(.62,.56,.47),vec3(.50,.45,.39),smoothstep(.3,.7,fbm(u*3.+5.,3.)))*(.86+.25*g);c=mix(c,vec3(.43,.34,.26)*(.7+.6*g),peel);c*=.65+.35*crack;r=.86+.1*g;
 }else if(uLayer==2){ // worn street stones
  vec2 p=u*9.+(vec2(fbm(u*9.,9.),fbm(u*9.+4.,9.))-.5)*.55;vec3 k=cells(p,9.);float e=k.y-k.x,g=fbm(u*48.,48.);
  float s=smoothstep(.02,.24,e);h=s*(.62+.22*k.z)+s*(g-.5)*.14+s*.14*(1.-k.x);
  c=mix(vec3(.27,.26,.25),vec3(.44,.41,.37),k.z)*(.75+.45*g);c=mix(vec3(.10,.09,.08)*(.6+.8*g),c,s);r=mix(.95,.52+.2*g,s);
 }else if(uLayer==3){ // weathered planks, grain along y
  float x=u.x*5.,p=floor(x),f=fract(x),id=h1(vec2(p,2.));float d=min(f,1.-f);
  float g=fbm(vec2(u.x*64.,u.y*4.+floor(id*4.)),64.),l=vn(vec2(u.x*128.,u.y*3.),128.);float gap=smoothstep(.01,.06,d);
  h=gap*(.6+id*.15)+gap*(g-.5)*.34+gap*(l-.5)*.1;c=mix(vec3(.23,.145,.085),vec3(.36,.25,.165),id)*(.5+.95*g);c*=.35+.65*gap;r=.62+.28*g;
  vec2 q=vec2(f-.5,fract(u.y*3.)-.5);float nail=smoothstep(.028,.018,length(q*vec2(.2,.333)*2.));h+=nail*.3;c=mix(c,vec3(.12,.11,.10),nail);r=mix(r,.42,nail);
 }else if(uLayer==4){ // iron and rust
  float a=fbm(u*6.,6.),g=fbm(u*48.,48.),k=smoothstep(.44,.6,a+.12*g);h=.5+k*(g-.35)*.45;c=mix(vec3(.085,.085,.09),vec3(.30,.135,.055)*(.5+g),k);r=mix(.38,.9,k);
 }else{ // clay and cloth
  float g=fbm(u*64.,64.),a=fbm(u*6.,6.);h=.5+(g-.5)*.2+(a-.5)*.1;c=vec3(.8)*(.72+.4*a)*(.85+.3*g);r=.85;
 }
 return clamp(h,0.,1.);}
void main(){vec3 c,t;float r,q;float h=surf(v,c,r);
 if(uPass==0){o=vec4(sqrt(c),h);return;}
 float e=1./uSize,a=surf(fract(v+vec2(e,0)),t,q),b=surf(fract(v+vec2(0,e)),t,q),depth=uLayer==2?22.:uLayer==0?15.:uLayer==3?12.:10.;
 vec2 n=vec2(h-a,h-b)*depth*uSize/512.;float w=0.;for(int i=0;i<6;i++){float k=float(i)*1.047;w+=surf(fract(v+vec2(cos(k),sin(k))*.011),t,q);}
 o=vec4(normalize(vec3(n,1.)).xy*.5+.5,r,clamp(1.-(w/6.-h)*1.9,.25,1.));}`;
const QUAD=`#version 300 es
layout(location=0) in vec2 aQ;out vec2 v;void main(){v=aQ*.5+.5;gl_Position=vec4(aQ,0.,1.);}`;

const FAR=QUAD.replace('0.,1.)','1.,1.)');
/* ---------- Light and air, shared by everything ---------- */
const AIR=`
uniform vec3 uEye,uAir,uSkyTop,uSkyLow;uniform vec4 uL[${LIGHTS}];uniform vec3 uLC[${LIGHTS}];uniform float uFog,uTime;
uniform vec4 uBank,uHole;uniform vec3 uBankR;
#ifdef KEY
uniform highp sampler2DShadow uSh;uniform mat4 uShM;uniform float uShOn;
float keyShade(vec3 p,float bias){vec4 q=uShM*vec4(p,1.);if(q.w<.02)return 0.;vec3 s=q.xyz/q.w*.5+.5;float edge=1.-smoothstep(.40,.5,length(s.xy-.5));if(edge<=0.)return 0.;
 if(uShOn<.5)return edge;float z=s.z-bias,a=0.;vec2 e=vec2(1.1/1024.);a+=texture(uSh,vec3(s.xy+e*vec2(-.7,-.7),z));a+=texture(uSh,vec3(s.xy+e*vec2(.9,-.5),z));a+=texture(uSh,vec3(s.xy+e*vec2(-.5,.9),z));a+=texture(uSh,vec3(s.xy+e*vec2(.7,.7),z));return a*.25*edge;}
float keyAir(vec3 p){vec4 q=uShM*vec4(p,1.);if(q.w<.02)return 0.;vec3 s=q.xyz/q.w*.5+.5;float edge=1.-smoothstep(.36,.5,length(s.xy-.5));if(edge<=0.)return 0.;return uShOn<.5?edge:edge*texture(uSh,vec3(s.xy,s.z-.0006));}
#endif
// Lamplight scattered by the fog between the eye and a point: exact for an even fog
float glowAir(vec3 o,vec3 d,float t,vec3 l){vec3 q=o-l;float b=dot(d,q),h=sqrt(max(dot(q,q)-b*b,.0009));return (atan((t+b)/h)-atan(b/h))/h;}
// A bank of fog with soft edges: exact depth of fog between the eye and a point, for an egg that is thick in the middle
float egg(vec3 o,vec3 d,float t,vec3 c,vec3 r,out float m){vec3 q=(o-c)/r,e=d/r;float A=dot(e,e),B=dot(q,e),C=dot(q,q)-1.,h=B*B-A*C;m=0.;if(h<=0.)return 0.;h=sqrt(h);float a=max((-B-h)/A,0.),b=min((-B+h)/A,t);if(b<=a)return 0.;m=a+(b-a)*.35;return C*(a-b)+B*(a*a-b*b)+A*(a*a*a-b*b*b)/3.;}
vec3 bank(vec3 col,vec3 d,float t){if(uBank.w<=0.)return col;float m,n,I=egg(uEye,d,t,uBank.xyz,uBankR,m);if(I<=0.)return col;vec3 p=uEye+d*m;
 float w=.8+.42*sin(p.x*2.1+uTime*.23+2.*sin(p.y*1.7-uTime*.31))*sin(p.z*1.7-uTime*.19+p.y*2.3)+.2*sin(p.x*5.3-uTime*.4+p.y*4.1)*sin(p.z*4.7+uTime*.3);
 vec3 u=(uHole.xyz-uBank.xyz)/(uBankR+.5);float I2=egg(uEye,d,t,uHole.xyz,vec3(uHole.w),n)*1.15*max(0.,1.-dot(u,u)),T=max(0.,I*w),k=uBank.w*T*exp(-I2*1.6/(T+.35));vec3 g=mix(uAir,vec3(dot(uAir,vec3(.33))),.45)*1.9;for(int i=0;i<${LIGHTS};i++)if(uL[i].w>0.){vec3 L=uL[i].xyz-p;g+=uLC[i]*.05/(dot(L,L)+.7);}return mix(col,g,1.-exp(-k));}
vec3 air(vec3 col,vec3 d,float t,float jitter){
 float a=1.-exp(-t*uFog);vec3 s=uAir*a;float k=uFog*.085;
#ifdef KEY
 {vec3 L=uL[0].xyz;float t0=max(0.,dot(L-uEye,d)-5.5),t1=min(t,dot(L-uEye,d)+5.5);if(t1>t0&&uLC[0].r>.003){float st=(t1-t0)/float(STEPS),g=0.;for(int i=0;i<STEPS;i++){vec3 p=uEye+d*(t0+st*(float(i)+jitter));vec3 q=p-L;g+=keyAir(p)/(dot(q,q)+.3);}s+=uLC[0]*g*st*k*1.5;}}
 for(int i=1;i<${LIGHTS};i++)
#else
 for(int i=0;i<${LIGHTS};i++)
#endif
 if(uL[i].w>0.)s+=uLC[i]*glowAir(uEye,d,t,uL[i].xyz)*k;
 return bank(col*exp(-t*uFog)+s,d,t);}
vec3 night(vec3 d){float y=max(d.y,0.);vec3 c=mix(uSkyLow,uSkyTop,pow(y,.45));vec2 p=d.xz/(y+.25)*1.3+uTime*.006;
 float n=sin(p.x*1.7+sin(p.y*2.3))*.5+sin(p.y*3.1+p.x*1.3+sin(p.x*4.1))*.3+sin(p.x*6.3-p.y*5.2)*.13;return c*(1.+.35*n*smoothstep(.02,.4,y));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`;
const WVS=`#version 300 es
precision highp float;
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec3 aU;layout(location=3) in vec4 aT;
uniform mat4 uVP,uM;out vec3 vP,vN,vT;out vec2 vU;out float vA;flat out float vM;
void main(){vec4 w=uM*vec4(aP,1.);vP=w.xyz;vN=mat3(uM)*aN;vU=aU.xy;vM=aU.z;vT=aT.rgb;vA=aT.a;gl_Position=uVP*w;}`;
const WFS=(d)=>`#version 300 es
${d}
precision highp float;precision highp sampler2DArray;
in vec3 vP,vN,vT;in vec2 vU;in float vA;flat in float vM;out vec4 o;
uniform sampler2DArray uA,uB;uniform float uWet,uRain,uGlowK,uSelf,uWin[9];uniform vec3 uCapA,uCapB;uniform vec4 uStep[4];
#ifdef MIRROR
uniform sampler2D uMir;uniform vec2 uRes;uniform float uMirOn;
#endif
${AIR}
// Soft shadow of the walker, as a rounded post between two points
float person(vec3 p,vec3 l){if(uCapA.y<-50.||uSelf>.5)return 1.;vec3 u=l-p,v=uCapB-uCapA,w=p-uCapA;float a=dot(u,u),b=dot(u,v),c=dot(v,v),d=dot(u,w),e=dot(v,w),D=max(a*c-b*b,1e-5);float s=clamp((b*e-c*d)/D,0.,1.),t=clamp((b*s+e)/c,0.,1.);s=clamp((b*t-d)/a,0.,1.);float g=length(w+u*s-v*t),soft=.05+.22*s;return smoothstep(.17-soft*.4,.17+soft,g);}
float ripple(vec2 p,float s){p*=s;vec2 i=floor(p),f=fract(p)-.5;vec2 r=fract(sin(vec2(dot(i,vec2(127.1,311.7)),dot(i,vec2(269.5,183.3))))*43758.5);float t=fract(uTime*(.7+.5*r.x)+r.y);float d=length(f-(r-.5)*.5);return sin(clamp((d-t*.45)*42.,-6.28,6.28))*smoothstep(.45,.0,abs(d-t*.45)*6.)*(1.-t)*step(.25,r.x);}
void main(){
 vec3 E=uEye-vP;float dist=length(E);vec3 V=E/dist,Ng=normalize(vN),d=-V;if(uSelf>.5&&dot(Ng,V)<0.)Ng=-Ng;
#ifdef CLIP
 if(vP.y<.015)discard;
#endif
 float jit=fract(ign(gl_FragCoord.xy)+floor(uTime*60.)*.618);
 if(vM>5.5){ // things that shine: lamp glass, windows
  float w=vM>6.5?(.78+.22*sin(vU.x*9.)*sin(vU.x*23.+1.))*(.012+uWin[int(vA+.5)]):1.;o=vec4(air(vT*uGlowK*w,d,dist,jit),dist);return;}
 float sc=vM<.5?.42:vM<1.5?.34:vM<2.5?.5:vM<3.5?.8:1.;vec2 uv=vU*sc;
 vec3 dx=dFdx(vP),dy=dFdy(vP);vec2 ux=dFdx(vU),uy=dFdy(vU);
 vec3 T=normalize(dx*uy.y-dy*ux.y+1e-7),B=normalize(dy*ux.x-dx*uy.x+1e-7);float det=sign(ux.x*uy.y-ux.y*uy.x);T*=det;B*=det;
#ifdef DEEP
 if(vM<3.5&&dist<9.){vec3 Vt=vec3(dot(V,T),dot(V,B),max(dot(V,Ng),.25));float h0=texture(uA,vec3(uv,vM)).a;vec2 of=Vt.xy/max(Vt.z,.5)*smoothstep(.12,.5,dot(V,Ng))*sc*(vM>1.5&&vM<2.5?.045:.03);uv+=of*(h0-.6);h0=texture(uA,vec3(uv,vM)).a;uv+=of*(h0-.6)*.5;}
#endif
 vec4 a=texture(uA,vec3(uv,vM)),b=texture(uB,vec3(uv,vM));
 vec3 alb=a.rgb*a.rgb*vT;float big=texture(uB,vec3(vP.xz*.045+vP.y*.021,1.)).z,mid=texture(uA,vec3(vP.xz*.11+vP.y*.05,1.)).g;
 vec2 nt=(b.xy*2.-1.);float k0=(vM<1.5?.72:.9)*mix(.45,1.,smoothstep(.05,.45,dot(V,Ng)))*(uSelf>.5?.35:1.);float rough=b.z,ao=min(vA,1.)*b.w;vec3 N=normalize(Ng+T*nt.x*k0+B*nt.y*k0);
 float up=smoothstep(.55,.95,Ng.y),pud=0.,run=0.;
 if(uWet>0.){
  float soak=uWet*(up>.5?1.:smoothstep(.35,.8,mid+.25*(1.-smoothstep(0.,2.,vP.y))));
  alb*=mix(1.,.52,soak);rough=mix(rough,rough*(up>.5?.42:.66),soak);
  if(vA>1.5){pud=1.;ao=1.;alb=vec3(.004,.007,.009);vec2 p=vP.xz;float t=uTime;vec2 g=vec2(cos(p.x*1.3+p.y*.6+t*.9)*.035+cos(p.x*4.1-p.y*2.2+t*1.7)*.022+cos(p.x*9.7+p.y*7.1+t*2.9)*.012,cos(p.y*1.1-p.x*.5+t*.8)*.035+cos(p.y*3.7+p.x*2.6+t*1.5)*.024+cos(p.y*10.3-p.x*6.+t*3.1)*.012);if(uRain>0.&&dist<16.){float e=.012,r0=ripple(p,2.2),r1=ripple(p+vec2(e,0),2.2),r2=ripple(p+vec2(0,e),2.2);g+=vec2(r0-r1,r0-r2)*.8*uRain;}N=normalize(vec3(g.x,1.,g.y)*vec3(1.6,1.,1.6));}
  else if(up>.5&&vM>1.5&&vM<2.5){pud=smoothstep(.54,.66,texture(uA,vec3(vP.xz*.16+.31,1.)).g*1.05+(.55-a.a)*.42)*uWet;
   float rp=0.;if(uRain>.0&&dist<12.){float e=.012;vec2 p=vP.xz;float r0=ripple(p,3.2)+ripple(p+5.3,4.7),r1=ripple(p+vec2(e,0),3.2)+ripple(p+vec2(e+5.3,5.3),4.7),r2=ripple(p+vec2(0,e),3.2)+ripple(p+vec2(5.3,e+5.3),4.7);
    vec2 sp=vec2(0);for(int i=0;i<4;i++){vec2 q=vP.xz-uStep[i].xy;float g=length(q)+1e-4,t=uStep[i].z;if(t<1.4&&g<1.2)sp+=q/g*sin((g-t*.75)*46.)*exp(-abs(g-t*.75)*9.)*(1.-t/1.4)*uStep[i].w;}
    N=normalize(mix(N,vec3((r0-r1)*.9*uRain+sp.x,1.,(r0-r2)*.9*uRain+sp.y),pud));}else N=normalize(mix(N,vec3(0,1,0),pud));
   alb*=mix(1.,.42,pud);rough=mix(rough,.045,pud);ao=mix(ao,vA,pud);}
 }
 if(uSelf>.5)rough=max(rough,.74);
 rough=clamp(rough+min(.18,length(fwidth(N))*.22),.04,1.);
 float nv=clamp(dot(N,V),.04,1.);vec3 F0=vec3(mix(.04,.022,pud));if(vM>3.5&&vM<4.5)F0=mix(vec3(.2),vec3(.05),smoothstep(.5,.8,b.z));
 float al=rough*rough,a2=al*al;if(uSelf<.5&&uCapA.y>-50.){vec3 w=vP-vec3(uCapA.x,uCapA.y-.3,uCapA.z);ao*=mix(.45,1.,smoothstep(.1,.55,length(w*vec3(1.,.8,1.))));}
 vec3 c=alb*ao*(mix(uSkyLow*.55,uSkyTop*1.9+uAir*.9,N.y*.5+.5)+uAir*.35);
 for(int i=0;i<${LIGHTS};i++){if(uL[i].w<=0.)continue;vec3 L=uL[i].xyz-vP;float l2=dot(L,L),r=uL[i].w,w=clamp(1.-l2*l2/(r*r*r*r),0.,1.);if(w<=0.)continue;float ln=sqrt(l2);L/=ln;float s=1.;
#ifdef KEY
  if(i==0)s=keyShade(vP+Ng*.03,.0006);
#endif
  if(i>0)s*=person(vP,uL[i].xyz);
  float at=w*w/(l2+(uSelf>.5?.5:.12)),nl=max(dot(N,L),0.);vec3 Lc=uLC[i]*at;
  // a little light that bounced off the opposite wall: soft, warm, from everywhere
  c+=alb*Lc*ao*(.055+.05*clamp(dot(N,L)*.5+.5,0.,1.));
  if(nl<=0.||s<=0.)continue;vec3 H=normalize(L+V+1e-5);float nh=clamp(dot(N,H),0.,1.),vh=clamp(dot(V,H),0.,1.),dd=nh*nh*(a2-1.)+1.;
  float D=a2/(3.1416*dd*dd+1e-6),k=al*.5+.0001,G=.25/((nl*(1.-k)+k)*(nv*(1.-k)+k));vec3 F=F0+(1.-F0)*pow(1.-vh,5.);
  float micro=clamp(ao*1.5,0.,1.);c+=(alb*.3183*(1.-F)*mix(micro,1.,nl)+min(D*G,9.)*F*micro)*Lc*nl*s*3.1416;}
#ifdef MIRROR
 if(uMirOn>.5&&up>.5&&abs(vP.y)<.07){vec2 q=gl_FragCoord.xy/uRes;q.y=1.-q.y;vec4 cl=vec4(0);float fr=F0.x+(1.-F0.x)*pow(1.-clamp(V.y,0.,1.),5.);
  q=gl_FragCoord.xy/uRes+N.xz*vec2(.055,.085)*mix(.55,1.,pud);float lod=mix(4.6,.4,pud)+rough*1.2;cl=textureLod(uMir,clamp(q,.002,.998),lod);c=mix(c,c*(1.-fr),pud)+cl.rgb*fr*mix(.42*uWet,1.,pud)*mix(.5,1.,ao);}
#endif
 c=air(c,d,dist,jit);if(!(c.r+c.g+c.b<1e4))c=vec3(0);o=vec4(c,dist);}`;
const SKY=(d)=>`#version 300 es
${d}
precision highp float;in vec2 v;out vec4 o;uniform mat3 uRay;${AIR}
void main(){vec3 d=normalize(uRay*vec3(v*2.-1.,1.));
#ifdef CLIP
 d.y=abs(d.y);
#endif
 vec3 c=night(d);float g=exp(-max(d.y,0.)*5.);c=mix(c,uAir*1.15,g*.85);float j=fract(ign(gl_FragCoord.xy)+floor(uTime*60.)*.618);vec3 s=air(vec3(0),d,40.,j)-uAir*(1.-exp(-40.*uFog));o=vec4(c+s,60.);}`;
const SHV=`#version 300 es
layout(location=0) in vec3 aP;layout(location=2) in vec3 aU;uniform mat4 uVP,uM;void main(){gl_Position=aU.z>5.5?vec4(2.,2.,2.,1.):uVP*uM*vec4(aP,1.);}`;
const SHF=`#version 300 es
precision mediump float;void main(){}`;
// Rain, splashes and flames: small cards placed by the graphics chip
const RVS=`#version 300 es
precision highp float;
layout(location=0) in vec2 aQ;layout(location=1) in vec4 aS;uniform mat4 uVP;uniform vec3 uEye,uRight;uniform vec4 uL[${LIGHTS}];uniform vec3 uLC[${LIGHTS}];uniform float uTime,uMode,uFog;uniform vec3 uAir;out vec2 q;out vec3 c;out float k;
void main(){q=aQ;vec3 p;
 if(uMode<.5){vec3 box=vec3(11.,8.,13.);p=aS.xyz*box;p.y-=uTime*(7.5+aS.w*2.5);p.x+=uTime*.55;p=mod(p-uEye+box*.5,box)-box*.5+uEye;float d=length(p-uEye);
  vec3 dir=normalize(vec3(-.07,1.,0.));p+=dir*aQ.y*(.13+.1*aS.w)+uRight*aQ.x*.0021*(.6+d*.33);k=.32*smoothstep(.35,1.3,d)*exp(-d*uFog);}
 else{float cyc=uTime*(2.2+aS.w)+aS.w*17.,t=fract(cyc),n=floor(cyc);vec2 g=fract(aS.xz+n*vec2(.618,.414));p=vec3((g.x-.5)*9.+uEye.x,.012,(g.y-.5)*13.+uEye.z-3.);float s=.012+.03*t;p+=uRight*aQ.x*s+vec3(0,(aQ.y*.5+.5)*.05*(1.-t)*(.5+t),0);k=.75*(1.-t)*exp(-length(p-uEye)*uFog);}
 c=uAir*.7;for(int i=0;i<${LIGHTS};i++)if(uL[i].w>0.){vec3 l=uL[i].xyz-p;float l2=dot(l,l),r=uL[i].w;c+=uLC[i]/(l2+.3)*.42*pow(clamp(1.-l2/(r*r),0.,1.),2.);}
 gl_Position=uVP*vec4(p,1.);}`;
const RFS=`#version 300 es
precision highp float;in vec2 q;in vec3 c;in float k;uniform float uMode;out vec4 o;void main(){float a=uMode<.5?(1.-abs(q.x))*(1.-q.y*q.y):smoothstep(1.,.2,length(q));o=vec4(c*a*k,0.);}`;
const FVS=`#version 300 es
precision highp float;layout(location=0) in vec2 aQ;uniform mat4 uVP;uniform vec3 uRight,uAt;uniform float uSize;out vec2 q;void main(){q=aQ;gl_Position=uVP*vec4(uAt+uRight*aQ.x*uSize*.6+vec3(0,(aQ.y+.55)*uSize,0),1.);}`;
const FFS=`#version 300 es
precision highp float;in vec2 q;uniform float uTime,uPow;out vec4 o;void main(){vec2 p=q;float y=p.y*.5+.5;p.x+=sin(y*5.-uTime*7.)*.10*y+sin(y*11.-uTime*12.)*.05*y;float w=max(.62*sqrt(max(y,0.))*(1.-y)*1.9,.002);float a=smoothstep(w,w*.25,abs(p.x))*smoothstep(0.,.1,y)*smoothstep(1.,.75,y);vec3 c=mix(vec3(.25,.35,1.)*.6,vec3(1.,.50,.13),smoothstep(.0,.22,y));c=mix(c,vec3(1.,.82,.45)*1.7,smoothstep(w*.75,0.,abs(p.x))*smoothstep(.1,.35,y));o=vec4(c*a*uPow,0.);}`;
/* ---------- After the picture is taken ---------- */
const DOWN=`#version 300 es
precision highp float;in vec2 v;uniform sampler2D uT;uniform vec2 uD;uniform float uFirst;out vec4 o;
vec4 s(vec2 p){vec4 c=texture(uT,p);if(uFirst>.5){c.rgb=min(c.rgb,vec3(30.));c.rgb/=1.+max(c.r,max(c.g,c.b))*.12;}return c;}
void main(){o=(s(v)*4.+s(v+uD)+s(v-uD)+s(v+vec2(uD.x,-uD.y))+s(v-vec2(uD.x,-uD.y)))/8.;}`;
const UP=`#version 300 es
precision highp float;in vec2 v;uniform sampler2D uT;uniform vec2 uD;uniform float uK;out vec4 o;
void main(){vec4 c=texture(uT,v)*4.;c+=(texture(uT,v+vec2(uD.x,0))+texture(uT,v-vec2(uD.x,0))+texture(uT,v+vec2(0,uD.y))+texture(uT,v-vec2(0,uD.y)))*2.;c+=texture(uT,v+uD)+texture(uT,v-uD)+texture(uT,v+vec2(uD.x,-uD.y))+texture(uT,v-vec2(uD.x,-uD.y));o=c/16.*uK;}`;
const FILM=`#version 300 es
precision highp float;in vec2 v;uniform sampler2D uT,uB,uS;uniform vec2 uRes;uniform float uTime,uBloom,uFocus,uDof,uColour,uExp;out vec4 o;
vec3 aces(vec3 x){x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*x;}
void main(){vec2 q=v-.5;float r2=dot(q,q);vec3 c;float z=texture(uT,v).a;
 if(uColour>.5){vec2 k=q*r2*.007;c=vec3(texture(uT,v-k).r,texture(uT,v).g,texture(uT,v+k).b);}else c=texture(uT,v).rgb;
 if(uDof>.5){float b=clamp(abs(1./max(z,.3)-1./uFocus)*2.1-.16,0.,1.)*.85;if(b>0.)c=mix(c,texture(uS,v).rgb,b);}
 c=mix(c,texture(uB,v).rgb,.14*uBloom);c*=uExp;
 if(uColour>.5){c=max(aces(c*1.05),0.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.06);c+=vec3(-.004,.003,.014)*(1.-smoothstep(0.,.35,l));c*=1.-r2*.75;}else c=c/(1.+c*.0);
 c=pow(clamp(c,0.,1.),vec3(1./2.2));float g=fract(sin(dot(floor(v*uRes)+fract(uTime*7.)*91.,vec2(12.9898,78.233)))*43758.5453)-.5;c+=g*(uColour>.5?.022:.004);o=vec4(c,1.);}`;

window.LanternGfx=function(canvas,{quality}={}){
 const gl=canvas.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)return {ok:false};
 if(!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))return {ok:false};
 let aniso;const coarse=matchMedia('(pointer:coarse)').matches;
 const fixed=Number.isInteger(quality);let q=fixed?quality:coarse?1:2,lost=false,sharp=1,P,tex,sh,fb=null,cards,quad,slow=0,count=0,W=1,H=1;
 const show={fog:1,mirror:1,glow:1,film:1,shadow:1,rain:1};
 const meshes=[];
 function prog(v,f){const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(p,o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(o))}
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw Error(gl.getProgramInfoLog(p));const u={};for(let k=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)-1;k>=0;k--){const n=gl.getActiveUniform(p,k).name;u[n.replace('[0]','')]=gl.getUniformLocation(p,n)}return {p,u}}
 const clampT=(t,min,mag)=>{gl.texParameteri(t,gl.TEXTURE_MIN_FILTER,min);gl.texParameteri(t,gl.TEXTURE_MAG_FILTER,mag);gl.texParameteri(t,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(t,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)};
 function target(w,h,mips=1,depth){w=Math.max(2,w|0);h=Math.max(2,h|0);const t=gl.createTexture(),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,mips,gl.RGBA16F,w,h);clampT(gl.TEXTURE_2D,mips>1?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR,gl.LINEAR);
  gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);let rb=null;if(depth){rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb)}return {t,f,rb,w,h}}
 const drop=x=>{if(x){gl.deleteFramebuffer(x.f);gl.deleteTexture(x.t);if(x.rb)gl.deleteRenderbuffer(x.rb)}};
 function upload(m){m.vao=gl.createVertexArray();gl.bindVertexArray(m.vao);gl.bindBuffer(gl.ARRAY_BUFFER,m.b=gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,m.v,m.dynamic?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);[[0,3,0],[1,3,12],[2,3,24],[3,4,36]].forEach(([l,s,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,52,o)});
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.e=gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,m.i,gl.STATIC_DRAW);gl.bindVertexArray(null);m.n=m.i.length}
 /* A place is one big mesh. Its triangles are sorted into boxes about 3 m long, and a box that the camera or the lamp can't see is not drawn. */
 function boxes(m){
  const I=m.i,V=m.v,n=I.length/3,of=new Map();for(let k=0;k<n;k++){let x=0,z=0;for(let j=0;j<3;j++){const o=I[k*3+j]*13;x+=V[o];z+=V[o+2]}x/=3;z/=3;const key=Math.abs(x)>7?'f'+Math.floor(x/14)+','+Math.floor(z/14):'n'+Math.floor(z/3);let b=of.get(key);if(!b)of.set(key,b={t:[],lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]});b.t.push(k);for(let j=0;j<3;j++){const o=I[k*3+j]*13;for(let q=0;q<3;q++){const v=V[o+q];if(v<b.lo[q])b.lo[q]=v;if(v>b.hi[q])b.hi[q]=v}}}
  const out=new Uint32Array(I.length);let at=0;m.parts=[...of.values()].map(b=>{const o=at;for(const k of b.t){out[at++]=I[k*3];out[at++]=I[k*3+1];out[at++]=I[k*3+2]}return {o,n:at-o,lo:b.lo,hi:b.hi}});m.i=out}
 function seen(b,M){let a=63;for(let k=0;k<8&&a;k++){const x=k&1?b.hi[0]:b.lo[0],y=k&2?b.hi[1]:b.lo[1],z=k&4?b.hi[2]:b.lo[2],w=M[3]*x+M[7]*y+M[11]*z+M[15],X=M[0]*x+M[4]*y+M[8]*z+M[12],Yy=M[1]*x+M[5]*y+M[9]*z+M[13],Z=M[2]*x+M[6]*y+M[10]*z+M[14];a&=(X<-w?1:0)|(X>w?2:0)|(Yy<-w?4:0)|(Yy>w?8:0)|(Z<-w?16:0)|(Z>w?32:0)}return !a}
 let drawn=0,from=null;
 function put(m,M){gl.bindVertexArray(m.vao);if(!m.parts){gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0);drawn+=m.n/3;return}
  // Nearest first: what stands behind something else is then never painted
  const E=from;for(const b of m.parts){b.see=seen(b,M);if(b.see&&E){let d=0;for(let k=0;k<3;k++){const v=Math.max(b.lo[k]-E[k],0,E[k]-b.hi[k]);d+=v*v}b.d=d}}if(E)m.order=(m.order||m.parts.slice()).sort((a,b)=>a.d-b.d);
  for(const b of E?m.order:m.parts)if(b.see){gl.drawElements(gl.TRIANGLES,b.n,gl.UNSIGNED_INT,b.o*4);drawn+=b.n/3}}
 const full=()=>{gl.bindVertexArray(quad);gl.drawArrays(gl.TRIANGLES,0,3)};
 function paint(){
  const S=q>1?1024:512,pr=prog(QUAD,PAINT),make=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,Math.log2(S)+1,gl.RGBA8,S,S,6);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.LINEAR);if(aniso)gl.texParameterf(gl.TEXTURE_2D_ARRAY,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(q>1?8:4,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));return t};
  const A=make(),B=make(),f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,S,S);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.useProgram(pr.p);gl.uniform1f(pr.u.uSize,S);
  [A,B].forEach((t,k)=>{for(let l=0;l<6;l++){gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,t,0,l);gl.uniform1i(pr.u.uLayer,l);gl.uniform1i(pr.u.uPass,k);full()}});
  for(const t of [A,B]){gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.generateMipmap(gl.TEXTURE_2D_ARRAY)}gl.deleteFramebuffer(f);gl.deleteProgram(pr.p);return {A,B};
 }
 function init(){
  aniso=gl.getExtension('EXT_texture_filter_anisotropic');
  quad=gl.createVertexArray();gl.bindVertexArray(quad);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const best='#define KEY\n#define MIRROR\n'+(q>1?'#define DEEP\n#define STEPS 18\n':'#define STEPS 8\n'),key=q>0?best:'#define STEPS 1\n';
  P={world:prog(WVS,WFS(key)),back:prog(FAR,SKY(q>0?'#define KEY\n#define STEPS 12\n':'')),shadow:prog(SHV,SHF),rain:prog(RVS,RFS),flame:prog(FVS,FFS),down:prog(QUAD,DOWN),up:prog(QUAD,UP),film:prog(QUAD,FILM)};
  if(q>0){P.worldM=prog(WVS,WFS('#define CLIP\n'));P.backM=prog(FAR,SKY(''))}
  tex=paint();
  const S=1024,t=gl.createTexture(),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,S,S);clampT(gl.TEXTURE_2D,gl.LINEAR,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);gl.drawBuffers([gl.NONE]);sh={t,f,S};
  const N=2600,s=new Float32Array(N*4);let r=7;for(let k=0;k<s.length;k++){r=(r*16807)%2147483647;s[k]=r/2147483647}
  cards=gl.createVertexArray();gl.bindVertexArray(cards);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,s,gl.STATIC_DRAW);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,0,0);gl.vertexAttribDivisor(1,1);gl.bindVertexArray(null);
  fb=null;for(const m of meshes)upload(m);
 }
 try{init()}catch(e){console.warn(e);return {ok:false,why:String(e)}}
 function resize(){const r=canvas.getBoundingClientRect(),cap=[.45e6,.95e6,2.1e6][q];W=Math.max(1,r.width);H=Math.max(1,r.height);const d=Math.min(devicePixelRatio||1,[1,1.5,2][q],Math.sqrt(cap/(W*H)))*sharp,w=Math.round(W*d),h=Math.round(H*d);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}}
 function buffers(){
  const w=canvas.width,h=canvas.height;if(fb&&fb.w===w&&fb.h===h&&fb.q===q)return;
  if(fb){drop(fb.full);drop(fb.mir);fb.chain.forEach(drop);drop(fb.soft);if(fb.ms){gl.deleteFramebuffer(fb.ms);fb.rb.forEach(x=>gl.deleteRenderbuffer(x))}}
  fb={w,h,q,full:target(w,h,1,q===0),mir:q>0?target(w/2,h/2,7,true):null,chain:[],ms:null,rb:[]};
  if(q>0){const s=Math.min(q>1?4:2,gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES)?.[0]||0);
   fb.ms=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb.ms);for(const [f,a] of [[gl.RGBA16F,gl.COLOR_ATTACHMENT0],[gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT]]){const r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,f,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,a,gl.RENDERBUFFER,r);fb.rb.push(r)}}
  let a=w,b=h;for(let k=0;k<6;k++){a/=2;b/=2;if(Math.min(a,b)<6)break;fb.chain.push(target(a,b))}fb.soft=target(w/2,h/2);
 }
 const bindT=(unit,kind,t,loc)=>{gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(kind,t);if(loc)gl.uniform1i(loc,unit)};
 let mist=1;
 function setAir(u,S,eye){gl.uniform3fv(u.uEye,eye);gl.uniform3fv(u.uAir,S.air.map(x=>x*mist));if(u.uSkyTop)gl.uniform3fv(u.uSkyTop,S.skyTop);if(u.uSkyLow)gl.uniform3fv(u.uSkyLow,S.skyLow);gl.uniform4fv(u.uL,S.l);gl.uniform3fv(u.uLC,S.c);gl.uniform1f(u.uFog,S.fog*(mist||.02));if(u.uTime)gl.uniform1f(u.uTime,S.time);if(u.uBank){const B=S.bank,H=S.hole;gl.uniform4f(u.uBank,...(B?B.at:[0,0,0]),B?B.k*mist:0);gl.uniform3fv(u.uBankR,B?B.r:[1,1,1]);gl.uniform4fv(u.uHole,H||[0,-99,0,.1])}
  if(u.uSh){bindT(2,gl.TEXTURE_2D,sh.t,u.uSh);gl.uniformMatrix4fv(u.uShM,false,S.shM);gl.uniform1f(u.uShOn,show.shadow)}}
 const I=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
 function world(pr,S,vp,eye){const {p,u}=pr;gl.useProgram(p);gl.uniformMatrix4fv(u.uVP,false,vp);setAir(u,S,eye);bindT(0,gl.TEXTURE_2D_ARRAY,tex.A,u.uA);bindT(1,gl.TEXTURE_2D_ARRAY,tex.B,u.uB);gl.uniform1f(u.uWet,S.wet);if(u.uRain)gl.uniform1f(u.uRain,S.rain*show.rain);if(u.uWin)gl.uniform1fv(u.uWin,S.windows||new Float32Array(9).fill(1));gl.uniform3fv(u.uCapA,S.cap?S.cap[0]:[0,-99,0]);gl.uniform3fv(u.uCapB,S.cap?S.cap[1]:[0,-98,0]);if(u.uStep)gl.uniform4fv(u.uStep,S.steps||new Float32Array(16).fill(9));
  if(u.uMir){bindT(3,gl.TEXTURE_2D,fb.mir.t,u.uMir);gl.uniform2f(u.uRes,fb.w,fb.h);gl.uniform1f(u.uMirOn,S.wet>.05?show.mirror:0)}
  from=eye;for(const pass of [0,1])for(const m of meshes)if(!m.hide&&!!m.parts===!!pass){gl.uniform1f(u.uSelf,m.self||0);gl.uniform1f(u.uGlowK,m.glow??1);if(m.self)gl.disable(gl.CULL_FACE);gl.uniformMatrix4fv(u.uM,false,m.m||I);put(m,vp);if(m.self)gl.enable(gl.CULL_FACE)}}
 function back(pr,S,ray,eye){const {p,u}=pr;gl.useProgram(p);setAir(u,S,eye);gl.uniformMatrix3fv(u.uRay,false,ray);gl.depthFunc(gl.LEQUAL);full();gl.depthFunc(gl.LESS)}
 function flames(S,vp,right){const {p,u}=P.flame;gl.useProgram(p);gl.uniformMatrix4fv(u.uVP,false,vp);gl.uniform3fv(u.uRight,right);gl.bindVertexArray(cards);for(const f of S.flames){gl.uniform3fv(u.uAt,f.at);gl.uniform1f(u.uSize,f.size);gl.uniform1f(u.uTime,S.time+f.seed);gl.uniform1f(u.uPow,f.power);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,1)}}
 /* frame({eye,at,fov,lights:[{p,r,c}],key:{p,down},air,fog,skyTop,skyLow,wet,rain,time,focus,exposure,flames}) — lights[0] is the lamp with shadows */
 function frame(o){
  if(lost)return;drawn=0;resize();buffers();mist=show.fog;
  const l=new Float32Array(LIGHTS*4),c=new Float32Array(LIGHTS*3);o.lights.slice(0,LIGHTS).forEach((x,k)=>{l.set([...x.p,x.r],k*4);c.set(x.c,k*3)});
  const S={...o,l,c},asp=W/H,ty=Math.tan(o.fov*Math.PI/360)*(asp<.8?1.25:1),tx=ty*asp,V=look(o.eye,o.at),pj=lens(tx,ty,.08,90),vp=mul(pj,V.m);
  const kv=look(o.lights[0].p,[o.lights[0].p[0]+o.key.lean[0],o.lights[0].p[1]-1,o.lights[0].p[2]+o.key.lean[1]],[0,0,1]),half=Math.tan(o.key.wide/2);S.shM=mul(lens(half,half,.06,14),kv.m);
  gl.disable(gl.BLEND);gl.enable(gl.CULL_FACE);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);
  if(q>0&&show.shadow&&c[0]>.003){from=null;gl.bindFramebuffer(gl.FRAMEBUFFER,sh.f);gl.viewport(0,0,sh.S,sh.S);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(P.shadow.p);gl.uniformMatrix4fv(P.shadow.u.uVP,false,S.shM);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,2);gl.disable(gl.CULL_FACE);for(const m of meshes)if(!m.hide&&m.cast!==false){gl.uniformMatrix4fv(P.shadow.u.uM,false,m.m||I);put(m,S.shM)}gl.disable(gl.POLYGON_OFFSET_FILL);gl.enable(gl.CULL_FACE)}
  const ray=new Float32Array([...V.x.map(x=>x*tx),...V.y.map(x=>x*ty),...V.z.map(x=>-x)]);
  if(fb.mir&&show.mirror&&o.wet>.05){ // the same world, upside down, for the puddles
   const M=new Float32Array([1,0,0,0,0,-1,0,0,0,0,1,0,0,0,0,1]),mvp=mul(vp,M),e=[o.eye[0],-o.eye[1],o.eye[2]];gl.bindFramebuffer(gl.FRAMEBUFFER,fb.mir.f);gl.viewport(0,0,fb.mir.w,fb.mir.h);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.frontFace(gl.CW);
   world(P.worldM,S,mvp,e);gl.frontFace(gl.CCW);back(P.backM,S,ray,o.eye);
   gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.disable(gl.CULL_FACE);flames(S,mvp,V.x);gl.disable(gl.BLEND);gl.depthMask(true);gl.enable(gl.CULL_FACE);
   bindT(3,gl.TEXTURE_2D,fb.mir.t);gl.generateMipmap(gl.TEXTURE_2D);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb.ms||fb.full.f);gl.viewport(0,0,fb.w,fb.h);gl.clearColor(0,0,0,60);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  world(P.world,S,vp,o.eye);back(P.back,S,ray,o.eye);
  gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.ONE,gl.ONE,gl.ZERO,gl.ONE);gl.depthMask(false);gl.disable(gl.CULL_FACE);flames(S,vp,V.x);
  if(show.rain&&o.rain>0){const {p,u}=P.rain;gl.useProgram(p);gl.uniformMatrix4fv(u.uVP,false,vp);setAir(u,S,o.eye);gl.uniform3fv(u.uRight,V.x);gl.bindVertexArray(cards);gl.uniform1f(u.uMode,0);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,Math.round([900,1700,2600][q]*o.rain));gl.uniform1f(u.uMode,1);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,Math.round(420*o.rain))}
  gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.depthMask(true);
  if(fb.ms){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,fb.ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,fb.full.f);gl.blitFramebuffer(0,0,fb.w,fb.h,0,0,fb.w,fb.h,gl.COLOR_BUFFER_BIT,gl.NEAREST);gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER,[gl.COLOR_ATTACHMENT0,gl.DEPTH_ATTACHMENT])}
  const pass=(pr,src,dst,set)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,dst?dst.f:null);gl.viewport(0,0,dst?dst.w:fb.w,dst?dst.h:fb.h);gl.useProgram(pr.p);bindT(0,gl.TEXTURE_2D,src.t,pr.u.uT);set(pr.u);full()},C=fb.chain;
  let src=fb.full;C.forEach((d,k)=>{const s=src;pass(P.down,s,d,u=>{gl.uniform2f(u.uD,1/s.w,1/s.h);gl.uniform1f(u.uFirst,k?0:1)});src=d});
  pass(P.up,C[1]||C[0],fb.soft,u=>{gl.uniform2f(u.uD,1.2/fb.soft.w*2,1.2/fb.soft.h*2);gl.uniform1f(u.uK,1)});
  gl.enable(gl.BLEND);for(let k=C.length-1;k>0;k--){gl.blendColor(0,0,0,.62);gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA);pass(P.up,C[k],C[k-1],u=>{gl.uniform2f(u.uD,1/C[k].w,1/C[k].h);gl.uniform1f(u.uK,1)})}gl.disable(gl.BLEND);
  pass(P.film,fb.full,null,u=>{bindT(1,gl.TEXTURE_2D,C[0].t,u.uB);bindT(2,gl.TEXTURE_2D,fb.soft.t,u.uS);gl.uniform2f(u.uRes,fb.w,fb.h);gl.uniform1f(u.uTime,o.time%60);gl.uniform1f(u.uBloom,show.glow);gl.uniform1f(u.uFocus,o.focus);gl.uniform1f(u.uDof,show.film&&q>0?1:0);gl.uniform1f(u.uColour,show.film);gl.uniform1f(u.uExp,o.exposure)});
 }
 // Measures one second at a time. Too slow: first fewer pixels (the eye hardly sees it), only then simpler light. Answers true when nothing is left to give.
 let sum=0;function pace(ms,want=16.7){if(fixed||ms>300)return false;count++;sum+=ms;if(ms>want*1.55)slow++;if(count<50)return false;const bad=slow>20,mean=sum/count;count=slow=sum=0;if(!bad)return false;if(sharp>.6){sharp=Math.max(.58,sharp*(mean>want*2.4?.72:.85));return false}if(q>0){q--;sharp=.85;try{free();init();resize()}catch{lost=true}return false}return true}
 // Gives the old pictures, shapes and programs back to the phone
 function free(){for(const k in P){gl.deleteProgram(P[k].p);delete P[k]}gl.deleteTexture(tex.A);gl.deleteTexture(tex.B);gl.deleteTexture(sh.t);gl.deleteFramebuffer(sh.f);if(fb){[fb.full,fb.mir,fb.soft,...fb.chain].forEach(drop);if(fb.ms){gl.deleteFramebuffer(fb.ms);fb.rb.forEach(x=>gl.deleteRenderbuffer(x))}fb=null}for(const m of meshes){gl.deleteVertexArray(m.vao);gl.deleteBuffer(m.b);gl.deleteBuffer(m.e)}gl.deleteVertexArray(quad);gl.deleteVertexArray(cards)}
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true});canvas.addEventListener('webglcontextrestored',()=>{try{gl.getExtension('EXT_color_buffer_float');init();lost=false}catch{}});
 return {ok:true,show,frame,pace,clear(){for(const m of meshes){gl.deleteVertexArray(m.vao);gl.deleteBuffer(m.b);gl.deleteBuffer(m.e)}meshes.length=0},add(m){if(!m.dynamic&&!('m' in m)&&m.i.length>18000)boxes(m);upload(m);meshes.push(m);return m},
  update(m){gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.bufferSubData(gl.ARRAY_BUFFER,0,m.v)},get quality(){return q},get lost(){return lost},get triangles(){return meshes.reduce((a,m)=>a+m.i.length/3,0)},calls:()=>meshes.length,get drawn(){return Math.round(drawn)},get sharp(){return sharp},set sharp(v){sharp=v}};
};
})();
