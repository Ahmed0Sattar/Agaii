// Zero-dependency WebGL 1.0 3D Engine for Agaii Mind Games Arena
// Powers: matrix3d (Spatial Cube Matrix), tunnel3d (Focus Tunnel Runner), zen3d (Mind Labyrinth)
(()=>{
'use strict';

/* ==================== Math Helpers ==================== */
const vSub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const vDot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const vCross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const vNorm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l]};
const clamp=(v,lo,hi)=>v<lo?lo:v>hi?hi:v;
const lerp=(a,b,t)=>a+(b-a)*t;

function mMul(a,b){
  const o=new Float32Array(16);
  for(let j=0;j<4;j++)for(let i=0;i<4;i++)
    o[j*4+i]=a[i]*b[j*4]+a[4+i]*b[j*4+1]+a[8+i]*b[j*4+2]+a[12+i]*b[j*4+3];
  return o;
}
function mPersp(fov,aspect,near,far){
  const f=1/Math.tan(fov*.5),nf=1/(near-far);
  return new Float32Array([f/aspect,0,0,0, 0,f,0,0, 0,0,(far+near)*nf,-1, 0,0,2*far*near*nf,0]);
}
function mLookAt(eye,target,up=[0,1,0]){
  const z=vNorm(vSub(eye,target));
  let x=vCross(up,z);
  if(Math.hypot(x[0],x[1],x[2])<1e-4)x=[1,0,0];else x=vNorm(x);
  const y=vCross(z,x);
  return {
    m:new Float32Array([
      x[0],y[0],z[0],0,
      x[1],y[1],z[1],0,
      x[2],y[2],z[2],0,
      -vDot(x,eye),-vDot(y,eye),-vDot(z,eye),1
    ]),
    right:x,up:y,fwd:[-z[0],-z[1],-z[2]]
  };
}
function mTRS(tx,ty,tz,rx,ry,rz,sx,sy,sz){
  const cx=Math.cos(rx),sx_=Math.sin(rx),cy=Math.cos(ry),sy_=Math.sin(ry),cz=Math.cos(rz),sz_=Math.sin(rz);
  // R = Ry * Rx * Rz
  const r00=cy*cz+sy_*sx_*sz_, r01=cy*(-sz_)+sy_*sx_*cz, r02=sy_*cx;
  const r10=cx*sz_,            r11=cx*cz,                r12=-sx_;
  const r20=-sy_*cz+cy*sx_*sz_,r21=sy_*sz_+cy*sx_*cz,    r22=cy*cx;
  return new Float32Array([
    r00*sx, r10*sx, r20*sx, 0,
    r01*sy, r11*sy, r21*sy, 0,
    r02*sz, r12*sz, r22*sz, 0,
    tx,     ty,     tz,     1
  ]);
}
function mRotMat(rx,ry,rz){
  const cx=Math.cos(rx),sx=Math.sin(rx),cy=Math.cos(ry),sy=Math.sin(ry),cz=Math.cos(rz),sz=Math.sin(rz);
  return [
    cy*cz+sy*sx*sz, cy*(-sz)+sy*sx*cz, sy*cx,
    cx*sz,          cx*cz,             -sx,
    -sy*cz+cy*sx*sz,sy*sz+cy*sx*cz,    cy*cx
  ];
}
function rayBox(ro,rd,cx,cy,cz,hx,hy,hz){
  let tmin=-1e9,tmax=1e9;
  const mn=[cx-hx,cy-hy,cz-hz],mx=[cx+hx,cy+hy,cz+hz];
  for(let k=0;k<3;k++){
    if(Math.abs(rd[k])<1e-6){if(ro[k]<mn[k]||ro[k]>mx[k])return -1}
    else{
      let t1=(mn[k]-ro[k])/rd[k],t2=(mx[k]-ro[k])/rd[k];
      if(t1>t2){const tmp=t1;t1=t2;t2=tmp}
      if(t1>tmin)tmin=t1;if(t2<tmax)tmax=t2;
      if(tmin>tmax)return -1;
    }
  }
  return tmin>0?tmin:(tmax>0?tmax:-1);
}

/* ==================== Procedural Mesh Builders ==================== */
function makeBox(){
  const p=[],n=[],d=.5;
  const faces=[
    [[0,0,1],[[-d,-d,d],[d,-d,d],[d,d,d],[-d,d,d]]],
    [[0,0,-1],[[d,-d,-d],[-d,-d,-d],[-d,d,-d],[d,d,-d]]],
    [[1,0,0],[[d,-d,d],[d,-d,-d],[d,d,-d],[d,d,d]]],
    [[-1,0,0],[[-d,-d,-d],[-d,-d,d],[-d,d,d],[-d,d,-d]]],
    [[0,1,0],[[-d,d,d],[d,d,d],[d,d,-d],[-d,d,-d]]],
    [[0,-1,0],[[-d,-d,-d],[d,-d,-d],[d,-d,d],[-d,-d,d]]]
  ];
  for(const [nm,q] of faces){
    for(const v of [q[0],q[1],q[2],q[0],q[2],q[3]]){p.push(...v);n.push(...nm)}
  }
  return {p:new Float32Array(p),n:new Float32Array(n),count:36};
}
function makeSphere(U=20,V=14){
  const p=[],n=[];
  const pt=(i,j)=>{const a=i/U*6.283185,b=j/V*3.141593;return [Math.sin(b)*Math.cos(a),Math.cos(b),Math.sin(b)*Math.sin(a)]};
  for(let i=0;i<U;i++)for(let j=0;j<V;j++){
    const a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1);
    if(j){p.push(...a,...b,...c);n.push(...a,...b,...c)}
    if(j<V-1){p.push(...a,...c,...d);n.push(...a,...c,...d)}
  }
  return {p:new Float32Array(p),n:new Float32Array(n),count:p.length/3};
}
function makeRing(sides=6,R=1,tube=.08){
  const p=[],n=[],segs=6;
  const pt=(i,j)=>{
    const a=i/sides*6.283185,b=j/segs*6.283185;
    const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
    const r=R+tube*cb;
    return [[ca*r,sa*r,tube*sb],[ca*cb,sa*cb,sb]];
  };
  for(let i=0;i<sides;i++)for(let j=0;j<segs;j++){
    const a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1);
    for(const v of [a,b,c,a,c,d]){p.push(...v[0]);n.push(...v[1])}
  }
  return {p:new Float32Array(p),n:new Float32Array(n),count:p.length/3};
}
function makeCrystal(){
  const p=[],n=[],top=[0,1,0],bot=[0,-1,0];
  const mid=[[1,0,0],[0,0,1],[-1,0,0],[0,0,-1]];
  const pushTri=(a,b,c)=>{
    const nm=vNorm(vCross(vSub(b,a),vSub(c,a)));
    p.push(...a,...b,...c);n.push(...nm,...nm,...nm);
  };
  for(let i=0;i<4;i++){
    const a=mid[i],b=mid[(i+1)%4];
    pushTri(top,b,a);pushTri(bot,a,b);
  }
  return {p:new Float32Array(p),n:new Float32Array(n),count:p.length/3};
}
function makeShip(){
  // Sleek delta glider pointing along -Z
  const p=[],n=[];
  const pushTri=(a,b,c)=>{
    const nm=vNorm(vCross(vSub(b,a),vSub(c,a)));
    p.push(...a,...b,...c);n.push(...nm,...nm,...nm);
  };
  const nose=[0,.04,-.9],left=[-.75,-.1,.55],right=[.75,-.1,.55],peak=[0,.28,.35],tail=[0,-.12,.45];
  pushTri(nose,left,peak);
  pushTri(nose,peak,right);
  pushTri(left,tail,peak);
  pushTri(peak,tail,right);
  pushTri(nose,right,tail);
  pushTri(nose,tail,left);
  return {p:new Float32Array(p),n:new Float32Array(n),count:p.length/3};
}

