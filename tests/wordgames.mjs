// Checks the word games and Mind Detective: texts, answers and one-group-only words.   node tests/wordgames.mjs
import fs from 'node:fs';
globalThis.window={};const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');for(const f of ['arcade-data.js','detective-data.js'])new Function(read(f))();
const {BOARDS,LEVELS,TRAPS,EMOTIONS}=window.ArcadeData,C=window.DetectiveCases;let bad=0;const no=(...x)=>{bad++;console.log('PROBLEM',...x)};
const text=(w,s)=>{const p=String(s).split('|');if(p.length!==3||p.some(x=>!x.trim()))no(w,'needs three languages:',s);else{if(/[A-Za-z]{4}/.test(p[1].replace(/\([^)]*\)|REM|GABA|CBT/g,'')))no(w,'English left in Arabic:',p[1]);if(/[ێۆڕڵەڤ]/.test(p[1]))no(w,'Kurdish letters in Arabic:',p[1]);if(/بکەوە(?!ر)|بدەوە/.test(p[0]))no(w,'wrong command:',p[0])}};
if(LEVELS.length!==BOARDS.length)no('levels');
BOARDS.forEach((b,k)=>{if(b.length!==4||b.some(c=>c.words.length!==4))no('board',k+1,'shape');b.forEach(c=>[c.name,...c.words].forEach(s=>text('board '+(k+1),s)));for(const j of [0,1,2])if(new Set(b.flatMap(c=>c.words.map(w=>w.split('|')[j]))).size!==16)no('board',k+1,'has the same word twice')});
const ask=(w,x)=>{[...x.opts,...(x.reframes||[]),x.why,x.scene||x.prompt].forEach(s=>text(w,s));if(!x.opts[x.ans]||x.reframes&&!x.reframes[x.refAns])no(w,'answer');if(new Set(x.opts).size!==x.opts.length)no(w,'same option twice');if(x.topic)for(const l of ['ckb','ar','en'])if(!fs.existsSync(new URL('../'+l+'-'+x.topic+'.html',import.meta.url)))no(w,'no page',x.topic)};
TRAPS.forEach((x,k)=>ask('trap '+(k+1),x));EMOTIONS.forEach((x,k)=>ask('feeling '+(k+1),x));
if(TRAPS.filter(x=>x.opts[x.ans].endsWith('Not a trap: it fits the facts')).length<2)no('some thoughts must be true');
C.forEach((c,k)=>{const w='case '+(k+1);[c.title,c.open,...c.clues,...c.why,...c.next,c.end].forEach(s=>text(w,s));[...c.clues,c.end].forEach(s=>s.split('|').forEach(p=>{if(p.split(' · ').length!==2)no(w,'one " · " only:',p)}));if(c.why.length!==3||c.next.length!==3||!c.clues[c.key]||![1,2,3].includes(c.level))no(w,'shape')});
console.log(bad?bad+' problems':`Word games are right: ${BOARDS.length} boards, ${TRAPS.length} thoughts, ${EMOTIONS.length} feelings, ${C.length} cases.`);process.exit(bad?1:0);
