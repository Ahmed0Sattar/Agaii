// Parametric surfaces with a depth buffer for both display and region selection.
window.brainView=(canvas,colors,select)=>{
 const ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height,im=ctx.createImageData(W,H),pix=im.data;
 const depth=new Float32Array(W*H),hit=new Int8Array(W*H),points=[],faces=[];
 const {cos,sin,PI,abs,exp,sqrt}=Math;
 function mesh(side,part,m,n){
  const offset=points.length;
  for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){
   const u=i/m*PI*2,v=(j/n-.5)*PI,x=cos(u)*cos(v),y=sin(v),z=sin(u)*cos(v);
   let a,b,c,shade,area=part;
   if(part===-1){
    const p=x+.09*sin(y*9+z*3)+.035*cos(19*y-4*x),q=y+.08*cos(x*10+z*5)+.04*sin(18*x);
    const g=sin(p*11+z*3)*cos(q*8-z*2)+.48*sin(13*q+p*4)+.35*cos(z*9-p*7);
    const fold=exp(-g*g*14),r=1-.045*fold+.016*sin(p*18+z*7);
    a=1.33*x*r;b=.81*y*r-.25+.125*x+.11*x*x+.13*exp(-((x+.23)**2)*10)*Math.max(0,y);
    c=side*(.53+.515*z*r)*(1-.15*x*x);
    area=x>.58-.12*y?3:y>.15-.24*x&&x>-.47+.1*y?2:x<-.09+.18*y?0:1;
    shade=1-.38*fold;
   }else if(part===4){
    const groove=cos(43*y+3*x),r=1+.02*groove;
    a=.64+.51*x*r;b=.59+.35*y*r-.09*x;c=.68*z*r;shade=.92+.12*groove;
   }else{
    a=.15+.17*x+.14*y+.065*cos(y*4);b=.76+.57*y;c=.21*z;shade=.97;
   }
   const light=.77-.23*y-.1*x+.07*cos(z*4);
   points.push([a,b,c,shade*light,area,0,0,0,0]);
   const k=offset+j*(m+1)+i;
   if(i&&j)faces.push([points[k],points[k-1],points[k-m-2]],[points[k],points[k-m-2],points[k-m-1]]);
  }
 }
 mesh(1,-1,132,84);mesh(-1,-1,132,84);mesh(0,4,80,60);mesh(0,5,32,28);
 const rgb=colors.map(hex=>hex.slice(1).match(/../g).map(s=>parseInt(s,16)));
 let yaw=-.23,pitch=.16,chosen=0,frame=0;
 function draw(){
  frame=0;depth.fill(-99);hit.fill(-1);pix.fill(0);
  const ca=cos(yaw),sa=sin(yaw),cb=cos(pitch),sb=sin(pitch),scale=W*.31;
  for(const p of points){
   const x=p[0]*ca+p[2]*sa,z=p[2]*ca-p[0]*sa,y=p[1]*cb-z*sb;
   p[5]=W/2+x*scale;p[6]=H*.47+y*scale;p[7]=z*cb+p[1]*sb;p[8]=p[3]*(.86+.17*p[7]);
  }
  for(const [a,b,c] of faces){
   const ax=a[5],ay=a[6],dx=b[5]-ax,dy=b[6]-ay,ex=c[5]-ax,ey=c[6]-ay,det=dx*ey-dy*ex;
   if(abs(det)<.001)continue;
   const x1=Math.max(0,Math.ceil(Math.min(ax,b[5],c[5]))),x2=Math.min(W-1,Math.max(ax,b[5],c[5])),y2=Math.min(H-1,Math.max(ay,b[6],c[6]));
   const id=a[4],color=rgb[id];
   for(let y=Math.max(0,Math.ceil(Math.min(ay,b[6],c[6])));y<=y2;y++)for(let x=x1;x<=x2;x++){
    const u=((x-ax)*ey-(y-ay)*ex)/det,v=((y-ay)*dx-(x-ax)*dy)/det,w=1-u-v;
    if(u<-.00001||v<-.00001||w<-.00001)continue;
    const z=a[7]*w+b[7]*u+c[7]*v,k=y*W+x;if(z<=depth[k])continue;
    depth[k]=z;hit[k]=id;
    const s=(a[8]*w+b[8]*u+c[8]*v)*(id===chosen?1.24:.88);
    for(let l=0;l<3;l++)pix[k*4+l]=color[l]*s+(id===chosen?13:0);
    pix[k*4+3]=255
   }
  }
  ctx.putImageData(im,0,0)
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 let drag;
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
 canvas.onpointermove=e=>{
  if(!drag)return;
  yaw=drag[2]+(e.clientX-drag[0])*.012;pitch=Math.max(-1.35,Math.min(1.35,drag[3]-(e.clientY-drag[1])*.012));schedule()
 };
 canvas.onpointercancel=()=>drag=null;
 canvas.onpointerup=e=>{
  if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6){
   const r=canvas.getBoundingClientRect(),id=hit[Math.floor((e.clientY-r.top)*H/r.height)*W+Math.floor((e.clientX-r.left)*W/r.width)];
   if(id>=0)select(id,true)
  }drag=null
 };
 draw();
 return {turn:d=>{yaw=d?yaw+d:-.23;if(!d)pitch=.16;schedule()},mark:(i,tap)=>{chosen=i;if(!tap){yaw=i===3?.55:-.23;pitch=i>=4?-.23:.16}schedule()}}
};