/* ==================== Shaders ==================== */
const VS=`
attribute vec3 aPos;
attribute vec3 aNrm;
uniform mat4 uVP;
uniform mat4 uModel;
uniform mat3 uNrmMat;
varying vec3 vWPos;
varying vec3 vWNrm;
void main(){
  vec4 wp = uModel * vec4(aPos, 1.0);
  vWPos = wp.xyz;
  vWNrm = normalize(uNrmMat * aNrm);
  gl_Position = uVP * wp;
}`;

const FS=`
precision mediump float;
varying vec3 vWPos;
varying vec3 vWNrm;
uniform vec3 uEye;
uniform vec3 uColor;
uniform vec3 uGlow;
uniform vec3 uFog;
uniform float uFogDensity;
uniform float uSpec;
uniform float uAlpha;
void main(){
  vec3 N = normalize(vWNrm);
  vec3 V = normalize(uEye - vWPos);
  vec3 L1 = normalize(vec3(0.45, 0.82, 0.55));
  vec3 L2 = normalize(vec3(-0.65, 0.35, -0.5));
  float diff1 = max(dot(N, L1), 0.0);
  float diff2 = max(dot(N, L2), 0.0) * 0.45;
  vec3 H = normalize(L1 + V);
  float spec = pow(max(dot(N, H), 0.0), 28.0) * uSpec;
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.8) * 0.35;
  vec3 hemi = mix(vec3(0.14, 0.19, 0.27), vec3(0.42, 0.50, 0.58), N.y * 0.5 + 0.5);
  vec3 col = uColor * (hemi + diff1 * vec3(1.0, 0.96, 0.88) * 0.88 + diff2 * vec3(0.45, 0.85, 0.95));
  col += vec3(0.95, 0.98, 1.0) * spec + vec3(0.38, 0.88, 0.85) * rim + uGlow;
  float d = distance(uEye, vWPos) * uFogDensity;
  float f = 1.0 - exp(-d * d);
  col = mix(col, uFog, clamp(f, 0.0, 1.0));
  gl_FragColor = vec4(col, uAlpha);
}`;

/* ==================== Labyrinth Levels (zen3d) ==================== */
// Grid coordinates: board spans [-5..5] on X and Z. walls: [x, z, w, d]
const ZEN_LEVELS=[
  {
    start:[-3.4,3.4],goal:[3.4,-3.4],
    walls:[[0,1.2,5.2,.42],[0,-1.8,5.2,.42]],
    holes:[[3.5,2.4],[-3.5,-2.4]],
    crystals:[[-2.6,-.3],[2.4,2.6],[0,-3.5]],
    gate:null
  },
  {
    start:[-3.8,3.6],goal:[3.6,-3.6],
    walls:[[-1.5,1.2,.42,5.8],[1.6,-1.2,.42,5.8],[-3.2,-1.6,2.8,.42],[3.2,1.6,2.8,.42]],
    holes:[[0,3.2],[0,-3.2],[3.6,3.4]],
    crystals:[[0,0],[-3.5,-3.3],[3.3,3.2]],
    gate:null
  },
  {
    start:[-3.8,-3.8],goal:[3.8,3.8],
    walls:[[0,-2.5,6.4,.42],[-2.8,0,.42,4.8],[2.8,.4,.42,4.8],[0,2.5,4.2,.42]],
    holes:[[-1.4,1.2],[1.4,-1.2],[0,-3.8]],
    crystals:[[3.8,-3.6],[0,0],[-3.8,3.6],[1.2,3.8]],
    gate:null
  },
  {
    start:[-3.8,3.8],goal:[3.8,-3.8],
    walls:[[-2.0,1.8,4.6,.42],[2.0,-1.8,4.6,.42],[-1.8,-2.0,.42,3.8],[1.8,2.0,.42,3.8]],
    holes:[[0,0],[-3.6,0],[3.6,0],[0,3.8]],
    crystals:[[0,1.8],[-3.6,-3.6],[3.6,3.6],[0,-3.5]],
    gate:{x:0,z:0,w:2.2,d:.42,axis:'x',amp:1.9,spd:1.4}
  },
  {
    start:[0,4.0],goal:[0,-4.0],
    walls:[[-2.6,2.2,3.2,.42],[2.6,2.2,3.2,.42],[-2.6,-2.2,3.2,.42],[2.6,-2.2,3.2,.42],[0,0,2.6,.42]],
    holes:[[-3.8,0],[3.8,0],[-1.8,-3.7],[1.8,3.7],[0,1.3]],
    crystals:[[-3.8,3.8],[3.8,3.8],[-3.8,-3.8],[3.8,-3.8]],
    gate:{x:0,z:-1.1,w:2.4,d:.42,axis:'x',amp:2.4,spd:1.75}
  }
];

