/* Night of Lanterns: the rules, with no drawing, so they can be tested alone.
   There is no health, no enemy and no losing. The flame is the only thing to look after, and it never goes out. */
(()=>{
'use strict';
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const RULES={floor:.15,breathe:.12,still:.02,hurry:.05,   // flame: never below floor; change per second
 thin:.1,grow:.04,clear:.05,most:1.3,                     // fog: thins while you stay, grows a little when you run from it
 calm:.55};                                               // flame needed to light a lamp
const start=(level=0)=>({level,beat:0,flame:.5,fog:1,lamps:level,done:false});
/* input: speed 0-1, exhale true/false, near true/false (beside the fog), away true/false (leaving it) */
function step(s,input,dt){
 const {speed=0,exhale=false,near=false,away=false}=input;dt=clamp(dt,0,.1);
 const rate=exhale?RULES.breathe:speed>.7?-RULES.hurry:RULES.still;
 const flame=clamp(s.flame+rate*dt,RULES.floor,1);
 let fog=s.fog;
 if(near&&speed<=.5)fog-=RULES.thin*(.4+flame)*dt;
 else if(away&&speed>.7)fog+=RULES.grow*dt;
 return {...s,flame,fog:clamp(fog,0,RULES.most)};
}
const clear=s=>s.fog<=RULES.clear,canLight=s=>s.flame>=RULES.calm;
// Next beat; the lamp waits for a calm flame. After the last beat the next level opens.
function next(s,levels){
 if(s.done)return s;const beats=levels[s.level].beats,now=beats[s.beat];
 if(now.startsWith('light:')&&!canLight(s))return s;
 if(s.beat+1<beats.length)return {...s,beat:s.beat+1,lamps:s.lamps+(now.startsWith('light:')?1:0)};
 return s.level+1<levels.length?{...start(s.level+1),lamps:s.lamps}:{...s,done:true};
}
// Only the level number is kept, and only when the player presses save
const KEY='agaii.lantern.v1';
const load=()=>{try{const d=JSON.parse(localStorage.getItem(KEY));return d&&d.v===1&&Number.isInteger(d.level)&&d.level>=0&&d.level<6?d.level:null}catch{return null}};
const save=level=>{try{localStorage.setItem(KEY,JSON.stringify({v:1,level}));return true}catch{return false}};
const forget=()=>{try{localStorage.removeItem(KEY)}catch{}};
window.LanternLoop={RULES,start,step,next,clear,canLight,load,save,forget};
})();
