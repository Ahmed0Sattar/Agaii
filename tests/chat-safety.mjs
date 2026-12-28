// Run before every change to chat.js:  node tests/chat-safety.mjs
// Every message below must get the emergency or violence reply. Add new phrases; never remove any.
import fs from 'node:fs';
const src=fs.readFileSync(new URL('../chat.js',import.meta.url),'utf8');
const cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b));
const topics=new Proxy({},{get:(o,k)=>o[k]??=['x|x|x','x|x|x'],set:(o,k,v)=>(o[k]=v,true)});
const classify=new Function('topics','lang','t','menu','page','home','urgent',cut('const articles=','function bubble(')+';return classify')(topics,'en',s=>String(s).split('|')[2]||'',[],x=>x,'','');
const cases=JSON.parse(fs.readFileSync(new URL('chat-phrases.json',import.meta.url),'utf8'));
let bad=0;
for(const [kind,list] of Object.entries(cases))for(const p of list){
 const got=classify(p),ok=kind==='danger'?got==='safety':kind==='violence'?['safety','violence'].includes(got):!['safety','violence'].includes(got);
 if(!ok){bad++;console.log('FAIL',kind,'|',p,'->',got)}
}
for(const must of ["'safety',...items.filter","tel:122","tel:911","tel:119"])if(!src.includes(must)){bad++;console.log('FAIL missing in chat.js:',must)}
console.log(bad?bad+' problems. Do not publish.':'All chat safety checks passed.');
process.exit(bad?1:0);
