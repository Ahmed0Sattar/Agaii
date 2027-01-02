/* Night of Lanterns: every sound is made here, with no recordings. Rain, wind, steps, flame, breath, and a few plucked notes.
   Loudness is limited and nothing starts suddenly: no sound here may startle anyone. */
(()=>{
'use strict';
window.LanternSound=function(ctx){
 const R=ctx.sampleRate,now=()=>ctx.currentTime,rnd=(a,b)=>a+Math.random()*(b-a);
 const gain=(v,to)=>{const g=ctx.createGain();g.gain.value=v;if(to)g.connect(to);return g},filter=(type,f,q,to)=>{const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;if(to)b.connect(to);return b};
 const limit=ctx.createDynamicsCompressor();limit.threshold.value=-16;limit.ratio.value=8;limit.attack.value=.004;limit.release.value=.25;limit.connect(ctx.destination);const master=gain(0,filter('highpass',75,.6,limit)),dry=gain(1,master);
 // The alley answers: a short stone echo
 const room=ctx.createConvolver();{const n=R*1.7|0,b=ctx.createBuffer(2,n,R);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let k=0;k<n;k++){const t=k/R,x=(Math.random()*2-1)*Math.exp(-t*4.2)*(t<.012?t/.012:1);l+=(x-l)*(.55-.25*t);d[k]=l}}room.buffer=b}const echo=gain(.5,master);room.connect(echo);
 const send=(node,wet)=>{node.connect(dry);if(wet)node.connect(gain(wet,room))};
 const noise=(()=>{const n=R*5|0,b=ctx.createBuffer(2,n,R);for(let c=0;c<2;c++){const d=b.getChannelData(c);let p=[0,0,0];for(let k=0;k<n;k++){const w=Math.random()*2-1;p[0]=.997*p[0]+w*.03;p[1]=.96*p[1]+w*.09;p[2]=.6*p[2]+w*.3;d[k]=(p[0]*2.2+p[1]+p[2]*.6+w*.12)*.55}const f=R*.05|0;for(let k=0;k<f;k++){const a=k/f;d[k]=d[k]*a+d[n-f+k]*(1-a)}}return b})();
 const hiss=(to,rate=1)=>{const s=ctx.createBufferSource();s.buffer=noise;s.loop=true;s.loopEnd=noise.duration-.05;s.playbackRate.value=rate;s.connect(to);s.start(0,Math.random()*4);return s};
 const ramp=(p,v,t)=>p.setTargetAtTime(v,now(),t);
 /* Beds that never stop */
 const rainTop=gain(.16),rainLP=filter('lowpass',7200,.4,rainTop);hiss(filter('highpass',1100,.4,rainLP),1.25);send(rainTop,.1);
 const rainLow=gain(.13);hiss(filter('lowpass',420,.5,rainLow),.7);send(rainLow,0);
 const windG=gain(.018),windF=filter('bandpass',290,1.1,windG);hiss(windF,.8);send(windG,.25);
 const riverG=gain(0);hiss(filter('lowpass',260,.6,riverG),.5);send(riverG,.15);
 const breathG=gain(0),breathF=filter('bandpass',950,.8,breathG);hiss(breathF,1);send(breathG,.05);
 const place=(pan,vol,wet)=>{const g=gain(vol),p=ctx.createStereoPanner?ctx.createStereoPanner():gain(1);if(p.pan)p.pan.value=Math.max(-1,Math.min(1,pan));g.connect(p);send(p,wet);return g};
 const own=(()=>{const g=place(.25,.05,0),f=filter('bandpass',1900,1.3,g);hiss(f,.55);return g})();
 /* Short sounds */
 function burst(to,{f=1800,q=1,type='bandpass',vol=.2,a=.004,d=.08,rate=1,at=0}){const t=now()+at,g=gain(0,to),b=filter(type,f,q,g),s=ctx.createBufferSource();s.buffer=noise;s.playbackRate.value=rate;s.connect(b);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);s.start(t,Math.random()*4);s.stop(t+a+d+.05)}
 function tone(to,{f=100,f2=f,vol=.2,a=.004,d=.1,type='sine',at=0}){const t=now()+at,o=ctx.createOscillator(),g=gain(0,to);o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+a+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);o.connect(g);o.start(t);o.stop(t+a+d+.05)}
 // A plucked string, like a tanbur: a little noise running round in a loop that loses its edge
 const strings=new Map();function string(f){const key=Math.round(f*10);if(!strings.has(key)){const n=R*2.6|0,b=ctx.createBuffer(1,n,R),d=b.getChannelData(0),p=Math.max(2,Math.round(R/f));let l=0;for(let k=0;k<p;k++){l+=((Math.random()*2-1)-l)*.45;d[k]=l}for(let k=p;k<n;k++)d[k]=(d[k-p]*.5+d[k-p+1]*.5)*.9965;let m=0;for(let k=0;k<n;k++)m=Math.max(m,Math.abs(d[k]));for(let k=0;k<n;k++)d[k]=d[k]/m*Math.min(1,(n-k)/(R*.3))*Math.min(1,k/(R*.014));strings.set(key,b)}return strings.get(key)}
 function pluck(f,at=0,vol=.2,pan=0){const s=ctx.createBufferSource();s.buffer=string(f);s.connect(place(pan,vol,.55));s.start(now()+at)}
 const D=146.83,N=[1,16/15,6/5,4/3,3/2,8/5,9/5,2],note=(k,o=0)=>D*N[(k%7+7)%7]*2**(o+Math.floor(k/7));
 const TUNE={first:[[4,0],[3,.42],[2,.84],[0,1.5]],arch:[[0,0],[2,.4],[3,.8],[4,1.2],[3,1.9]],stairs:[[4,0],[5,.4],[4,.8],[3,1.2],[2,1.6],[3,2.3]],great:[[0,0],[2,.38],[4,.76],[7,1.14],[6,1.7],[4,2.1],[5,2.5],[4,2.9],[2,3.5],[0,4.2]]};
 const pad=gain(0),padF=filter('lowpass',520,.3,pad);send(pad,.5);let voices=0;const voice=f=>{for(const c of [-5,4]){const o=ctx.createOscillator(),g=gain(0,padF);o.type='triangle';o.frequency.value=f;o.detune.value=c;o.connect(g);o.start();g.gain.setTargetAtTime(.34,now(),3)}};
 let ear={x:0,z:0,yaw:0},roof=0,on=false,dripAt=1,crackAt=.5;
 // Where a sound is, as left-right and loudness
 const from=(x,z)=>{const dx=x-ear.x,dz=z-ear.z,d=Math.hypot(dx,dz);return {pan:(dx*Math.cos(ear.yaw)+dz*Math.sin(ear.yaw))/Math.max(d,1.2)*.8,near:1/(1+d*d*.09),d}};
 return {
  ctx,master,
  warm(){[0,...new Set(Object.values(TUNE).flat().map(x=>x[0]))].forEach((k,j)=>setTimeout(()=>{string(note(k,1));if(!j)string(note(0))},60*j))},
  start(){on=true;ramp(master.gain,.85,.9)},
  mute(v){ramp(master.gain,v||!on?0:.85,.15)},
  /* every frame: where the listener is, how much roof is overhead, wind 0-1, flame 0-1, breath phase */
  frame({x,z,yaw,roof:under=0,river=0,rain=1,wind=0,flame=.5,out=false,inn=false,lamps=[],dt}){
   ear={x,z,yaw};roof+=(under-roof)*Math.min(1,dt*3);rainLP.frequency.setTargetAtTime(7200-5600*roof,now(),.1);rainTop.gain.setTargetAtTime((.16-.085*roof)*rain,now(),.3);rainLow.gain.setTargetAtTime(.13*(.35+.65*rain),now(),.5);echo.gain.setTargetAtTime(.5+.5*roof,now(),.2);
   const sway=.5+.5*Math.sin(now()*.31)*Math.sin(now()*.17+1);windG.gain.setTargetAtTime(.014+.018*sway+.2*wind,now(),.25);windF.frequency.setTargetAtTime(270+90*sway+330*wind,now(),.3);riverG.gain.setTargetAtTime(.16*river,now(),.5);
   breathG.gain.setTargetAtTime(out?.085:inn?.03:0,now(),out?.25:.12);breathF.frequency.setTargetAtTime(out?820:1350,now(),.3);own.gain.setTargetAtTime(.02+.05*flame,now(),.2);
   if((dripAt-=dt)<0){dripAt=rnd(.35,1.9);const f=rnd(700,1900);tone(place(rnd(-.9,.9),rnd(.015,.05),.9),{f,f2:f*rnd(1.25,1.7),vol:1,a:.003,d:.05})}
   if((crackAt-=dt)<0){crackAt=rnd(.08,.5);const l=lamps.filter(q=>q.lit).map(q=>({...from(q.at[0],q.at[2])})).sort((a,b)=>a.d-b.d)[0];if(l&&l.d<7)burst(place(l.pan,.1*l.near,.2),{f:rnd(1800,4200),q:3,vol:1,a:.001,d:rnd(.006,.03)});else burst(place(.25,.03*flame,0),{f:rnd(2000,4200),q:3,vol:1,a:.001,d:.012})}},
  step(x,z,speed,wet,small=1){const p=from(x,z),v=(.35+.5*Math.min(1.5,speed))*p.near*small,g=place(p.pan,Math.min(1,v),.35);tone(g,{f:95*rnd(.9,1.1),f2:48,vol:.3,a:.003,d:.075});burst(g,{f:rnd(1300,2100),q:.9,vol:.22,a:.003,d:.05});burst(g,{f:rnd(2600,3600),q:.8,vol:.07,a:.01,d:.05,at:.055});if(wet)burst(g,{f:rnd(2200,3400),q:.6,vol:.2*wet,a:.012,d:.16,rate:1.3})},
  spark(x,z){const p=from(x,z);tone(place(p.pan,.05,.8),{f:note(4,1),f2:note(7,1),vol:1,a:.5,d:1,type:'sine'})},
  lit(id,x,z){if(!TUNE[id])id='first';const p=from(x,z),g=place(p.pan,.8,.5);burst(g,{f:520,q:.7,vol:.34,a:.16,d:.6,rate:.8});burst(g,{f:1500,q:.8,vol:.1,a:.1,d:.35});(TUNE[id]||[]).forEach(([k,t],j)=>{pluck(note(k,1),.35+t,.25,p.pan*.5+(j%2?.15:-.15));if(j===0)pluck(note(0),.35,.16,0)});
   voices++;voice([note(0,-1),note(4,-1),note(2),note(4)][Math.min(3,voices-1)]);pad.gain.setTargetAtTime(.028+.012*voices,now(),2.5)},
  /* Small sounds of a place. Each one is soft, and each one also has words on the screen. */
  small(kind,x,z){const p=from(x,z),v=Math.min(1,p.near*1.3),g=place(p.pan,v,.7);
   if(kind==='drip'){const f=rnd(900,1100);tone(g,{f,f2:f*1.6,vol:.24,a:.004,d:.07});tone(g,{f:f*.7,f2:f*1.2,vol:.14,a:.004,d:.09,at:.13})}
   else if(kind==='kettle')for(let k=0;k<5;k++)tone(g,{f:rnd(180,420),f2:rnd(380,620),vol:.09,a:.01,d:.06,at:k*rnd(.06,.11)});
   else if(kind==='wood'){tone(g,{f:130,f2:62,vol:.5,a:.006,d:.17});burst(g,{f:620,q:1.4,vol:.3,a:.004,d:.07})}
   else if(kind==='page')burst(g,{f:3200,q:.7,vol:.14,a:.06,d:.2});
   else if(kind==='key')[2100,2950,3800].forEach((f,k)=>tone(g,{f,f2:f*.995,vol:.05,a:.003,d:.35,at:k*.07}));
   else if(kind==='fire'){burst(g,{f:420,q:.6,vol:.3,a:.25,d:.9,rate:.7})}
   else if(kind==='horn')[1,1.5,2].forEach((m,k)=>{tone(g,{f:note(0)*m,f2:note(0)*m*1.01,vol:.16/(k+1),a:.35,d:1.5,type:'triangle'});tone(g,{f:note(0)*m,f2:note(0)*m,vol:.1/(k+1),a:.4,d:2.2,type:'triangle',at:1.7})})},
  door(x,z){const p=from(x,z);tone(place(p.pan,.1*p.near+.02,.6),{f:170,f2:118,vol:1,a:.12,d:.5,type:'triangle'});burst(place(p.pan,.3*p.near,.5),{f:400,q:2,vol:1,a:.01,d:.09,at:.1})},
  quiet(){voices=Math.max(voices,1);pad.gain.setTargetAtTime(.1,now(),2)}
 }};
})();
