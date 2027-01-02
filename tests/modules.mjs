// Checks the words in data/: every text has three languages, ids are unique and links exist.   node tests/modules.mjs
import fs from 'node:fs';
const root=new URL('../',import.meta.url);let bad=0;const fail=(...a)=>{bad++;console.log('PROBLEM',...a)};
for(const f of fs.readdirSync(new URL('data/',root)).filter(x=>x.endsWith('.js')&&!x.startsWith('find'))){
 globalThis.window={};try{new Function(fs.readFileSync(new URL('data/'+f,root),'utf8'))()}catch(e){fail(f,e.message);continue}
 const ids=new Set();
 (function walk(v,path){if(typeof v==='string'){const n=v.split('|').length;if(n!==1&&n!==3)fail(f,path,'has',n,'parts:',v.slice(0,70));if(n===3&&v.split('|').some(x=>!x.trim()))fail(f,path,'empty language',v.slice(0,70));if(n===1&&/[\u0600-\u06ff]/.test(v))fail(f,path,'one language only',v.slice(0,60));if(/^[a-z-]+\.html/.test(v)&&!fs.existsSync(new URL(v.split(/[?#]/)[0],root)))fail(f,'missing page',v)}
  else if(v&&typeof v==='object'){for(const k in v)walk(v[k],path+'.'+k)}})(window,f);
 for(const x of window.MOD?.items||[]){if(!/^[a-z0-9-]+$/.test(x.id)||ids.has(x.id))fail(f,'id',x.id);ids.add(x.id)}
 for(const k in window.GUIDE?.t||{}){if(!fs.existsSync(new URL(k+'.html',root)))fail(f,'guide for a missing page',k);if(!window.GUIDE.groups.some(g=>g[0]===window.GUIDE.t[k][0]))fail(f,'group',k)}
 for(const [,l] of window.GUIDE?.who||[])for(const k of l)if(!window.GUIDE.t[k])fail(f,'who',k);
 if(window.GUIDE)for(const h of fs.readdirSync(root).filter(x=>x.endsWith('.html')&&!/^(ckb|ar|en)-/.test(x)))if(!window.GUIDE.t[h.slice(0,-5)]&&!['index','ar','en','404','card','founder','stats','guide','focuslab','lantern'/* in development: needs a guide before it is linked */].includes(h.slice(0,-5)))fail(f,'no guide for',h);
 console.log(f,window.MOD?.items?.length??'');
}
// Kurdish commands that read as another word (rules in AGENTS.md)
{const w='\u0600-\u06ff';const wrong=[new RegExp(`(?<![${w}])(?<!ڕێک )(ب|مە)(کەوە|دەوە)(?![${w}])`),/دووری? بخەوە/,/دوور بکەوە(?!رەوە)/,/(?<!بە |بە)تەنها مەمێنەوە/,/بە بەتەنها/];
 for(const d of ['','data/'])for(const f of fs.readdirSync(new URL('./'+d,root)).filter(x=>/\.(js|html)$/.test(x))){const s=fs.readFileSync(new URL(d+f,root),'utf8');for(const r of wrong){const m=s.match(r);if(m)fail(d+f,'wrong command:',s.slice(Math.max(0,m.index-25),m.index+20).replace(/\s+/g,' '))}}}
console.log(bad?bad+' problems':'All module texts are complete.');process.exit(bad?1:0);
