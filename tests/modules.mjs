// Checks the words in data/: every text has three languages, ids are unique and links exist.   node tests/modules.mjs
import fs from 'node:fs';
const root=new URL('../',import.meta.url);let bad=0;const fail=(...a)=>{bad++;console.log('PROBLEM',...a)};
for(const f of fs.readdirSync(new URL('data/',root)).filter(x=>x.endsWith('.js'))){
 globalThis.window={};try{new Function(fs.readFileSync(new URL('data/'+f,root),'utf8'))()}catch(e){fail(f,e.message);continue}
 const ids=new Set();
 (function walk(v,path){if(typeof v==='string'){const n=v.split('|').length;if(n!==1&&n!==3)fail(f,path,'has',n,'parts:',v.slice(0,70));if(n===3&&v.split('|').some(x=>!x.trim()))fail(f,path,'empty language',v.slice(0,70));if(n===1&&/[\u0600-\u06ff]/.test(v))fail(f,path,'one language only',v.slice(0,60));if(/^[a-z-]+\.html/.test(v)&&!fs.existsSync(new URL(v.split(/[?#]/)[0],root)))fail(f,'missing page',v)}
  else if(v&&typeof v==='object'){for(const k in v)walk(v[k],path+'.'+k)}})(window,f);
 for(const x of window.MOD?.items||[]){if(!/^[a-z0-9-]+$/.test(x.id)||ids.has(x.id))fail(f,'id',x.id);ids.add(x.id)}
 console.log(f,window.MOD?.items?.length??'');
}
console.log(bad?bad+' problems':'All module texts are complete.');process.exit(bad?1:0);
