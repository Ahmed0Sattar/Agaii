// The reset page checks written text with the same danger words as the chat. chat.js is the only place to edit them.
// node tests/safety-words.mjs --write   copies them again;   node tests/safety-words.mjs   checks both match.
import fs from 'node:fs';
const chat=fs.readFileSync(new URL('../chat.js',import.meta.url),'utf8'),file=new URL('../safety-words.js',import.meta.url);
const a=chat.indexOf('const danger=['),b=chat.indexOf('];',chat.indexOf('const violence=['))+2,f=chat.match(/^const fold=.*$|^function fold\(.*$/m)?.[0];
if(a<0||!f)throw Error('words not found');
const out='// Copied from chat.js by tests/safety-words.mjs. Do not edit here.\n(()=>{\n'+f+'\n'+chat.slice(a,b)+"\nconst list=k=>k.map(p=>new RegExp(fold(p.source))),D=list(danger),V=list(violence);\nwindow.agaiiDanger=v=>{const x=fold(String(v).normalize('NFKC').toLowerCase()).replace(/['’‘`´]/g,'').replace(/[.,!?؟،؛…]+/g,' ').replace(/\\s+/g,' ').trim();return D.some(p=>p.test(x))?'danger':V.some(p=>p.test(x))?'violence':''};\n})();\n";
if(process.argv.includes('--write')){fs.writeFileSync(file,out);console.log('written')}
else{if(fs.readFileSync(file,'utf8')!==out){console.log('safety-words.js is out of date');process.exit(1)}
 globalThis.window={};new Function(out)();const cases=JSON.parse(fs.readFileSync(new URL('chat-phrases.json',import.meta.url),'utf8'));let bad=0;
 for(const [k,l] of Object.entries(cases))for(const p of l){const g=window.agaiiDanger(p);if(k==='danger'?g!=='danger':k==='violence'?!g:!!g){bad++;console.log('FAIL',k,p,g)}}
 console.log(bad?bad+' problems':'Safety words match the chat.');process.exit(bad?1:0)}
