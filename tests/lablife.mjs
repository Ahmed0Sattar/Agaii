// Checks the life stories and the psychology lab texts.   node tests/lablife.mjs
import fs from 'node:fs';
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');let bad=0;const no=(...x)=>{bad++;console.log('PROBLEM',...x)};
const S=new Function(read('life-stories.js')+';return lifeStories')();
S.forEach((s,k)=>{if(s.length!==16)no('story',k+1,'has',s.length,'lines');s.forEach((x,j)=>{const p=x.split('|');if(p.length!==3||p.some(y=>!y.trim()))no(k+1,j,x);if(/[ێۆڕڵەڤ]/.test(p[1]))no(k+1,j,'Kurdish letters in Arabic',p[1]);if(/بکەوە(?!ر)|بدەوە/.test(p[0]))no(k+1,j,'wrong command',p[0])})});
const last=S.at(-1).join(' ');if(!/خۆکوشتن/.test(last)||!/١٢٢/.test(last)||!/٩١١/.test(last))no('the suicide story must be last, with 122 and 911');
if(S.slice(0,-1).some(s=>/خۆکوشتن|suicide/i.test(s.join(' '))))no('suicide only in the last story');
if(!read('life.js').includes('%(lifeStories.length-1)'))no('the last story must not be the story of the day');
const L=read('lab-more.js');for(const m of L.matchAll(/'((?:[^'\\\n]|\\.)*\|(?:[^'\\\n]|\\.)*)'/g)){const p=m[1].split('|');if(p.length!==3||p.some(y=>!y.trim()))no('lab text',m[1]);else if(/[ێۆڕڵەڤ]/.test(p[1]))no('Kurdish letters in Arabic',p[1])}
for(const f of ['lab-more.js','life-stories.js'])for(const m of read(f).matchAll(/[٠-٩] · [٠-٩ء-ي]|[ء-ي] · [٠-٩]/g))no(f,'dot beside a number looks like zero:',m[0]);
const wait=Number(L.match(/phase%2\?180:(\d+)/)?.[1]);if(!(wait>=500))no('the attention picture switches too fast');
console.log(bad?bad+' problems':`Stories and lab are right: ${S.length} stories.`);process.exit(bad?1:0);
