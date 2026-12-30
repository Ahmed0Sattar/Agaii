// Every science card has three languages, a real https source and a page that exists.
import fs from 'node:fs';
globalThis.window={};await import('../news-data.js');let bad=0;const no=m=>{bad++;console.log('FAULT',m)};
for(const c of window.AGAII_CARDS){for(const k of ['title','know','act','care','go'])if(!c[k]||c[k].split('|').length!==3||c[k].split('|').some(x=>!x.trim()))no(c.src+' '+k);if(!/^https:\/\//.test(c.url))no(c.src+' url');if(!fs.existsSync(c.tool.split('#')[0]))no(c.src+' tool '+c.tool)}
for(const x of JSON.parse(fs.readFileSync('news-feed.json','utf8')).items)if(!x.title||!x.journal||!x.date||!/^https:\/\//.test(x.url))no('paper '+x.title);
const s=fs.readFileSync('simple.js','utf8').match(/^const groups=\[[\s\S]*?^\];/m)[0],p=[...s.matchAll(/page\('([\w-]+)'\)/g)].map(x=>x[1]);
for(const x of p){if(!fs.existsSync(x+'.html'))no('home list '+x);if(p.indexOf(x)!==p.lastIndexOf(x))no('twice on home '+x)}
console.log(bad?bad+' faults':window.AGAII_CARDS.length+' cards and '+p.length+' home links are complete');process.exitCode=bad?1:0;
