// The film camera: every place has an opening and an ending, they finish, they can be skipped, and the black between shots never flickers.   node tests/lantern-film.mjs
import fs from 'node:fs';
globalThis.window={};for(const f of ['lantern-world.js','lantern-places.js','lantern-film.js'])new Function(fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'))();
const F=window.LanternFilm;let bad=0;const ok=(n,v,...x)=>{if(!v){bad++;console.log('PROBLEM',n,...x)}};let longest=0;
for(const W of window.LanternPlaces.list)for(const kind of ['open','end']){const L=F[kind][W.id],X=W.id+' '+kind;ok(X,L?.length);let sec=0;for(const s of L){sec+=s.sec;ok(X+' numbers',s.a.length===6&&s.b.length===6&&[...s.a,...s.b].every(Number.isFinite));if(s.line){const p=s.line.split('|');ok(X+' line',p.length===3&&!/[ێۆڕڵەڤ]/.test(p[1]));ok(X+' time to read',s.sec>=2.4+p[2].length*.028,s.sec)}
   for(const p of [s.a,s.b])ok(X+' camera is above the ground',p[1]>(W.ground(0,Math.min(W.back??5.7,Math.max(W.end??-26.5,p[2])))||0)*(W.id==='bridge'||W.id==='tower'?0:1)+.25,p)}
  if(kind==='open')longest=Math.max(longest,sec);
  let done=0;const f=F.player(W.mid);f.start(L,()=>done++,kind==='end');let was=f.shade,most=0,changes=0,dir=0;for(let t=0;t<sec+3;t+=1/30){f.tick(1/30);if(!f.on)break;most=Math.max(most,Math.abs(f.shade-was));const d=Math.sign(f.shade-was);if(d&&d!==dir){changes++;dir=d}was=f.shade;ok(X+' view',f.view.eye.every(Number.isFinite))}
  ok(X+' ends as it should',kind==='open'?done===1&&!f.on:f.on&&f.shade===0);ok(X+' black comes softly',most<.1,most);ok(X+' no flicker (fewer than 3 changes a second)',changes/sec<1.5,changes);
  const g=F.player(W.mid);let n=0;g.start(L,()=>n++);g.tick(.1);g.skip();ok(X+' can be skipped',n===1&&!g.on);g.skip();ok(X+' skipping twice is harmless',n===1)}
ok('no opening is long',longest<15,longest);console.log(bad?bad+' problems':'Openings and endings are right.');process.exit(bad?1:0);