/* ==================== Deterministic Seeded PRNG ==================== */
function hashSeed(str){
  let h=2166136261>>>0;
  for(let k=0;k<str.length;k++){h^=str.charCodeAt(k);h=Math.imul(h,16777619)}
  return h>>>0;
}
function mulberry32(a){
  return function(){
    let t=a+=0x6D2B79F5;
    t=Math.imul(t^(t>>>15),t|1);
    t^=t+Math.imul(t^(t>>>7),t|61);
    return ((t^(t>>>14))>>>0)/4294967296;
  };
}

/* ==================== Engine Factory ==================== */
window.Arena3D=function(canvas,cb){
  let rng=Math.random;
  const setSeed=s=>{rng=s?mulberry32(hashSeed(String(s))):Math.random};
  const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const gl=canvas.getContext('webgl',{antialias:true,alpha:false,powerPreference:'high-performance'});
  if(!gl)return {ok:false};

  function compile(type,src){
    const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
    return s;
  }
  const prog=gl.createProgram();
  gl.attachShader(prog,compile(gl.VERTEX_SHADER,VS));
  gl.attachShader(prog,compile(gl.FRAGMENT_SHADER,FS));
  gl.linkProgram(prog);
  const loc={
    aPos:gl.getAttribLocation(prog,'aPos'),
    aNrm:gl.getAttribLocation(prog,'aNrm'),
    uVP:gl.getUniformLocation(prog,'uVP'),
    uModel:gl.getUniformLocation(prog,'uModel'),
    uNrmMat:gl.getUniformLocation(prog,'uNrmMat'),
    uEye:gl.getUniformLocation(prog,'uEye'),
    uColor:gl.getUniformLocation(prog,'uColor'),
    uGlow:gl.getUniformLocation(prog,'uGlow'),
    uFog:gl.getUniformLocation(prog,'uFog'),
    uFogDensity:gl.getUniformLocation(prog,'uFogDensity'),
    uSpec:gl.getUniformLocation(prog,'uSpec'),
    uAlpha:gl.getUniformLocation(prog,'uAlpha')
  };

  function upload(g){
    const pb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferData(gl.ARRAY_BUFFER,g.p,gl.STATIC_DRAW);
    const nb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,nb);gl.bufferData(gl.ARRAY_BUFFER,g.n,gl.STATIC_DRAW);
    return {pb,nb,count:g.count};
  }
  let meshes;
  function initResources(){
    meshes={box:upload(makeBox()),sphere:upload(makeSphere()),ring:upload(makeRing(6,1,.06)),ringRound:upload(makeRing(24,1,.05)),crystal:upload(makeCrystal()),ship:upload(makeShip())};
    gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.frontFace(gl.CCW);
  }
  initResources();

  let activeMesh=null;
  function useMesh(m){
    if(activeMesh===m)return;
    activeMesh=m;
    gl.bindBuffer(gl.ARRAY_BUFFER,m.pb);gl.enableVertexAttribArray(loc.aPos);gl.vertexAttribPointer(loc.aPos,3,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER,m.nb);gl.enableVertexAttribArray(loc.aNrm);gl.vertexAttribPointer(loc.aNrm,3,gl.FLOAT,false,0,0);
  }
  function drawMesh(m,tx,ty,tz,rx,ry,rz,sx,sy,sz,col,glow=[0,0,0],spec=.35,alpha=1){
    useMesh(m);
    const M=mTRS(tx,ty,tz,rx,ry,rz,sx,sy,sz);
    const R=mRotMat(rx,ry,rz);
    // Inverse-transpose of R*S for non-uniform scale normals
    const isx=sx?1/sx:1,isy=sy?1/sy:1,isz=sz?1/sz:1;
    const nm=new Float32Array([
      R[0]*isx, R[3]*isx, R[6]*isx,
      R[1]*isy, R[4]*isy, R[7]*isy,
      R[2]*isz, R[5]*isz, R[8]*isz
    ]);
    gl.uniformMatrix4fv(loc.uModel,false,M);
    gl.uniformMatrix3fv(loc.uNrmMat,false,nm);
    gl.uniform3fv(loc.uColor,col);
    gl.uniform3fv(loc.uGlow,glow);
    gl.uniform1f(loc.uSpec,spec);
    gl.uniform1f(loc.uAlpha,alpha);
    gl.drawArrays(gl.TRIANGLES,0,m.count);
  }

  // Stars & particles shared across games
  const stars=Array.from({length:70},(_,k)=>({
    x:Math.sin(k*12.9898)*26,y:Math.cos(k*78.233)*16,z:-12-Math.abs(Math.sin(k*45.1))*28,s:.06+((k*7)%5)*.02
  }));
  let sparks=[];
  function burst(x,y,z,col,count=14){
    if(reduced)count=Math.min(4,count);
    for(let k=0;k<count;k++){
      const a=Math.random()*6.283,e=(Math.random()-.3)*3.14,spd=1.8+Math.random()*3.8;
      sparks.push({x,y,z,vx:Math.cos(a)*Math.cos(e)*spd,vy:Math.abs(Math.sin(e))*spd+1,vz:Math.sin(a)*Math.cos(e)*spd,life:1,col});
    }
  }
  function updateSparks(dt){
    for(let k=sparks.length-1;k>=0;k--){
      const p=sparks[k];p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=6.5*dt;p.life-=dt*1.5;
      if(p.life<=0)sparks.splice(k,1);
    }
  }
  function drawSparks(){
    for(const p of sparks){
      const s=.09*p.life;
      drawMesh(meshes.crystal,p.x,p.y,p.z,p.life*4,p.life*6,0,s,s,s,p.col,[p.col[0]*.8,p.col[1]*.8,p.col[2]*.8],.4,1);
    }
  }

  let W=960,H=540,raf=0,last=0,clock=0,game='matrix3d',lost=false;
  let lastCam={eye:[0,2,8],right:[1,0,0],up:[0,1,0],fwd:[0,0,-1],tanHalf:Math.tan(50*Math.PI/360),aspect:16/9};

  /* -------------------- GAME 1: 3D SPATIAL CUBE MATRIX -------------------- */
  const mat={
    phase:'idle',level:1,score:0,lives:3,streak:0,
    size:2,cubes:[],seq:[],showIdx:-1,showT:0,recallIdx:0,
    yaw:.65,pitch:.46,targetYaw:.65,targetPitch:.46,zoom:6.6,
    lit:{},wrongId:-1,wrongT:0,rotateHint:false
  };
  function buildCubes(sz){
    const out=[],gap=1.18,off=(sz-1)*gap*.5;
    let id=0;
    for(let x=0;x<sz;x++)for(let y=0;y<sz;y++)for(let z=0;z<sz;z++){
      out.push({id:id++,x:x*gap-off,y:y*gap-off,z:z*gap-off,h:.39});
    }
    mat.cubes=out;mat.size=sz;mat.zoom=sz===2?6.4:8.2;
  }
  buildCubes(2);

  function startMatrixRound(){
    const sz=mat.level>=3?3:2;
    buildCubes(sz);
    const len=Math.min(mat.cubes.length-1,2+mat.level);
    const pool=mat.cubes.map(c=>c.id),seq=[];
    while(seq.length<len){
      const id=pool[Math.floor(rng()*pool.length)];
      if(id!==seq[seq.length-1])seq.push(id);
    }
    mat.seq=seq;mat.showIdx=-1;mat.showT=.6;mat.recallIdx=0;mat.lit={};mat.wrongId=-1;
    mat.phase='watch';mat.rotateHint=false;
    cb.onState?.('matrix3d',{phase:'watch',level:mat.level,score:mat.score,lives:mat.lives,seqLen:len,progress:0,streak:mat.streak});
  }
  function startMatrix(){
    sparks=[];mat.level=1;mat.score=0;mat.lives=3;mat.streak=0;
    mat.yaw=.62;mat.pitch=.44;mat.targetYaw=.62;mat.targetPitch=.44;
    startMatrixRound();
  }
  function pickMatrix(px,py){
    if(mat.phase!=='recall')return;
    const ndcX=(px/W)*2-1,ndcY=1-(py/H)*2;
    const rd=vNorm([
      lastCam.fwd[0]+lastCam.right[0]*ndcX*lastCam.tanHalf*lastCam.aspect+lastCam.up[0]*ndcY*lastCam.tanHalf,
      lastCam.fwd[1]+lastCam.right[1]*ndcX*lastCam.tanHalf*lastCam.aspect+lastCam.up[1]*ndcY*lastCam.tanHalf,
      lastCam.fwd[2]+lastCam.right[2]*ndcX*lastCam.tanHalf*lastCam.aspect+lastCam.up[2]*ndcY*lastCam.tanHalf
    ]);
    let best=-1,bt=1e9;
    for(const c of mat.cubes){
      const t=rayBox(lastCam.eye,rd,c.x,c.y,c.z,c.h+.06,c.h+.06,c.h+.06);
      if(t>0&&t<bt){bt=t;best=c.id}
    }
    if(best<0)return;
    const cube=mat.cubes[best];
    const expected=mat.seq[mat.recallIdx];
    if(best===expected){
      mat.lit[best]=1;mat.recallIdx++;mat.streak++;mat.score+=10*Math.min(5,1+Math.floor(mat.streak/3));
      burst(cube.x,cube.y,cube.z,[.3,.95,.85],16);
      cb.onSfx?.('match',mat.recallIdx);
      if(mat.recallIdx>=mat.seq.length){
        mat.phase='between';mat.showT=1.15;mat.level++;
        cb.onSfx?.('level');
        cb.onState?.('matrix3d',{phase:'cleared',level:mat.level-1,score:mat.score,lives:mat.lives,seqLen:mat.seq.length,progress:mat.seq.length,streak:mat.streak});
      }else{
        cb.onState?.('matrix3d',{phase:'recall',level:mat.level,score:mat.score,lives:mat.lives,seqLen:mat.seq.length,progress:mat.recallIdx,streak:mat.streak});
      }
    }else{
      mat.wrongId=best;mat.wrongT=.55;mat.lives--;mat.streak=0;
      cb.onSfx?.('wrong');
      if(mat.lives<=0){
        mat.phase='over';
        cb.onState?.('matrix3d',{phase:'over',level:mat.level,score:mat.score,lives:0,seqLen:mat.seq.length,progress:mat.recallIdx,streak:0});
      }else{
        mat.phase='watch';mat.showIdx=-1;mat.showT=.85;mat.recallIdx=0;mat.lit={};
        cb.onState?.('matrix3d',{phase:'retry',level:mat.level,score:mat.score,lives:mat.lives,seqLen:mat.seq.length,progress:0,streak:0});
      }
    }
  }
  function tickMatrix(dt){
    if(mat.phase==='idle'){
      if(!reduced)mat.targetYaw+=dt*.28;
    }else if(mat.phase==='watch'){
      mat.showT-=dt;
      if(mat.showT<=0){
        mat.showIdx++;
        if(mat.showIdx>=mat.seq.length){
          mat.phase='recall';mat.showIdx=-1;
          if(mat.level>=2&&!reduced){
            const turn=mat.level>=5?Math.PI:Math.PI*.5;
            mat.targetYaw+=turn*(mat.level%2?1:-1);
            mat.rotateHint=true;
          }
          cb.onState?.('matrix3d',{phase:'recall',level:mat.level,score:mat.score,lives:mat.lives,seqLen:mat.seq.length,progress:0,streak:mat.streak,rotated:mat.rotateHint});
        }else{
          mat.showT=Math.max(.52,.92-mat.level*.05);
          cb.onSfx?.('note',mat.showIdx);
        }
      }
    }else if(mat.phase==='between'){
      mat.showT-=dt;if(mat.showT<=0)startMatrixRound();
    }
    if(mat.wrongT>0)mat.wrongT=Math.max(0,mat.wrongT-dt);
    mat.yaw=lerp(mat.yaw,mat.targetYaw,clamp(dt*6,0,1));
    mat.pitch=lerp(mat.pitch,mat.targetPitch,clamp(dt*6,0,1));
  }
  function drawMatrix(){
    const fog=[.04,.1,.18];
    gl.clearColor(fog[0],fog[1],fog[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const eye=[Math.sin(mat.yaw)*Math.cos(mat.pitch)*mat.zoom,Math.sin(mat.pitch)*mat.zoom,Math.cos(mat.yaw)*Math.cos(mat.pitch)*mat.zoom];
    const aspect=W/H,fov=48*Math.PI/180,cam=mLookAt(eye,[0,0,0]);
    const VP=mMul(mPersp(fov,aspect,.1,100),cam.m);
    lastCam={eye,right:cam.right,up:cam.up,fwd:cam.fwd,tanHalf:Math.tan(fov*.5),aspect};
    gl.uniformMatrix4fv(loc.uVP,false,VP);gl.uniform3fv(loc.uEye,eye);gl.uniform3fv(loc.uFog,fog);gl.uniform1f(loc.uFogDensity,.026);
    // Floating stars
    for(const st of stars)drawMesh(meshes.crystal,st.x,st.y,st.z,clock*.3,clock*.2,0,st.s,st.s,st.s,[.7,.95,1],[.35,.55,.65],.2);
    // Orbit base ring
    drawMesh(meshes.ringRound,0,-(mat.size===2?1.35:2.1),0,Math.PI*.5,clock*.25,0,mat.size===2?2.2:3.1,mat.size===2?2.2:3.1,1,[.16,.58,.58],[.06,.28,.28],.5);
    const curShow=mat.phase==='watch'&&mat.showIdx>=0?mat.seq[mat.showIdx]:-1;
    for(const c of mat.cubes){
      const isWatch=c.id===curShow;
      const isLit=!!mat.lit[c.id];
      const isWrong=c.id===mat.wrongId&&mat.wrongT>0;
      const pulse=isWatch||isLit?1.12+(reduced?0:Math.sin(clock*10)*.04):1;
      let col=[.22,.39,.52],glow=[.02,.05,.09],spec=.42;
      if(isWatch){col=[1,.82,.32];glow=[.85,.56,.08];spec=.85}
      else if(isLit){col=[.22,.88,.76];glow=[.14,.62,.52];spec=.75}
      else if(isWrong){col=[.95,.3,.26];glow=[.72,.12,.1];spec=.6}
      else if(mat.phase==='idle'){
        const wave=Math.sin(clock*1.8+c.x*.9+c.y*.7+c.z*.8)*.5+.5;
        col=[lerp(.18,.28,wave),lerp(.36,.68,wave),lerp(.50,.66,wave)];
        glow=[0,wave*.12,wave*.14];
      }
      const s=c.h*2*pulse;
      drawMesh(meshes.box,c.x,c.y,c.z,0,0,0,s,s,s,col,glow,spec);
    }
    drawSparks();
  }

  /* -------------------- GAME 2: 3D FOCUS TUNNEL RUNNER -------------------- */
  const LANE_X=[-2.5,0,2.5];
  const tun={
    phase:'idle',lane:1,shipX:0,shipRoll:0,speed:14,score:0,lives:3,
    combo:0,peakCombo:1,passed:0,attempts:0,rule:0,ruleTimer:11,
    waves:[],rings:[],spawnT:0
  };
  // rule: 0 = TEAL gate safe, 1 = GOLD gate safe
  for(let k=0;k<12;k++)tun.rings.push({z:-k*5.5,rot:k*.3});

  function spawnWave(){
    const safeLane=Math.floor(rng()*3);
    const waveNum=tun.attempts+tun.waves.length;
    const rule=tun.rule; // safe color matches current rule
    const decoys=waveNum>=2;
    const lanes=[0,1,2].map(l=>{
      if(l===safeLane)return {type:'safe',color:rule};
      if(decoys&&rng()<.55)return {type:'decoy',color:1-rule};
      return {type:'wall',color:2};
    });
    tun.waves.push({z:-56,lanes,scored:false});
  }
  function startTunnel(){
    sparks=[];tun.phase='play';tun.lane=1;tun.shipX=0;tun.shipRoll=0;tun.speed=13.5;
    tun.score=0;tun.lives=3;tun.combo=0;tun.peakCombo=1;tun.passed=0;tun.attempts=0;
    tun.rule=0;tun.ruleTimer=11;tun.waves=[];tun.spawnT=.5;
    cb.onState?.('tunnel3d',{phase:'play',level:1,score:0,lives:3,combo:1,rule:0,passed:0,attempts:0});
  }
  function setTunnelLane(l){
    if(tun.phase!=='play')return;
    tun.lane=clamp(l,0,2);
    cb.onSfx?.('move');
  }
  function tickTunnel(dt){
    const spd=tun.phase==='play'?tun.speed:7;
    for(const r of tun.rings){
      r.z+=spd*dt;
      if(!reduced)r.rot+=dt*(tun.phase==='play'?.32:.15);
      if(r.z>7)r.z-=66;
    }
    if(tun.phase!=='play'){
      tun.shipX=Math.sin(clock*.7)*1.4;tun.shipRoll=-Math.cos(clock*.7)*.22;
      return;
    }
    const targetX=LANE_X[tun.lane];
    const dx=targetX-tun.shipX;
    tun.shipX+=dx*clamp(dt*12,0,1);
    tun.shipRoll=lerp(tun.shipRoll,clamp(-dx*.18,-.45,.45),clamp(dt*10,0,1));
    tun.ruleTimer-=dt;
    if(tun.ruleTimer<=0){
      tun.rule=1-tun.rule;tun.ruleTimer=Math.max(8,12-Math.floor(tun.passed/6));
      cb.onSfx?.('rule');
      cb.onState?.('tunnel3d',{phase:'play',level:1+Math.floor(tun.passed/5),score:tun.score,lives:tun.lives,combo:Math.min(5,1+Math.floor(tun.combo/2)),rule:tun.rule,passed:tun.passed,attempts:tun.attempts,ruleShift:true});
    }
    tun.spawnT-=dt;
    if(tun.spawnT<=0){
      spawnWave();
      tun.spawnT=Math.max(1.35,2.45-tun.passed*.04);
    }
    for(let k=tun.waves.length-1;k>=0;k--){
      const w=tun.waves[k];w.z+=tun.speed*dt;
      if(!w.scored&&w.z>=-.65){
        w.scored=true;tun.attempts++;
        const cell=w.lanes[tun.lane];
        if(cell.type==='safe'){
          tun.passed++;tun.combo++;
          const mult=Math.min(5,1+Math.floor(tun.combo/2));
          if(mult>tun.peakCombo)tun.peakCombo=mult;
          tun.score+=20*mult;
          tun.speed=Math.min(28,13.5+tun.passed*.48);
          burst(tun.shipX,0,-.5,tun.rule?[.98,.8,.28]:[.2,.92,.84],18);
          cb.onSfx?.('match',tun.combo);
        }else{
          tun.lives--;tun.combo=0;
          burst(tun.shipX,0,-.5,[.95,.3,.25],18);
          cb.onSfx?.('wrong');
          if(tun.lives<=0){
            tun.phase='over';
            cb.onState?.('tunnel3d',{phase:'over',level:1+Math.floor(tun.passed/5),score:tun.score,lives:0,combo:1,peakCombo:tun.peakCombo,rule:tun.rule,passed:tun.passed,attempts:tun.attempts});
            return;
          }
        }
        cb.onState?.('tunnel3d',{phase:'play',level:1+Math.floor(tun.passed/5),score:tun.score,lives:tun.lives,combo:Math.min(5,1+Math.floor(tun.combo/2)),rule:tun.rule,passed:tun.passed,attempts:tun.attempts});
      }
      if(w.z>9)tun.waves.splice(k,1);
    }
  }
  function drawTunnel(){
    const fog=[.04,.09,.18];
    gl.clearColor(fog[0],fog[1],fog[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const eye=[tun.shipX*.35,1.85,6.1];
    const target=[tun.shipX*.25,.05,-14];
    const aspect=W/H,fov=54*Math.PI/180,cam=mLookAt(eye,target);
    gl.uniformMatrix4fv(loc.uVP,false,mMul(mPersp(fov,aspect,.1,100),cam.m));
    gl.uniform3fv(loc.uEye,eye);gl.uniform3fv(loc.uFog,fog);gl.uniform1f(loc.uFogDensity,.024);

    // Infinite rotating hexagonal corridor rings
    const ringGlow=tun.rule?[.38,.24,.04]:[.04,.28,.28];
    const ringCol=tun.rule?[.95,.72,.28]:[.22,.82,.78];
    for(const r of tun.rings){
      drawMesh(meshes.ring,0,0,r.z,0,0,r.rot,6.3,5.2,1,ringCol,ringGlow,.4);
    }
    // 3 glowing lane rails
    for(const lx of LANE_X){
      drawMesh(meshes.box,lx,-1.05,-24,0,0,0,.08,.06,68,[.22,.56,.62],[.05,.24,.26],.3);
    }
    // Waves / portals
    for(const w of tun.waves){
      w.lanes.forEach((cell,l)=>{
        const lx=LANE_X[l];
        if(cell.type==='wall'){
          drawMesh(meshes.box,lx,0,w.z,0,0,0,2.05,2.3,.38,[.86,.24,.24],[.36,.05,.04],.5);
        }else{
          const isGold=cell.color===1;
          const c=isGold?[.98,.8,.28]:[.2,.92,.84];
          const g=isGold?[.55,.36,.04]:[.05,.46,.42];
          // Gate frame posts
          drawMesh(meshes.box,lx-.92,0,w.z,0,0,0,.18,2.2,.25,c,g,.7);
          drawMesh(meshes.box,lx+.92,0,w.z,0,0,0,.18,2.2,.25,c,g,.7);
          drawMesh(meshes.box,lx,1.02,w.z,0,0,0,2.02,.18,.25,c,g,.7);
          // Floating crystal target inside safe gate; decoy has a thin X/bar to reward impulse inhibition
          if(cell.type==='safe'){
            drawMesh(meshes.crystal,lx,0,w.z,clock*2,clock*3,0,.4,.4,.4,c,g,.85);
          }else{
            drawMesh(meshes.box,lx,0,w.z,0,0,.78,1.5,.16,.16,[.92,.25,.25],[.45,.06,.05],.5);
          }
        }
      });
    }
    // Player 3D glider craft
    drawMesh(meshes.ship,tun.shipX,-.25,-.2,reduced?0:Math.sin(clock*5)*.04,0,tun.shipRoll,1.05,1.05,1.05,[.88,.96,.98],[.12,.45,.46],.9);
    // Engine glow orb
    drawMesh(meshes.sphere,tun.shipX,-.27,.45,0,0,0,.17,.11,.17,[.4,1,.92],[.35,.95,.88],.2);
    drawSparks();
  }

  /* -------------------- GAME 3: 3D MIND LABYRINTH -------------------- */
  const zen={
    phase:'idle',level:0,score:0,bx:-3.4,bz:3.4,vx:0,vz:0,r:.32,
    tiltX:0,tiltZ:0,targetTiltX:0,targetTiltZ:0,
    got:[],gateX:0,completed:false
  };
  function loadZen(idx){
    zen.level=clamp(idx,0,ZEN_LEVELS.length-1);
    const L=ZEN_LEVELS[zen.level];
    zen.bx=L.start[0];zen.bz=L.start[1];zen.vx=0;zen.vz=0;
    zen.tiltX=0;zen.tiltZ=0;zen.targetTiltX=0;zen.targetTiltZ=0;
    zen.got=L.crystals.map(()=>false);zen.completed=false;
    cb.onState?.('zen3d',{phase:zen.phase,level:zen.level+1,totalLevels:ZEN_LEVELS.length,score:zen.score,crystals:0,totalCrystals:L.crystals.length});
  }
  loadZen(0);
  function startZen(idx=0){
    sparks=[];if(idx===0)zen.score=0;
    zen.phase='play';loadZen(idx);
  }
  function setZenTilt(tx,tz){
    zen.targetTiltX=clamp(tx,-.28,.28);
    zen.targetTiltZ=clamp(tz,-.28,.28);
  }
  function resolveCircleBox(cx,cz,w,d){
    const hx=w*.5,hz=d*.5;
    const nearX=clamp(zen.bx,cx-hx,cx+hx),nearZ=clamp(zen.bz,cz-hz,cz+hz);
    const dx=zen.bx-nearX,dz=zen.bz-nearZ,dist2=dx*dx+dz*dz;
    if(dist2<zen.r*zen.r&&dist2>1e-7){
      const dist=Math.sqrt(dist2),nx=dx/dist,nz=dz/dist,pen=zen.r-dist;
      zen.bx+=nx*pen;zen.bz+=nz*pen;
      const vn=zen.vx*nx+zen.vz*nz;
      if(vn<0){zen.vx-=1.35*vn*nx;zen.vz-=1.35*vn*nz}
    }
  }
  function tickZen(dt){
    const L=ZEN_LEVELS[zen.level];
    if(L.gate)zen.gateX=Math.sin(clock*L.gate.spd)*L.gate.amp;
    if(zen.phase!=='play'){
      zen.tiltX=reduced?0:Math.sin(clock*.6)*.05;
      zen.tiltZ=reduced?0:Math.cos(clock*.5)*.05;
      return;
    }
    zen.tiltX=lerp(zen.tiltX,zen.targetTiltX,clamp(dt*9,0,1));
    zen.tiltZ=lerp(zen.tiltZ,zen.targetTiltZ,clamp(dt*9,0,1));
    // Physics step
    zen.vx+=Math.sin(zen.tiltZ)*21*dt;
    zen.vz+=Math.sin(zen.tiltX)*21*dt;
    const damp=Math.exp(-2.8*dt);zen.vx*=damp;zen.vz*=damp;
    zen.bx+=zen.vx*dt;zen.bz+=zen.vz*dt;
    // Outer frame bounds
    const B=4.68-zen.r;
    if(zen.bx<-B){zen.bx=-B;zen.vx=Math.abs(zen.vx)*.35}
    if(zen.bx>B){zen.bx=B;zen.vx=-Math.abs(zen.vx)*.35}
    if(zen.bz<-B){zen.bz=-B;zen.vz=Math.abs(zen.vz)*.35}
    if(zen.bz>B){zen.bz=B;zen.vz=-Math.abs(zen.vz)*.35}
    for(const [wx,wz,w,d] of L.walls)resolveCircleBox(wx,wz,w,d);
    if(L.gate)resolveCircleBox(zen.gateX,L.gate.z,L.gate.w,L.gate.d);

    // Crystals
    L.crystals.forEach(([cx,cz],idx)=>{
      if(!zen.got[idx]&&Math.hypot(zen.bx-cx,zen.bz-cz)<zen.r+.36){
        zen.got[idx]=true;zen.score+=50;
        burst(cx,.45,cz,[.3,.95,.88],16);
        cb.onSfx?.('crystal',idx);
        const gotCount=zen.got.filter(Boolean).length;
        cb.onState?.('zen3d',{phase:'play',level:zen.level+1,totalLevels:ZEN_LEVELS.length,score:zen.score,crystals:gotCount,totalCrystals:L.crystals.length});
      }
    });
    // Hazard holes
    for(const [hx,hz] of L.holes){
      if(Math.hypot(zen.bx-hx,zen.bz-hz)<.42){
        cb.onSfx?.('wrong');
        zen.bx=L.start[0];zen.bz=L.start[1];zen.vx=0;zen.vz=0;
        cb.onState?.('zen3d',{phase:'hole',level:zen.level+1,totalLevels:ZEN_LEVELS.length,score:zen.score,crystals:zen.got.filter(Boolean).length,totalCrystals:L.crystals.length});
        return;
      }
    }
    // Exit Portal (only active once all crystals collected)
    const allGot=zen.got.every(Boolean);
    if(allGot&&Math.hypot(zen.bx-L.goal[0],zen.bz-L.goal[1])<.6){
      zen.score+=100*(zen.level+1);
      burst(L.goal[0],.55,L.goal[1],[1,.82,.3],26);
      cb.onSfx?.('level');
      if(zen.level+1<ZEN_LEVELS.length){
        const next=zen.level+1;
        loadZen(next);
        cb.onState?.('zen3d',{phase:'next',level:next+1,totalLevels:ZEN_LEVELS.length,score:zen.score,crystals:0,totalCrystals:ZEN_LEVELS[next].crystals.length});
      }else{
        zen.phase='won';
        cb.onState?.('zen3d',{phase:'won',level:ZEN_LEVELS.length,totalLevels:ZEN_LEVELS.length,score:zen.score,crystals:L.crystals.length,totalCrystals:L.crystals.length});
      }
    }
  }
  function drawZen(){
    const fog=[.06,.13,.22];
    gl.clearColor(fog[0],fog[1],fog[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const L=ZEN_LEVELS[zen.level];
    const eye=[0,9.8,8.6];
    const aspect=W/H,fov=46*Math.PI/180,cam=mLookAt(eye,[0,0,.3]);
    const VP=mMul(mPersp(fov,aspect,.1,100),cam.m);
    // Tilt the entire board via VP * boardRot
    const boardRot=mTRS(0,0,0,zen.tiltX,0,-zen.tiltZ,1,1,1);
    gl.uniformMatrix4fv(loc.uVP,false,VP);
    gl.uniform3fv(loc.uEye,eye);gl.uniform3fv(loc.uFog,fog);gl.uniform1f(loc.uFogDensity,.022);
    for(const st of stars)drawMesh(meshes.crystal,st.x,st.y+3,st.z-6,clock*.2,clock*.2,0,st.s,st.s,st.s,[.6,.85,.95],[.25,.42,.5],.2);

    // Apply board transform to VP for crisp tilted board physics
    gl.uniformMatrix4fv(loc.uVP,false,mMul(VP,boardRot));
    // Stone & wood base
    drawMesh(meshes.box,0,-.22,0,0,0,0,10,.44,10,[.16,.28,.38],[.01,.03,.05],.25);
    // Raised rim rails
    const rimCol=[.62,.44,.25];
    drawMesh(meshes.box,0,.32,-4.86,0,0,0,10,.72,.32,rimCol,[0,0,0],.35);
    drawMesh(meshes.box,0,.32,4.86,0,0,0,10,.72,.32,rimCol,[0,0,0],.35);
    drawMesh(meshes.box,-4.86,.32,0,0,0,0,.32,.72,10,rimCol,[0,0,0],.35);
    drawMesh(meshes.box,4.86,.32,0,0,0,0,.32,.72,10,rimCol,[0,0,0],.35);
    // Maze walls
    for(const [wx,wz,w,d] of L.walls){
      drawMesh(meshes.box,wx,.32,wz,0,0,0,w,.68,d,[.72,.56,.34],[.02,.01,0],.35);
    }
    if(L.gate)drawMesh(meshes.box,zen.gateX,.32,L.gate.z,0,0,0,L.gate.w,.68,L.gate.d,[.9,.42,.26],[.34,.08,.04],.5);
    // Hazard holes
    for(const [hx,hz] of L.holes){
      drawMesh(meshes.sphere,hx,.01,hz,0,0,0,.44,.04,.44,[.03,.05,.08],[.28,.04,.04],.1);
      drawMesh(meshes.ringRound,hx,.03,hz,Math.PI*.5,0,0,.45,.45,.45,[.85,.28,.24],[.3,.05,.04],.4);
    }
    // Exit portal
    const open=zen.got.every(Boolean);
    drawMesh(meshes.ringRound,L.goal[0],.08,L.goal[1],Math.PI*.5,clock*(open?3:.8),0,.6,.6,.6,open?[.98,.82,.3]:[.32,.46,.52],open?[.7,.5,.08]:[.04,.1,.14],.8);
    drawMesh(meshes.sphere,L.goal[0],.03,L.goal[1],0,0,0,.46,.05,.46,open?[.22,.92,.82]:[.18,.28,.35],open?[.16,.65,.55]:[0,0,0],.6);
    // Floating crystals
    L.crystals.forEach(([cx,cz],idx)=>{
      if(zen.got[idx])return;
      const bob=reduced?0:Math.sin(clock*3+idx)*.1;
      drawMesh(meshes.crystal,cx,.48+bob,cz,0,clock*2.2+idx,0,.28,.38,.28,[.3,.95,.88],[.18,.68,.62],.95);
    });
    // Player glossy teal sphere
    drawMesh(meshes.sphere,zen.bx,zen.r,zen.bz,0,0,0,zen.r,zen.r,zen.r,[.26,.88,.95],[.08,.3,.35],1.0);
    drawSparks();
  }

  /* ==================== Main Loop & Input ==================== */
  function resize(){
    const rect=canvas.getBoundingClientRect();
    const dpr=Math.min(window.devicePixelRatio||1,1.75);
    W=Math.max(1,rect.width);H=Math.max(1,rect.height);
    const cw=Math.round(W*dpr),ch=Math.round(H*dpr);
    if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
    gl.viewport(0,0,canvas.width,canvas.height);
  }
  function frame(now){
    raf=requestAnimationFrame(frame);
    if(lost||document.hidden)return;
    const dt=Math.min(.05,Math.max(.001,(now-last)/1000||.016));
    last=now;clock+=dt;
    updateSparks(dt);
    gl.useProgram(prog);
    if(game==='matrix3d'){tickMatrix(dt);drawMatrix()}
    else if(game==='tunnel3d'){tickTunnel(dt);drawTunnel()}
    else{tickZen(dt);drawZen()}
  }

  let drag=null;
  canvas.addEventListener('pointerdown',e=>{
    canvas.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,yaw:mat.targetYaw,pitch:mat.targetPitch,moved:false,swiped:false};
  });
  canvas.addEventListener('pointermove',e=>{
    if(!drag)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.hypot(dx,dy)>7)drag.moved=true;
    if(game==='matrix3d'&&drag.moved){
      mat.targetYaw=drag.yaw-dx*.008;
      mat.targetPitch=clamp(drag.pitch+dy*.006,-.95,1.05);
    }else if(game==='tunnel3d'&&!drag.swiped&&Math.abs(dx)>28){
      drag.swiped=true;
      setTunnelLane(tun.lane+(dx>0?1:-1));
    }else if(game==='zen3d'){
      setZenTilt(dy*.0028,dx*.0028);
    }
  });
  canvas.addEventListener('pointerup',e=>{
    if(drag&&!drag.moved&&game==='matrix3d'){
      const b=canvas.getBoundingClientRect();
      pickMatrix(e.clientX-b.left,e.clientY-b.top);
    }
    if(game==='zen3d')setZenTilt(0,0);
    drag=null;
  });
  canvas.addEventListener('pointercancel',()=>{drag=null;if(game==='zen3d')setZenTilt(0,0)});
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true});
  canvas.addEventListener('webglcontextrestored',()=>{lost=false;activeMesh=null;initResources()});

  new ResizeObserver(resize).observe(canvas);
  resize();
  last=performance.now();
  raf=requestAnimationFrame(frame);

  return {
    ok:true,
    setGame(id){
      game=id;sparks=[];
      if(id==='matrix3d')mat.phase='idle';
      else if(id==='tunnel3d')tun.phase='idle';
      else zen.phase='idle';
    },
    start(seed){
      setSeed(seed);
      if(game==='matrix3d')startMatrix();
      else if(game==='tunnel3d')startTunnel();
      else startZen(0);
    },
    rotateMatrix(dy,dp){
      mat.targetYaw+=dy;mat.targetPitch=clamp(mat.targetPitch+dp,-.95,1.05);
    },
    setLane(l){setTunnelLane(l)},
    moveLane(d){setTunnelLane(tun.lane+d)},
    tilt(tx,tz){setZenTilt(tx,tz)},
    nextZenLevel(){if(game==='zen3d')startZen((zen.level+1)%ZEN_LEVELS.length)}
  };
};
})();
