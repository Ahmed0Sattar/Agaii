// Every podcast episode has its sound file, a true length, scenes in order, three languages and a working link.
import fs from 'node:fs';const root=new URL('../',import.meta.url),read=f=>fs.readFileSync(new URL(f,root),'utf8');globalThis.window={};new Function('window',read('podcast-data.js'))(window);
let bad=0;const fail=(...x)=>{bad++;console.log('✗',...x)},E=window.agaiiPodcasts.episodes,ids=window.agaiiPodcasts.series.map(s=>s.id);
for(const e of E){const f=new URL(e.audio,root);if(!fs.existsSync(f)){fail(e.id,'no sound file');continue}
 const s=fs.statSync(f).size/12000;if(Math.abs(s-e.durationSec)>2)fail(e.id,'length',s,e.durationSec); // 96 kbit/s
 if(e.sceneStarts?.length!==e.scenes.length||e.sceneStarts.some((x,k,a)=>k&&x<=a[k-1])||e.sceneStarts.at(-1)>s)fail(e.id,'scene times');if(!ids.includes(e.series))fail(e.id,'topic');
 const text=[e.title,e.summary,e.quote,e.action.label,...e.recall,...e.takeaways,...e.scenes.flatMap(x=>x.slice(1))];for(const x of text)if(x.split('|').length!==3||x.split('|').some(y=>!y.trim()))fail(e.id,'language missing',x.slice(0,50));
 const h=e.action.href.split('#')[0];for(const l of ['ckb','ar','en'])if(!fs.existsSync(new URL(h.replace(/^(ckb|ar|en)-/,l+'-'),root)))fail(e.id,'dead link',h)}
const m=read('media.js');if((m.match(/new Audio\(/g)||[]).length!==1)fail('media.js must use exactly one Audio, so voices never overlap');
console.log(bad?bad+' problems':'Podcast: '+E.length+' episodes are complete.');process.exit(bad?1:0);
